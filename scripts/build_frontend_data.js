#!/usr/bin/env node
/**
 * Build the front-end data layer for the OE Insights site.
 *
 * Emits three derived data files from the existing sources, so the browser
 * does no ranking or aggregation work at runtime and the results are
 * reproducible from the repo:
 *
 *   data/signals.js       materiality-ranked recent events  (feature 1)
 *   data/search-index.js  cross-entity index for Cmd+K      (feature 2)
 *   data/scoreboard.js    head-to-head competitive standing (feature 4)
 *
 * Confidence is attached to signals and scoreboard rows (feature 3) using a
 * single vocabulary: confirmed | reported | inferred.
 *
 * Usage:  node scripts/build_frontend_data.js
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const DATA = path.join(ROOT, 'data');

// ------------------------------------------------------------- new-entry age
// The `new:true` flag is set when an entry is added and is never aged out by
// the data writers, so a July entry still carried it months later. Age the
// flag against the entry's own date so only genuinely recent entries count as
// new -- here and in the browser badge (see oeIsNew in shared.js).
const NEW_WINDOW_DAYS = 14;

const NEW_DATE_FIELDS = ['date', 'published', 'updated', 'announced', 'since', 'launched', 'year'];

/** Parse the date formats the data files use. Returns null if unparseable. */
function parseEntryDate(entry) {
  if (!entry) return null;
  for (const field of NEW_DATE_FIELDS) {
    const raw = entry[field];
    if (raw === undefined || raw === null || raw === '') continue;

    if (typeof raw === 'number' || /^\d{4}$/.test(String(raw))) {
      const y = parseInt(raw, 10);
      if (y >= 1990 && y <= 2100) return new Date(Date.UTC(y, 0, 1));
      continue;
    }

    const s = String(raw).trim();
    let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (m) return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));

    const t = Date.parse(s);
    if (!Number.isNaN(t)) return new Date(t);

    m = s.match(/^(\d{4})-(\d{1,2})$/);
    if (m) return new Date(Date.UTC(+m[1], +m[2] - 1, 1));
  }
  return null;
}

/** True when the entry is flagged new AND its date is inside the window. */
function isNewEntry(entry) {
  if (!entry || !entry.new) return false;
  const d = parseEntryDate(entry);
  if (!d) return true; // no parseable date: fall back to the flag
  const ageDays = (Date.now() - d.getTime()) / 86400000;
  return ageDays <= NEW_WINDOW_DAYS && ageDays >= -1;
}

// ---------------------------------------------------------------- loaders

/** Read a `var NAME = [...]` JS data file into a real array. */
function loadJsVar(file, varName) {
  const src = fs.readFileSync(path.join(DATA, file), 'utf8');
  const ctx = vm.createContext({});
  try {
    vm.runInContext(src, ctx, { timeout: 5000 });
    return ctx[varName] || [];
  } catch (e) {
    console.warn(`  ! could not load ${file}: ${e.message}`);
    return [];
  }
}

function loadJson(file) {
  try {
    return JSON.parse(fs.readFileSync(path.join(DATA, file), 'utf8'));
  } catch (e) {
    console.warn(`  ! could not load ${file}: ${e.message}`);
    return [];
  }
}

// ------------------------------------------------------------ vocabulary

const BASE = {
  Funding: 46, Partnership: 52, Product: 48, Metric: 40,
  Legal: 38, Regulatory: 38, Benchmark: 34, Research: 12, Other: 18,
};

// Named competitors. Mentioning one alongside a comparative verb is the
// strongest signal a tracker like this can carry.
const COMPETITORS = [
  'Doximity', 'UpToDate', 'ChatGPT for Clinicians', 'iatroX', 'Abridge',
  'OpenAI', 'Anthropic', 'Perplexity', 'Google', 'Medscape', 'Elsevier',
];

const COMPARATIVE = /\b(outperform|surpass|beat|beats|better than|worse than|head-to-head|versus|vs\.?|compared?|comparison|more accurate|less accurate|higher|lower)\b/i;

