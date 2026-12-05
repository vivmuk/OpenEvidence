#!/usr/bin/env node
/**
 * Guard: every page that renders from a data file must actually render.
 *
 * This exists because of a family of silent failures, not one bug:
 *
 *   - The homepage "What's New" panel rendered EMPTY because data/whatsNew.js
 *     was rewritten in a flat shape while renderWhatsNew() still expected the
 *     older batch shape.
 *   - The competitors grid rendered EMPTY because data/competitors.js gained
 *     news-shaped entries and the renderer did c.stats.map on every entry.
 *   - Two publication cards rendered blank because their entries used the
 *     search-index shape.
 *   - The site search index listed "undefined" for the same mixed array.
 *
 * In every case the DATA looked healthy - it parsed, it had the right count,
 * it looked right in the file - and the page was blank. So this script runs
 * each page's own render function against the real data file and fails if it
 * throws, emits no items, or emits "undefined".
 *
 * Usage: node scripts/check_pages_render.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');

// [page, data file, exported var, render fn name in the page, id to read]
// [page, data file, exported var, render fn name, [container ids to check]]
const PAGES = [
  ['index.html', 'data/whatsNew.js', 'whatsNewData', 'renderWhatsNew', ['whatsNewContent']],
  ['competitors.html', 'data/competitors.js', 'competitorsData', null, ['competitorGrid', 'competitorLongList']],
  ['publications.html', 'data/publications.js', 'publicationsData', null, ['pubList'], ['oe-highlight-tag', 'oe-eval-tag']],
  ['products.html', 'data/products.js', 'productsData', null, ['productsList']],
  ['benchmarks.html', 'data/benchmarks.js', 'benchmarksData', null, ['benchmarkList']],
  ['partnerships.html', 'data/partners.js', 'partnersData', null, ['partnerGrid', 'partnerTimelineTrack']],
  ['global.html', 'data/globalTimeline.js', 'globalTimelineData', null,
    ['globalTimeline', 'trendGrid', 'regionGrid', 'regulatoryTimeline']],
];

let failures = 0;

for (const [page, dataFile, varName, fnName, containerIds, mustContain] of PAGES) {
  const pagePath = path.join(ROOT, page);
  const dataPath = path.join(ROOT, dataFile);
  if (!fs.existsSync(pagePath) || !fs.existsSync(dataPath)) {
    console.log(`SKIP ${page} (missing ${fs.existsSync(pagePath) ? dataFile : page})`);
    continue;
  }
  const html = fs.readFileSync(pagePath, 'utf8');
  const dataSrc = fs.readFileSync(dataPath, 'utf8');

  const rendered = {};
  const stubEl = (id) => ({
    id,
    set innerHTML(v) { rendered[id] = v; },
    get innerHTML() { return ''; },
    getContext: () => ({}),
    addEventListener: () => {},
    classList: { add: () => {}, remove: () => {}, contains: () => false },
    dataset: {},
    style: {},
    querySelector: () => null,
    querySelectorAll: () => [],
  });
  const ctx = {
    console: { log: () => {}, warn: () => {}, error: () => {} },
    Date,
    String,
    Number,
    Math,
    Array,
    JSON,
    Object,
    charts: [],
    Chart: function () { this.destroy = () => {}; },
    getThemeColors: () => ({ text: '#000', muted: '#888', grid: '#eee' }),
    document: {
      getElementById: (id) => stubEl(id),
      querySelector: () => stubEl('q'),
      querySelectorAll: () => [],
      createElement: () => stubEl('c'),
      addEventListener: () => {},
      body: stubEl('body'),
    },
    window: { addEventListener: (ev, fn) => { if (ev === 'load') ctx.__load = fn; } },
    addEventListener: (ev, fn) => { if (ev === 'load') ctx.__load = fn; },
    oeNewBadge: () => '',
    oeIsNew: () => false,
  };
  vm.createContext(ctx);

  // Some pages pull in more than one data file; load them all so the render
  // function sees the same globals the browser would.
  const extraData = (html.match(/src="data\/[a-zA-Z]+\.js"/g) || []).map((m) =>
    m.replace(/src="data\//, '').replace(/"/, ''));
  for (const f of extraData) {
    const fp = path.join(ROOT, 'data', f);
    if (!fs.existsSync(fp) || f === path.basename(dataFile)) continue;
    try { vm.runInContext(fs.readFileSync(fp, 'utf8'), ctx, { filename: 'data/' + f }); } catch (e) { /* not fatal */ }
  }

  try {
    vm.runInContext(dataSrc, ctx, { filename: dataFile });
  } catch (e) {
    console.log(`FAIL ${dataFile} does not evaluate: ${e.message}`);
    failures++;
    continue;
  }
  if (typeof ctx[varName] === 'undefined') {
    console.log(`FAIL ${dataFile} does not export ${varName}`);
    failures++;
    continue;
  }

  // Extract the page's render code: the named function, or the whole inline
  // script block that assigns into the container.
  let code = '';
  if (fnName) {
    const m = html.match(new RegExp(`function ${fnName}\\([^)]*\\)\\s*\\{[\\s\\S]*?\\n\\}`));
    if (!m) { console.log(`FAIL ${page}: ${fnName}() not found`); failures++; continue; }
    code = m[0];
  } else {
    // take the last inline <script> block in the page
    const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    // Run EVERY matching inline block: a page can render several sections
    // from separate blocks (global.html renders the timeline, the trend
    // grid, the region grid and the regulatory timeline in different ones).
    code = blocks.filter((b) => containerIds.some((c) => b.includes(c))).join('\n');
    if (!code) { console.log(`FAIL ${page}: no inline script writes ${containerIds.join('/')}`); failures++; continue; }
  }

  try {
    vm.runInContext(code, ctx, { filename: page });
    if (fnName && typeof ctx[fnName] === 'function') ctx[fnName]('all');
    else if (typeof ctx.__anon === 'function') ctx.__anon();
    else if (ctx.__load) ctx.__load();
  } catch (e) {
    console.log(`FAIL ${page} render threw against the real data:`);
    console.log(`       ${e && e.message ? e.message : String(e)}`);
    console.log(`       The page and ${dataFile} disagree about the data shape.`);
    failures++;
    continue;
  }

  // A SPARSE array is the trap here: Array.prototype.map SKIPS holes, so a
  // data file with a stray comma looks perfectly healthy to any loop that
  // uses map - but spreading it yields undefined entries, and the page's
  // sort() then throws on them and blanks the whole section. Check the
  // indices explicitly.
  const arr = ctx[varName];
  if (Array.isArray(arr)) {
    const holes = [];
    for (let i = 0; i < arr.length; i++) if (!(i in arr)) holes.push(i);
    if (holes.length) {
      console.log(`FAIL ${dataFile}: SPARSE array - ${holes.length} hole(s) at index(es) ${holes.slice(0, 6).join(', ')}.`);
      console.log(`       A stray comma leaves a hole; spreading the array yields undefined entries`);
      console.log(`       and the page's sort() throws on them, blanking the section.`);
      failures++;
      continue;
    }
  }

  const entries = Array.isArray(ctx[varName]) ? ctx[varName].length : 0;
  let pageOk = true;
  for (const cid of containerIds) {
    const html = rendered[cid] || '';
    const cards = (html.match(/class="[a-z-]*(card|item|competitor|feature|gtl-|trend-)/g) || []).length;
    const undefinedCount = (html.match(/undefined/g) || []).length;
    if (cards === 0) {
      console.log(`FAIL ${page}: container #${cid} rendered NO items from ${entries} data entries - it would be empty.`);
      pageOk = false; failures++;
      continue;
    }
    if (undefinedCount > 0) {
      console.log(`FAIL ${page}: container #${cid} rendered HTML contains "undefined" x${undefinedCount} - a field is missing.`);
      pageOk = false; failures++;
      continue;
    }
    console.log(`ok   ${page.padEnd(20)} #${cid.padEnd(20)} ${String(entries).padStart(4)} entries -> ${String(cards).padStart(3)} cards`);
  }
  if (!pageOk) continue;

  // Optional: strings that MUST appear in the rendered output. A tag that
  // silently stops rendering is invisible on a 150-card page, so the guard
  // asserts it rather than trusting the CSS.
  if (mustContain) {
    const renderedAll = containerIds.map((cid) => rendered[cid] || '').join('\n');
    for (const needle of mustContain) {
      const n = (renderedAll.match(new RegExp(needle, 'g')) || []).length;
      if (n === 0) {
        console.log(`FAIL ${page}: expected "${needle}" in the rendered output - it is not rendering.`);
        failures++;
      } else {
        console.log(`ok   ${page.padEnd(20)} contains "${needle}" x${n}`);
      }
    }
  }
}

if (failures) {
  console.log(`\n${failures} page(s) would render empty or malformed.`);
  process.exit(1);
}
console.log('\nAll page renderers produce content from their real data files.');
