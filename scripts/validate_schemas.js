#!/usr/bin/env node
/**
 * Schema validation for the data/*.js files the pages actually render.
 *
 * WHY THIS EXISTS
 * ---------------
 * scripts/validate_data.py covers research.json and benchmarks.json only. The
 * pre-commit hook runs `node --check` on every data/*.js, but that is a SYNTAX
 * check: a file can parse perfectly and still hold records with the wrong
 * field names or the wrong types. The pages then render blanks, or throw on a
 * field they assume is an array.
 *
 * Real drift this catches, all found in the current data:
 *   - publications.js carries BOTH `findings` (105 records) and `finding` (7).
 *     A renderer reading only one silently drops the other.
 *   - partners.js carries BOTH `name` (52) and `partner` (14). The page reads
 *     `p.name || p.partner`, so it works by accident, not by contract.
 *   - benchmarks.json `key_findings` is a string on 184 records, a list on 162
 *     and null on 148, while the page calls findings.map().
 *   - competitors.js and emergingTrends.js each hold two different record
 *     shapes in one array.
 *
 * Usage:
 *   node scripts/validate_schemas.js           report, exit 1 on errors
 *   node scripts/validate_schemas.js --json    machine-readable
 *   node scripts/validate_schemas.js --warn    exit 0 even with errors
 *
 * This validates; it does not rewrite. Auto-normalising a hand-maintained data
 * file is how records get lost, so the fix belongs in the tracker runbook.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const DATA = path.join(ROOT, 'data');
const JSON_OUT = process.argv.includes('--json');
const WARN_ONLY = process.argv.includes('--warn');

// ---------------------------------------------------------------- date parser
const MONTHS = { jan:1, feb:2, mar:3, apr:4, may:5, jun:6, jul:7, aug:8, sep:9, oct:10, nov:11, dec:12 };
function parseDate(str) {
  if (str === null || str === undefined) return null;
  const s = String(str).trim();
  if (!s) return null;
  let m;
  if ((m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) return { y:+m[1], mo:+m[2], d:+m[3], p:'day' };
  if ((m = s.match(/^([A-Za-z]{3,9})\.?\s+(\d{1,2}),?\s+(\d{4})$/))) {
    const mo = MONTHS[m[1].slice(0,3).toLowerCase()]; if (!mo) return null;
    return { y:+m[3], mo, d:+m[2], p:'day' };
  }
  if ((m = s.match(/^(\d{4})\s+([A-Za-z]{3,9})\.?\s+(\d{1,2})$/))) {
    const mo = MONTHS[m[2].slice(0,3).toLowerCase()]; if (!mo) return null;
    return { y:+m[1], mo, d:+m[3], p:'day' };
  }
  if ((m = s.match(/^(\d{4})-(\d{1,2})$/))) return { y:+m[1], mo:+m[2], d:0, p:'month' };
  if ((m = s.match(/^([A-Za-z]{3,9})\.?,?\s+(\d{4})$/))) {
    const mo = MONTHS[m[1].slice(0,3).toLowerCase()]; if (!mo) return null;
    return { y:+m[2], mo, d:0, p:'month' };
  }
  // "2026 Dec" / "2027 Apr" — year-first, month precision. publications.js uses
  // this shape; without it these records were reported as unparseable.
  if ((m = s.match(/^(\d{4})\s+([A-Za-z]{3,9})$/))) {
    const mo = MONTHS[m[2].slice(0,3).toLowerCase()]; if (!mo) return null;
    return { y:+m[1], mo, d:0, p:'month' };
  }
  if ((m = s.match(/^(\d{4})$/))) return { y:+m[1], mo:0, d:0, p:'year' };
  return null;
}

// ---------------------------------------------------------------- schemas
// required : every record must have at least one of each group (arrays = aliases)
// optional : checked for type/date when present
// array    : fields that MUST be arrays (a renderer calls .map on them)
// date     : fields that must parse as a date when present
const SCHEMAS = {
  'timeline.js':            { global:'timelineData', required:[['date'],['title'],['desc']], date:['date'] },
  'publications.js':        { global:'publicationsData', required:[['title'],['journal']],
                              aliases:[['findings','finding']], date:['date'], warnMissing:[['findings','finding']] },
  'partners.js':            { global:'partnersData', required:[['date'],['type'],['name','partner']],
                              aliases:[['name','partner']], date:['date'], warnMissing:[['desc']] },
  'globalTimeline.js':      { global:'globalTimelineData', required:[['date'],['region'],['title'],['desc']], date:['date'] },
  'competitors.js':         { global:'competitorsData', required:[['type'],['desc']],
                              shapes:{ card:[['name'],['badge'],['stats']], news:[['company'],['date']] } },
  'products.js':            { global:'productsData', required:[['date'],['name'],['desc']], date:['date'] },
  'oeFeatures.js':          { global:'oeFeaturesData', required:[['cat'],['name'],['desc']], date:['date'] },
  // `model` is deliberately not required: 8 tools genuinely do not disclose one,
  // and that is a fact about the vendor, not a broken record.
  'modelStack.js':          { global:'modelStackData', required:[['tool'],['vendor'],['category'],['asOf']], date:['asOf'], warnMissing:[['model']] },
  'benchmarks.js':          { global:'benchmarksData', required:[['id'],['title']], array:['findings'] },
  'regulatory.js':          { global:'regulatoryData', required:[['date'],['region'],['title'],['desc']], date:['date'] },
  'emergingTrends.js':      { global:'emergingTrendsData', required:[['desc'],['region'],['src']],
                              shapes:{ trend:[['name'],['metric'],['trajectory']], item:[['date'],['title']] } },
  'abridgeTimeline.js':     { global:'abridgeTimelineData', required:[['date'],['title']], date:['date'] },
  'abridgeResearch.js':     { global:'abridgeResearchData', required:[['title'],['type'],['date'],['finding']], date:['date'] },
  'phaTimeline.js':         { global:'phaTimelineData', required:[['date'],['title']], date:['date'] },
  'phaResearch.js':         { global:'phaResearchData', required:[['title'],['type'],['date'],['finding']], date:['date'] },
  'signals.js':             { global:'signalsData', required:[['date'],['cat'],['title'],['src'],['score']], date:['date'] },
  'sources.js':             { global:'sourcesData', required:[['name'],['url']] },
  'hcpApps.js':             { global:'hcpAppsData', required:[['name'],['region'],['status']], array:['apps'] },
  'countryMap.js':          { global:'countryMapData', required:[['iso'],['name'],['oe']], array:['claims'] }
};

function loadGlobal(file, globalName) {
  const ctx = vm.createContext({ console, window:{}, Date, Math, JSON, Object, Array, String, Number });
  try {
    vm.runInContext(fs.readFileSync(path.join(DATA, file), 'utf8'), ctx, { filename: file });
  } catch (e) {
    return { error: `does not evaluate: ${e.message}` };
  }
  if (ctx[globalName] === undefined) return { error: `does not define ${globalName}` };
  return { data: ctx[globalName] };
}

const report = [];
let errors = 0, warnings = 0;

for (const [file, sch] of Object.entries(SCHEMAS)) {
  const res = loadGlobal(file, sch.global);
  if (res.error) { report.push({ file, level:'error', kind:'load', msg: res.error }); errors++; continue; }
  const arr = Array.isArray(res.data) ? res.data : [];
  const issues = { missing:{}, badDate:{}, notArray:{}, alias:{}, shape:{} };
  let undated = 0;

  arr.forEach((r, i) => {
    if (!r || typeof r !== 'object') { issues.missing[`record ${i} is not an object`] = (issues.missing[`record ${i} is not an object`]||0)+1; return; }

    (sch.required || []).forEach(group => {
      if (!group.some(k => r[k] !== undefined && r[k] !== null && String(r[k]).trim() !== '')) {
        const key = group.join('|');
        issues.missing[key] = (issues.missing[key] || 0) + 1;
      }
    });

    (sch.array || []).forEach(k => {
      if (r[k] !== undefined && !Array.isArray(r[k])) {
        issues.notArray[k] = (issues.notArray[k] || 0) + 1;
      }
    });

    (sch.date || []).forEach(k => {
      if (r[k] === undefined || r[k] === null || r[k] === '') return;
      if (!parseDate(r[k])) issues.badDate[k] = (issues.badDate[k] || 0) + 1;
    });

    // alias drift: a record carrying BOTH names of the same concept
    (sch.aliases || []).forEach(group => {
      const present = group.filter(k => r[k] !== undefined && r[k] !== null && String(r[k]).trim() !== '');
      if (present.length > 1) issues.alias[group.join('+')] = (issues.alias[group.join('+')] || 0) + 1;
    });

    if (sch.shapes) {
      const matched = Object.entries(sch.shapes).filter(([, groups]) =>
        groups.every(g => g.some(k => r[k] !== undefined && r[k] !== null && String(r[k]).trim() !== '')));
      if (matched.length === 0) issues.shape['matches no declared shape'] = (issues.shape['matches no declared shape']||0)+1;
      else if (matched.length > 1) issues.shape['matches multiple shapes'] = (issues.shape['matches multiple shapes']||0)+1;
    }

    if (sch.date && sch.date.every(k => !parseDate(r[k]))) undated++;
  });

  // alias usage across the whole file, not just per record
  const aliasUsage = [];
  (sch.aliases || []).forEach(group => {
    const counts = group.map(k => arr.filter(r => r && r[k] !== undefined && r[k] !== null && String(r[k]).trim() !== '').length);
    if (counts.filter(c => c > 0).length > 1) {
      aliasUsage.push(`${group.join(' vs ')}: ${group.map((k,i)=>`${k}=${counts[i]}`).join(', ')}`);
    }
  });

  const warnMissing = [];
  (sch.warnMissing || []).forEach(group => {
    const n = arr.filter(r => r && !group.some(k => r[k] !== undefined && r[k] !== null && String(r[k]).trim() !== '')).length;
    if (n) warnMissing.push(`${group.join('|')} absent on ${n} (${Math.round(100*n/arr.length)}%)`);
  });

  // Unparseable dates are a WARNING, not an error: the data legitimately holds
  // non-dates ("Ongoing", "2025-2026", "Feb 24, 2026 (online); May 2026 (print)").
  // Missing required fields and wrong types are errors, because those blank or
  // break a renderer.
  const hard = Object.keys(issues.missing).length + Object.keys(issues.notArray).length;
  if (hard) errors += hard;
  const soft = aliasUsage.length + warnMissing.length + Object.keys(issues.shape).length
             + Object.keys(issues.badDate).length + (undated ? 1 : 0);
  warnings += soft;

  report.push({ file, global: sch.global, records: arr.length, undated, issues, aliasUsage, warnMissing,
                level: hard ? 'error' : (soft ? 'warn' : 'ok') });
}

if (JSON_OUT) {
  console.log(JSON.stringify({ errors, warnings, report }, null, 1));
  process.exit(WARN_ONLY ? 0 : (errors ? 1 : 0));
}

console.log('='.repeat(84));
console.log('SCHEMA VALIDATION — data/*.js');
console.log('='.repeat(84));
for (const r of report) {
  const mark = r.level === 'error' ? 'FAIL' : (r.level === 'warn' ? 'warn' : ' ok ');
  console.log(`\n  [${mark}] ${r.file.padEnd(24)} ${String(r.records).padStart(4)} records`);
  if (r.issues) {
    Object.entries(r.issues.missing).forEach(([k,v]) => console.log(`         missing ${k.padEnd(22)} ${v} record(s)`));
    Object.entries(r.issues.notArray).forEach(([k,v]) => console.log(`         ${k} is not an array       ${v} record(s)`));
    Object.entries(r.issues.badDate).forEach(([k,v]) => console.log(`         unparseable date in ${k.padEnd(10)} ${v} record(s) (warning)`));
  }
  (r.aliasUsage || []).forEach(a => console.log(`         ALIAS DRIFT  ${a}`));
  (r.warnMissing || []).forEach(a => console.log(`         gap          ${a}`));
  if (r.issues && Object.keys(r.issues.shape).length) {
    Object.entries(r.issues.shape).forEach(([k,v]) => console.log(`         shape        ${k}: ${v}`));
  }
  if (r.undated) console.log(`         undated      ${r.undated} record(s) carry no parseable date`);
}

console.log('\n' + '='.repeat(84));
console.log(`  ${errors} error(s), ${warnings} warning(s)`);
if (errors && !WARN_ONLY) { console.log('  Fix the tracker runbook that writes these records, then commit.'); process.exit(1); }
process.exit(0);