// Source tiers drive confidence.
const PRIMARY = [
  'openevidence.com', 'businesswire', 'prnewswire', 'reuters', 'nature.com',
  'jamanetwork', 'nejm.org', 'fda.gov', 'sec.gov', 'bloomberg',
];
const SECONDARY = [
  'fiercehealthcare', 'statnews', 'beckershospitalreview', 'axios', 'cnbc',
  'forbes', 'nytimes', 'endpoints', 'medcitynews', 'techcrunch', 'sacra.com',
  'unite.ai', 'medium.com', 'substack.com',
];

function confidenceOf(url, src) {
  const u = String(url || '').toLowerCase();
  if (PRIMARY.some(h => u.includes(h))) return 'confirmed';
  if (SECONDARY.some(h => u.includes(h))) return 'reported';
  if (u) return 'reported';
  return 'inferred';
}

const CONF_LABEL = {
  confirmed: 'Confirmed', reported: 'Reported', inferred: 'Inferred',
};

// Some records store list-ish fields as a plain string, others as an array.
// Both shapes occur in the data, so normalise rather than assume.
const asArray = v => (Array.isArray(v) ? v : (v === null || v === undefined || v === '' ? [] : [String(v)]));
const asText = v => asArray(v).join(' ');

// ------------------------------------------------------- feature 1: signals

function scoreEvent(e) {
  let score = BASE[e.cat] || BASE.Other;
  const text = `${e.title || ''} ${e.desc || ''}`;

  // This tracker is about OpenEvidence. A story that isn't about OE at all is
  // context, not signal, and should not lead the feed.
  const aboutOE = /openevidence/i.test(text);
  if (aboutOE) score += 22;
  else score -= 16;

  const named = COMPETITORS.filter(c => text.includes(c));
  if (named.length) score += 6;
  // A comparative claim involving a competitor is the headline case.
  if (named.length && COMPARATIVE.test(text)) score += 30;
  if (/\b(valuation|raise|series [a-e]|funding round|\$\d+\s?[mb])\b/i.test(text)) score += 8;
  if (/\b(health system|hospital|deploys?|rollout|integrates?)\b/i.test(text)) score += 6;
  if (/\b(nature medicine|jama|nejm|annals)\b/i.test(text)) score += 10;
  if (e.url) score += 3;
  if (isNewEntry(e)) score += 4;

  // Routine sweeps should never lead the feed.
  if (/^(weekly|daily)\b/i.test(e.title || '')) score -= 24;
  if (/\b\d+ new (pubmed|arxiv|clinical ai) papers\b/i.test(text)) score -= 20;

  return Math.max(1, Math.min(100, Math.round(score)));
}

function buildSignals(timeline) {
  const seen = new Set();
  const out = [];
  for (const e of timeline) {
    const key = `${e.date}|${e.title}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const named = COMPETITORS.filter(c => `${e.title} ${e.desc}`.includes(c));
    out.push({
      date: e.date,
      cat: e.cat || 'Other',
      title: e.title,
      desc: (e.desc || '').slice(0, 300),
      src: e.src || '',
      url: e.url || '',
      score: scoreEvent(e),
      confidence: confidenceOf(e.url, e.src),
      competitors: named,
      comparative: named.length > 0 && COMPARATIVE.test(`${e.title} ${e.desc}`),
    });
  }
  // Rank by materiality first, then recency. Keep a bounded feed.
  out.sort((a, b) => (b.score - a.score) || String(b.date).localeCompare(String(a.date)));
  return out.slice(0, 60);
}

// --------------------------------------------------- feature 2: search index

function buildIndex({ timeline, competitors, partners, research, benchmarks }) {
  const idx = [];
  const push = (type, label, sub, href, ext) =>
    idx.push({ t: type, l: String(label).slice(0, 120), s: String(sub || '').slice(0, 90), h: href, x: ext ? 1 : 0 });

  const PAGES = [
    ['Overview', '/'], ['Timeline', '/timeline'], ['Funding', '/funding'],
    ['Products', '/products'], ['Features', '/features'], ['Competitors', '/competitors'],
    ['Partnerships', '/partnerships'], ['Publishers', '/publishers'], ['Tech Stack', '/tech'],
    ['Pharma', '/pharma'], ['Benchmarks', '/benchmarks'], ['SCT Benchmark', '/sct'],
    ['Publications', '/publications'], ['Doximity Ask', '/doximity'],
    ['Global Landscape', '/global'], ['Future', '/future'], ['Sources', '/sources'],
  ];
  for (const [label, href] of PAGES) push('Page', label, 'Section', href);

  // competitors.js mixes profile entries (name) with news entries (company);
  // using c.name alone put 'undefined' in the site search index.
  for (const c of competitors) push('Competitor', c.name || c.company || '', c.type || '', '/competitors');
  for (const p of partners) push('Partner', p.name, p.type || '', '/partnerships');

  for (const r of research) {
    const sub = [r.source, r.journal, r.published].filter(Boolean).join(' · ');
    push('Paper', r.title, sub, r.url || '/publications', !!r.url);
  }
  for (const b of benchmarks) {
    const sub = [b.source, b.journal, b.published].filter(Boolean).join(' · ');
    push('Benchmark', b.title, sub, b.url || '/benchmarks', !!b.url);
  }
  for (const t of timeline) push('Event', t.title, `${t.date} · ${t.cat}`, '/timeline');

  // de-dupe on type+label
  const seen = new Set();
  return idx.filter(e => {
    const k = `${e.t}|${e.l}`;
    if (seen.has(k)) return false;
    seen.add(k); return true;
  });
}

// ------------------------------------------------- feature 4: scoreboard

function positionOf(text) {
  const t = String(text || '');
  if (!/openevidence/i.test(t)) return null;

  const OE = 'openevidence';
  const OTHER = 'gpt|gemini|claude|chatgpt|doximity|uptodate|general[- ]purpose|frontier|base model|commercial llm';
  const WIN = 'outperform|surpass|better|higher|more accurate|superior|excel|beat|ahead';

  // Direction matters: "X outperformed OpenEvidence" is the opposite result to
  // "OpenEvidence outperformed X", and a naive keyword test scores them the same.
  const oeFirst = new RegExp(`${OE}[^.]{0,100}(${WIN})`, 'i');
  const otherFirst = new RegExp(`(${OTHER})[^.]{0,100}(${WIN})`, 'i');
  const oeBeaten = new RegExp(`(${WIN})[^.]{0,60}by[^.]{0,40}(${OTHER})`, 'i');
  const oeBehind = new RegExp(`(${OTHER})[^.]{0,100}(${WIN})[^.]{0,60}${OE}`, 'i');

  const oeWins = oeFirst.test(t) && !oeBehind.test(t);
  const otherWins = (otherFirst.test(t) && /openevidence/i.test(t)) || oeBeaten.test(t) || oeBehind.test(t);

  if (oeWins && !otherWins) return 'oe';
  if (otherWins && !oeWins) return 'competitor';
  return 'mixed';
}

function buildScoreboard(benchmarks, research) {
  const rows = [];
  for (const b of [...benchmarks, ...research]) {
    const blob = `${b.title || ''} ${asText(b.key_findings)} ${asText(b.abstract)} ${asText(b.key_findings_summary)}`;
    if (!/openevidence/i.test(blob)) continue;
    // A standing should only count studies that actually compare. Merely
    // mentioning OpenEvidence is not a result, and counting those inflated
    // the "mixed" bucket to 50 of 58.
    if (!COMPARATIVE.test(blob)) continue;
    // Attitude/adoption surveys describe what clinicians say, not head-to-head
    // results. They mention tools and comparison words but belong in research,
    // not in the competitive standing tally.
    if (/survey/i.test(b.type || '')) continue;
    const pos = positionOf(blob);
    if (!pos) continue;
    rows.push({
      title: b.title,
      journal: b.journal || b.source || '',
      published: b.published || '',
      tools: b.tools_evaluated || '',
      position: pos,
      confidence: confidenceOf(b.url, b.source),
      url: b.url || '',
      finding: (asArray(b.key_findings)[0] || asText(b.abstract) || '').slice(0, 260),
    });
  }
  rows.sort((a, b) => String(b.published).localeCompare(String(a.published)));
  const tally = { oe: 0, mixed: 0, competitor: 0 };
  rows.forEach(r => { tally[r.position] = (tally[r.position] || 0) + 1; });
  return { generated: new Date().toISOString().slice(0, 10), total: rows.length, tally, rows: rows.slice(0, 40) };
}

// ------------------------------------------- feature 5: matrix diffing

// ISO week key, so a snapshot is taken at most once per week.
function isoWeek(d) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const week = Math.ceil((((date - yearStart) / 86400000) + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
}

const REGIONS = ['us', 'eu', 'uk', 'cn', 'in', 'jp', 'sea', 'latam', 'mea'];

/**
 * Snapshot the availability matrix weekly and diff against the previous week.
 * History lives in data/matrix-history.json (machine state, not shipped).
 */
function buildMatrixChanges(matrix) {
  const state = {};
  for (const r of matrix) {
    state[r.platform] = {};
    for (const k of REGIONS) state[r.platform][k] = r[k] || 'no';
  }

  const histPath = path.join(DATA, 'matrix-history.json');
  let hist = { snapshots: [] };
  try { hist = JSON.parse(fs.readFileSync(histPath, 'utf8')); } catch (e) { /* first run */ }
  if (!Array.isArray(hist.snapshots)) hist.snapshots = [];

  const thisWeek = isoWeek(new Date());
  const prior = hist.snapshots
    .filter(s => s.week !== thisWeek)
    .sort((a, b) => String(b.week).localeCompare(String(a.week)));
  const baseline = prior[0] || null;

  const changes = [];
  const platforms = new Set([...Object.keys(state), ...(baseline ? Object.keys(baseline.state) : [])]);
  if (baseline) {
    for (const p of platforms) {
      const now = state[p] || {};
      const was = baseline.state[p] || {};
      const existed = Object.prototype.hasOwnProperty.call(baseline.state, p);
      for (const k of REGIONS) {
        const a = was[k] || (existed ? 'no' : null);
        const b = now[k] || 'no';
        if (a !== b) {
          changes.push({
            platform: p, region: k,
            from: existed ? (was[k] || 'no') : null,
            to: now[k] || 'no',
            kind: existed ? 'changed' : 'added',
          });
        }
      }
    }
  }

  // Upsert this week's snapshot, keep a rolling window.
  const idx = hist.snapshots.findIndex(s => s.week === thisWeek);
  const snap = { week: thisWeek, date: new Date().toISOString().slice(0, 10), state };
  if (idx >= 0) hist.snapshots[idx] = snap; else hist.snapshots.push(snap);
  hist.snapshots.sort((a, b) => String(a.week).localeCompare(String(b.week)));
  hist.snapshots = hist.snapshots.slice(-16);
  fs.writeFileSync(histPath, JSON.stringify(hist, null, 1));

  const statusChanges = changes.filter(c => c.kind === 'changed');
  const newPlatforms = [...new Set(changes.filter(c => c.kind === 'added').map(c => c.platform))];

  return {
    generated: new Date().toISOString().slice(0, 10),
    thisWeek,
    baselineWeek: baseline ? baseline.week : null,
    baselineDate: baseline ? baseline.date : null,
    // Two different signals. A platform appearing for the first time is not the
    // same event as an existing platform moving, and counting them together
    // made one week read as "81 changes" when nothing had actually shifted.
    statusChangeCount: statusChanges.length,
    newPlatformCount: newPlatforms.length,
    newPlatforms,
    changeCount: changes.length,
    changes,
  };
}

// ------------------------------------------------------------------- main

function banner(name, note) {
  return `// AUTO-GENERATED by scripts/build_frontend_data.js — do not edit by hand.\n` +
         `// ${note}\n`;
}

/** Minimal CSV parser that tolerates unquoted commas in the last column. */
function parseCsv(text) {
  const rows = [];
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const cells = [];
    let cur = '';
    let quoted = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (quoted && line[i + 1] === '"') { cur += '"'; i++; }
        else quoted = !quoted;
      } else if (ch === ',' && !quoted) {
        cells.push(cur); cur = '';
      } else {
        cur += ch;
      }
    }
    cells.push(cur);
    rows.push(cells);
  }
  return rows;
}

// -------------------------------------------------------- competitor long list
// data/competitors.csv is where the weekly tracker appends a newly-discovered
// competitor. It had 52 rows that NO page rendered: the competitors page read
// data/competitors.js instead, so the page advertised "52 competitors tracked"
// while showing 13 cards. A new entrant landed in a file nobody looked at.
//
// Project the CSV into a front-end data file so the wider watch is visible
// and the count on the page is backed by something a visitor can actually
// read.
const COMPETITOR_CSV_COLUMNS = [
  'company', 'founded', 'hq', 'type', 'focus', 'keyProduct', 'launchDate',
  'revenue', 'valuation', 'physicians', 'healthSystems', 'funding',
  'investors', 'comparison', 'url',
];

function buildCompetitorLong() {
  const csvPath = path.join(DATA, 'competitors.csv');
  if (!fs.existsSync(csvPath)) return [];
  const rows = parseCsv(fs.readFileSync(csvPath, 'utf8'));
  const out = [];
  for (const cells of rows.slice(1)) {
    if (!cells.length || !cells[0] || !cells[0].trim()) continue;
    const row = {};
    COMPETITOR_CSV_COLUMNS.forEach((key, i) => { row[key] = (cells[i] || '').trim(); });
    if (!row.company) continue;
    // The site bans em-dashes in prose, and the copy-tell healer only runs
    // before this rebuild, so strip them here rather than let them ship.
    for (const key of Object.keys(row)) row[key] = String(row[key]).replace(/\u2014/g, '-');
    out.push(row);
  }
  return out;
}

function main() {
  const timeline = loadJsVar('timeline.js', 'timelineData');
  const competitors = loadJsVar('competitors.js', 'competitorsData');
  const partners = loadJsVar('partners.js', 'partnersData');
  const research = loadJson('research.json');
  const benchmarks = loadJson('benchmarks.json');

  console.log('sources:',
    `timeline=${timeline.length}`, `competitors=${competitors.length}`,
    `partners=${partners.length}`, `research=${research.length}`, `benchmarks=${benchmarks.length}`);

  const signals = buildSignals(timeline);
  const index = buildIndex({ timeline, competitors, partners, research, benchmarks });
  const scoreboard = buildScoreboard(benchmarks, research);
  const matrixChanges = buildMatrixChanges(loadJsVar('globalMatrix.js', 'globalMatrixData'));
  const competitorLong = buildCompetitorLong();

  fs.writeFileSync(path.join(DATA, 'signals.js'),
    banner('signals.js', 'Materiality-ranked events. score 1-100; confidence: confirmed|reported|inferred.') +
    `var signalsData = ${JSON.stringify(signals, null, 1)};\n`);

  fs.writeFileSync(path.join(DATA, 'search-index.js'),
    banner('search-index.js', 'Cmd+K index. t=type l=label s=sub h=href x=external') +
    `var searchIndexData = ${JSON.stringify(index)};\n`);

  fs.writeFileSync(path.join(DATA, 'scoreboard.js'),
    banner('scoreboard.js', 'Head-to-head standing derived from evaluation studies.') +
    `var scoreboardData = ${JSON.stringify(scoreboard, null, 1)};\n`);

  fs.writeFileSync(path.join(DATA, 'matrix-changes.js'),
    banner('matrix-changes.js', 'Availability movements vs the previous weekly snapshot.') +
    `var matrixChangesData = ${JSON.stringify(matrixChanges, null, 1)};\n`);

  fs.writeFileSync(path.join(DATA, 'competitorsLong.js'),
    banner('competitorsLong.js', 'Broader tracked competitor landscape, projected from data/competitors.csv.') +
    `var competitorsLongData = ${JSON.stringify(competitorLong, null, 1)};\n`);

  console.log(`signals:    ${signals.length} (top score ${signals[0] ? signals[0].score : 0})`);
  console.log(`competitors: ${competitorLong.length} rows in the broader tracked landscape`);
  console.log(`index:      ${index.length} entries`);
  console.log(`scoreboard: ${scoreboard.rows.length} shown of ${scoreboard.total} comparative studies`, JSON.stringify(scoreboard.tally));
  console.log(`matrix:     ${matrixChanges.changeCount} changes vs ${matrixChanges.baselineWeek || '(no baseline yet)'}`);
  console.log('top 3 signals:');
  signals.slice(0, 3).forEach(s => console.log(`  [${s.score}] ${s.confidence} · ${s.title.slice(0, 70)}`));
}

main();
