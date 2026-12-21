
// === SHARED JS (loaded on all pages) ===
var chartColor = '#E4643D';
var chartColorLight = 'rgba(228,100,61,0.15)';

// === THEME (light is default; dark is the override) ======================
function currentTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function cssVar(name, fallback) {
  var v = getComputedStyle(document.documentElement).getPropertyValue(name);
  return (v && v.trim()) || fallback;
}

function getThemeColors() {
  return {
    text: cssVar('--oe-chart-ink', '#1A2520'),
    grid: cssVar('--oe-grid-line', 'rgba(0,0,0,0.07)'),
    bg: cssVar('--oe-dark-card', '#FFFFFF'),
    tooltipBg: cssVar('--oe-tooltip-bg', '#1A2520'),
    tooltipText: cssVar('--oe-tooltip-text', '#E8E6E1'),
    tooltipBorder: cssVar('--oe-tooltip-border', '#2D3D32'),
  };
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem('oe-theme', theme); } catch (e) {}
  var btn = document.querySelector('.theme-toggle');
  if (btn) {
    btn.textContent = theme === 'dark' ? '☀ Light Mode' : '☾ Dark Mode';
    btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
  }
  // Charts bake their colours in at construction, so they must be rebuilt.
  if (typeof buildPageCharts === 'function') buildPageCharts();
}

function toggleTheme() {
  applyTheme(currentTheme() === 'dark' ? 'light' : 'dark');
}

// Restore the reader's choice before first paint of the charts.
(function restoreTheme() {
  var saved = null;
  try { saved = localStorage.getItem('oe-theme'); } catch (e) {}
  var theme = saved || 'light';
  document.documentElement.setAttribute('data-theme', theme);
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.theme-toggle');
    if (btn) {
      btn.textContent = theme === 'dark' ? '☀ Light Mode' : '☾ Dark Mode';
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
  });
})();

let charts = [];

function makeChart(id, labels, data, label, type='line') {
  const el = document.getElementById(id);
  if (!el) { console.warn('[OE] Chart canvas #' + id + ' not found'); return null; }
  const ctx = el.getContext('2d');
  const tc = getThemeColors();
  return new Chart(ctx, {
    type: type,
    data: {
      labels: labels,
      datasets: [{
        label: label,
        data: data,
        borderColor: chartColor,
        backgroundColor: chartColorLight,
        borderWidth: 2,
        fill: type === 'line',
        tension: 0.3,
        pointBackgroundColor: chartColor,
        pointRadius: 5,
        pointHoverRadius: 7,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: tc.tooltipBg,
          titleColor: chartColor,
          bodyColor: tc.tooltipText,
          borderColor: tc.tooltipBorder,
          borderWidth: 1,
        }
      },
      scales: {
        x: { grid: { color: tc.grid }, ticks: { color: tc.text } },
        y: { grid: { color: tc.grid }, ticks: { color: tc.text } }
      }
    }
  });
}

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('sidebarOverlay');
  if (sidebar) sidebar.classList.toggle('open');
  if (hamburger) hamburger.classList.toggle('open');
  if (overlay) overlay.classList.toggle('show');
}

// Close sidebar on nav link click (mobile)
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.sidebar .nav-links a').forEach(a => {
    a.addEventListener('click', () => {
      if (window.innerWidth <= 768) toggleSidebar();
    });
  });
});

// === DATA FRESHNESS (derived, not hardcoded) ==============================
// Every page used to hardcode "Updated: <date>" in the sidebar, so all 17
// pages drifted out of sync with the data. Derive it from whatsNew.js instead.
function parseWhatsNewDate(s) {
  var t = Date.parse(String(s || '').replace(/(\d)(st|nd|rd|th)/i, '$1'));
  return isNaN(t) ? null : new Date(t);
}

// === NEW BADGE (age-aware) ==============================================
// The `new:true` flag in the data files is set when an entry is added and
// was never aged out, so a July entry kept showing a NEW badge months
// later. The tracker runbooks say to strip the flag after 14 days, but
// that step only runs when a tracker happens to touch that file.
//
// Derive the badge from the entry's own date at render time instead.
// This makes the badge correct for every entry, in every file, forever,
// without depending on a cleanup pass. The flag still has to be set --
// `new:true` means "this is a newly tracked item" -- but it only counts
// as NEW while the entry's date is inside the window.
//
// The window is 14 days, matching the runbooks' stated rule.
var OE_NEW_WINDOW_DAYS = 14;

// Date fields an entry might carry, most specific first.
var OE_NEW_DATE_FIELDS = ['date', 'published', 'updated', 'announced', 'since', 'launched', 'year'];

// Parse the date formats the data files actually use:
//   "2026-10-13"  "Oct 13, 2026"  "Oct 2026"  "2026"
function oeParseEntryDate(entry) {
  if (!entry) return null;
  for (var i = 0; i < OE_NEW_DATE_FIELDS.length; i++) {
    var raw = entry[OE_NEW_DATE_FIELDS[i]];
    if (raw === undefined || raw === null || raw === '') continue;

    // Numeric year, e.g. date:"2026" -> Jan 1 of that year.
    if (typeof raw === 'number' || /^\d{4}$/.test(String(raw))) {
      var y = parseInt(raw, 10);
      if (y >= 1990 && y <= 2100) return new Date(y, 0, 1);
      continue;
    }

    var s = String(raw).trim();
    // ISO-ish: 2026-10-13 (possibly with a time part)
    var m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (m) return new Date(+m[1], +m[2] - 1, +m[3]);

    // "Oct 13, 2026" / "October 13 2026" / "Oct 2026"
    var t = Date.parse(s);
    if (!isNaN(t)) return new Date(t);

    // "2026-10" style that Date.parse may reject on some engines
    m = s.match(/^(\d{4})-(\d{1,2})$/);
    if (m) return new Date(+m[1], +m[2] - 1, 1);
  }
  return null;
}

// True when the entry is flagged new AND still inside the age window.
function oeIsNew(entry) {
  if (!entry || !entry.new) return false;
  var d = oeParseEntryDate(entry);
  if (!d) return true; // no parseable date: fall back to the flag itself
  var ageDays = (Date.now() - d.getTime()) / 86400000;
  return ageDays <= OE_NEW_WINDOW_DAYS && ageDays >= -1;
}

// Renders the badge markup for an entry, or '' when it is not new.
function oeNewBadge(entry) {
  return oeIsNew(entry) ? '<span class="new-badge">NEW</span>' : '';
}

// === FRESHNESS (PER PAGE) =============================================
// The sidebar used to show whatsNewData[0] on EVERY page, so a tab whose own
// data stopped in August still read "Data current to Dec 19". That is why
// per-page staleness stayed invisible for months.
//
// Now each page's date is derived from the data globals THAT PAGE actually
// loads, excluding the two site-wide files (whatsNewData, siteMetrics) which
// would otherwise mask it. No per-page markup is needed: the globals are
// detected from what the page loaded. Falls back to whatsNewData when a page
// has no dated data of its own.
var OE_FRESH_GLOBALS = [
  'timelineData', 'publicationsData', 'partnersData', 'globalTimelineData',
  'competitorsData', 'competitorsLongData', 'productsData', 'oeFeaturesData',
  'modelStackData', 'benchmarksData', 'pharmaData', 'futureData', 'sourcesData',
  'signalsData', 'abridgeTimelineData', 'abridgePartnersData', 'abridgeProductsData',
  'abridgeResearchData', 'abridgeSourcesData', 'phaTimelineData', 'phaPlayersData',
  'phaResearchData', 'phaSourcesData', 'phaFreeTierData', 'globalMatrixData',
  'globalRegionsData', 'emergingTrendsData', 'regulatoryData', 'matrixChangesData',
  'dxTimelineData', 'scoreboardData', 'hcpAppsData', 'countryMapData',
  'sctPublishedData', 'sctResultsData', 'PUBLISHERS'
];
var OE_FRESH_DATE_FIELDS = ['date', 'firstSeen', 'asOf', 'published', 'updated', 'announced', 'since', 'launched'];

function oePageFreshness() {
  var today = oeTodayKey();
  var best = null, bestSrc = '';
  for (var g = 0; g < OE_FRESH_GLOBALS.length; g++) {
    var arr = oeGlobal(OE_FRESH_GLOBALS[g]);
    if (!arr) continue;
    var list = Array.isArray(arr) ? arr : (arr.items || arr.data || []);
    for (var i = 0; i < list.length; i++) {
      var rec = list[i];
      if (!rec) continue;
      for (var f = 0; f < OE_FRESH_DATE_FIELDS.length; f++) {
        var raw = rec[OE_FRESH_DATE_FIELDS[f]];
        if (raw === undefined || raw === null || raw === '') continue;
        var pd = oeParseDate(raw);
        if (!pd) continue;
        if (pd.key > today) continue;            // forward-dated never counts as fresh
        if (best === null || pd.key > best) { best = pd.key; bestSrc = OE_FRESH_GLOBALS[g]; }
        break;
      }
    }
  }
  return { key: best, source: bestSrc };
}

function renderFreshness() {
  var pf = oePageFreshness();
  var key = pf.key;
  var label = '';

  if (key !== null) {
    label = oeFmtKey(key);
  } else if (typeof whatsNewData !== 'undefined' && whatsNewData && whatsNewData.length) {
    // No dated data of its own: fall back to the site-wide feed.
    var pd = oeParseDate(whatsNewData[0].date);
    if (pd) { key = pd.key; label = oeFmtKey(key); }
  }
  if (key === null) return;

  var days = Math.max(0, oeAgeDays(key) || 0);
  var state = days <= 2 ? 'fresh' : (days <= 7 ? 'aging' : 'stale');
  var ago = days === 0 ? 'today' : (days === 1 ? '1 day ago' : days + ' days ago');

  var nodes = document.querySelectorAll('.updated-info');
  for (var i = 0; i < nodes.length; i++) {
    var el = nodes[i];
    if (el.classList && el.classList.remove) { el.classList.remove('fresh', 'aging', 'stale'); }
    if (el.classList && el.classList.add) { el.classList.add('freshness', state); }
    if (el.setAttribute) { el.setAttribute('title', 'Newest entry in this page\'s own data: ' + label); }
    el.innerHTML = '<span class="freshness-dot"></span>Data through ' + label + ' · ' + ago;
  }

  var hero = document.querySelector('.hero .updated');
  if (hero && hero.setAttribute) hero.setAttribute('data-freshness', state);
}

document.addEventListener('DOMContentLoaded', renderFreshness);

// === SITE STATS (derived from data/metrics.js) ==========================
// The stat cards, chart captions, and prose counts used to be hardcoded, so
// they drifted every time a search agent wrote new data. They now render from
// siteMetrics, which scripts/sync_site.js regenerates from metrics.csv.
function fmtShort(n) {
  if (n >= 1e9) return Number((n / 1e9).toFixed(2)) + 'B';
  if (n >= 1e6) return Number((n / 1e6).toFixed(2)) + 'M';
  if (n >= 1e3) return Number((n / 1e3).toFixed(1)) + 'K';
  return String(n);
}

function seriesSummary(key, s) {
  var first = s.values[0];
  var last = s.values[s.values.length - 1];
  var fl = s.labels[0];
  var ll = s.labels[s.labels.length - 1];
  if (key === 'consultations') return 'From ' + fmtShort(first) + '/month (' + fl + ') to ' + fmtShort(last) + '/month (' + ll + ')';
  if (key === 'physicians') return 'From ' + fmtShort(first) + ' (' + fl + ') to ' + fmtShort(last) + ' (' + ll + ')';
  if (key === 'valuation_b') return '$' + first + 'B → $' + last + 'B (' + fl + ' → ' + ll + ')';
  if (key === 'revenue_m') return '$' + first + 'M → $' + last + 'M annualized (' + fl + ' → ' + ll + ')';
  if (key === 'funding_m') return 'Cumulative $' + first + 'M → $' + last + 'M (' + fl + ' → ' + ll + ')';
  return fl + ' → ' + ll;
}

function renderSiteStats() {
  if (typeof siteMetrics === 'undefined' || !siteMetrics) return;

  document.querySelectorAll('[data-stat]').forEach(function (card) {
    var m = siteMetrics.latest && siteMetrics.latest[card.getAttribute('data-stat')];
    if (!m) return;
    var v = card.querySelector('.value');
    if (v && m.display) v.textContent = m.display;
    var sub = card.querySelector('.sub');
    if (sub && m.month) {
      var html = m.month;
      if (m.source && m.sourceHost) {
        html += ' · <a href="' + m.source + '" target="_blank" rel="noopener">' + m.sourceHost + '</a>';
      }
      sub.innerHTML = html;
    }
  });

  document.querySelectorAll('[data-count]').forEach(function (el) {
    var n = siteMetrics.counts && siteMetrics.counts[el.getAttribute('data-count')];
    if (typeof n === 'number') el.textContent = n;
  });

  document.querySelectorAll('[data-series-sub]').forEach(function (el) {
    var key = el.getAttribute('data-series-sub');
    var s = siteMetrics.series && siteMetrics.series[key];
    if (s && s.values && s.values.length) el.textContent = seriesSummary(key, s);
  });
}

document.addEventListener('DOMContentLoaded', renderSiteStats);

// === SIGNAL FEED (materiality-ranked) =====================================
function signalTier(score) {
  if (score >= 85) return 1;
  if (score >= 70) return 2;
  if (score >= 55) return 3;
  return 4;
}

function renderSignals() {
  var host = document.getElementById('signalFeed');
  if (!host || typeof signalsData === 'undefined' || !signalsData.length) return;
  var limit = parseInt(host.getAttribute('data-limit') || '8', 10);

  var html = '<h2>Top <span class="accent">Signals</span></h2>';
  html += '<p class="section-sub">Ranked by materiality, not recency. Competitive results and ' +
          'announcements outrank routine research sweeps.</p>';
  html += '<ul class="signal-list">';

  signalsData.slice(0, limit).forEach(function (s, i) {
    var tier = signalTier(s.score);
    var title = s.url
      ? '<a href="' + s.url + '" target="_blank" rel="noopener">' + s.title + '</a>'
      : s.title;
    var flags = [];
    if (s.comparative) flags.push('<span class="sig-flag">head-to-head</span>');
    if (s.competitors && s.competitors.length) flags.push(s.competitors.slice(0, 3).join(', '));

    html += '<li class="signal-item tier-' + tier + '">';
    html += '<div class="signal-rank">' + (i + 1) + '</div>';
    html += '<div class="signal-body">';
    html += '<div class="signal-title">' + title + '</div>';
    if (s.desc) html += '<div class="signal-desc">' + s.desc + '</div>';
    html += '<div class="signal-meta">';
    html += '<span class="sig-cat">' + (s.cat || '') + '</span>';
    html += '<span>' + (s.date || '') + '</span>';
    if (s.src) html += '<span>' + s.src + '</span>';
    html += '<span class="confidence ' + s.confidence + '">' + s.confidence + '</span>';
    if (flags.length) html += '<span>' + flags.join(' &middot; ') + '</span>';
    html += '</div></div></li>';
  });
  html += '</ul>';
  host.innerHTML = html;
}

// === COMPETITIVE SCOREBOARD ===============================================
function renderScoreboard() {
  var host = document.getElementById('scoreboard');
  if (!host || typeof scoreboardData === 'undefined') return;
  var d = scoreboardData, t = d.tally || {};

  var html = '<h2>Head-to-Head <span class="accent">Standing</span></h2>';
  html += '<p class="section-sub">Derived from ' + (d.total || (d.rows || []).length) +
          ' published evaluation studies that name OpenEvidence. Position is inferred from each ' +
          'study\u2019s reported findings, so treat it as a reading of the evidence, not a verdict.</p>';

  html += '<div class="score-tally">';
  html += '<div class="tally oe"><div class="n">' + (t.oe || 0) + '</div><div class="k">OpenEvidence ahead</div></div>';
  html += '<div class="tally mixed"><div class="n">' + (t.mixed || 0) + '</div><div class="k">Mixed / no clear leader</div></div>';
  html += '<div class="tally competitor"><div class="n">' + (t.competitor || 0) + '</div><div class="k">Competitor ahead</div></div>';
  html += '</div>';

  html += '<ul class="score-rows">';
  (d.rows || []).slice(0, 12).forEach(function (r) {
    var label = { oe: 'OE ahead', mixed: 'Mixed', competitor: 'Competitor' }[r.position] || r.position;
    var title = r.url ? '<a href="' + r.url + '" target="_blank" rel="noopener">' + r.title + '</a>' : r.title;
    html += '<li class="score-row">';
    html += '<div class="pos ' + r.position + '">' + label + '</div>';
    html += '<div><div class="r-title">' + title + '</div>';
    if (r.finding) html += '<div class="r-finding">' + r.finding + '</div>';
    html += '<div class="r-meta">';
    if (r.journal) html += '<span>' + r.journal + '</span>';
    if (r.published) html += '<span>' + r.published + '</span>';
    html += '<span class="confidence ' + r.confidence + '">' + r.confidence + '</span>';
    html += '</div></div></li>';
  });
  html += '</ul>';
  host.innerHTML = html;
}

// === GLOBAL MATRIX: filter, sort, change-highlight ========================
function initMatrix() {
  var table = document.getElementById('globalMatrix');
  var bar = document.getElementById('matrixToolbar');
  if (!table || typeof globalMatrixData === 'undefined') return;

  var REGIONS = ['us','eu','uk','cn','in','jp','sea','latam','mea'];
  var REGION_LABEL = { us:'US', eu:'EU', uk:'UK', cn:'China', in:'India', jp:'Japan', sea:'SE Asia', latam:'LATAM', mea:'MEA' };
  var state = { region: 'all', avail: 'all', sort: 'name', q: '' };

  var toolbar = bar || document.createElement('div');
  if (!bar) { toolbar.className = 'matrix-toolbar'; toolbar.id = 'matrixToolbar';
              table.parentNode.parentNode.insertBefore(toolbar, table.parentNode); }

  toolbar.innerHTML =
    '<label for="mxRegion">Region</label><select id="mxRegion"><option value="all">All</option>' +
    REGIONS.map(function(r){ return '<option value="'+r+'">'+REGION_LABEL[r]+'</option>'; }).join('') + '</select>' +
    '<label for="mxAvail">Status</label><select id="mxAvail">' +
      '<option value="all">Any</option><option value="yes">Available</option>' +
      '<option value="partial">Partial</option><option value="no">Unavailable</option>' +
      '<option value="blocked">Blocked</option></select>' +
    '<label for="mxSort">Sort</label><select id="mxSort">' +
      '<option value="name">Name</option><option value="yes">Most available</option></select>' +
    '<input id="mxQ" type="search" placeholder="Filter platforms" aria-label="Filter platforms">' +
    '<span class="spacer"></span><span class="count" id="mxCount"></span>';

  function render() {
    var rows = globalMatrixData.slice();
    if (state.q) rows = rows.filter(function(r){ return r.platform.toLowerCase().indexOf(state.q) >= 0; });
    if (state.avail !== 'all') {
      rows = rows.filter(function(r){
        if (state.region !== 'all') return (r[state.region] || 'no') === state.avail;
        // Region = All. Available/Unavailable only mean something as a
        // whole-of-market claim; "in at least one region" matches all 42 rows
        // and makes the control look broken.
        if (state.avail === 'yes' || state.avail === 'no') {
          return REGIONS.every(function(k){ return (r[k] || 'no') === state.avail; });
        }
        return REGIONS.some(function(k){ return r[k] === state.avail; });
      });
    }
    if (state.sort === 'yes') {
      rows.sort(function(a,b){
        var c = function(r){ return REGIONS.filter(function(k){ return r[k]==='yes'; }).length; };
        return c(b) - c(a) || a.platform.localeCompare(b.platform);
      });
    } else {
      rows.sort(function(a,b){ return a.platform.localeCompare(b.platform); });
    }

    // Movements since the previous weekly snapshot.
    //   changeMap -> existing platform whose availability moved (the real signal)
    //   newSet    -> platforms appearing for the first time (context, not a move)
    var changeMap = {};
    var newSet = {};
    var changes = (typeof matrixChangesData !== 'undefined' && matrixChangesData.changes) || [];
    changes.forEach(function (c) {
      if (c.kind === 'changed') changeMap[c.platform + '|' + c.region] = c;
      else newSet[c.platform] = true;
    });

    var head = '<thead><tr><th>Platform</th>' + REGIONS.map(function(r){
      return '<th title="'+REGION_LABEL[r]+'">'+REGION_LABEL[r]+'</th>'; }).join('') + '</tr></thead>';
    var body = '<tbody>' + rows.map(function(r){
      var cells = REGIONS.map(function(k){
        var v = r[k] || 'no';
        var glyph = { yes:'\u2713', no:'\u2717', partial:'~', blocked:'\u2298' }[v] || v;
        var cls = { yes:'yes', no:'no', partial:'partial', blocked:'blocked' }[v] || '';
        var ch = changeMap[r.platform + '|' + k];
        if (ch) {
          cls += ' changed';
          var was = ch.from || 'not listed';
          return '<td class="'+cls+'" title="'+REGION_LABEL[k]+': '+v+' (was '+was+')">'+glyph+'</td>';
        }
        return '<td class="'+cls+'" title="'+REGION_LABEL[k]+': '+v+'">'+glyph+'</td>';
      }).join('');
      var moved = REGIONS.some(function(k){ return changeMap[r.platform + '|' + k]; });
      var isNew = !!newSet[r.platform];
      var rowCls = (moved ? 'matrix-changed ' : '') + (isNew ? 'matrix-new' : '');
      var badge = isNew ? ' <span class="newplat">new</span>' : '';
      return '<tr' + (rowCls.trim() ? ' class="' + rowCls.trim() + '"' : '') +
             '><td><strong>'+r.platform+'</strong>'+badge+'</td>'+cells+'</tr>';
    }).join('') + '</tbody>';

    table.innerHTML = head + body;
    var c = document.getElementById('mxCount');
    if (c) {
      var scope = '';
      if (state.avail !== 'all') {
        var verb = { yes: 'available', no: 'unavailable', partial: 'partial', blocked: 'blocked' }[state.avail];
        scope = state.region === 'all'
          ? ' \u00b7 ' + verb + (state.avail === 'yes' || state.avail === 'no' ? ' in every region' : ' in at least one region')
          : ' \u00b7 ' + verb + ' in ' + REGION_LABEL[state.region];
      }
      var moved = '';
      if (typeof matrixChangesData !== 'undefined') {
        var sc = matrixChangesData.statusChangeCount || 0;
        var np = matrixChangesData.newPlatformCount || 0;
        var bits = [];
        if (sc) bits.push(sc + ' availability move' + (sc === 1 ? '' : 's'));
        if (np) bits.push(np + ' new platform' + (np === 1 ? '' : 's'));
        if (bits.length) {
          moved = ' \u00b7 ' + bits.join(' \u00b7 ') + ' since ' + (matrixChangesData.baselineWeek || 'last snapshot');
        }
      }
      c.textContent = rows.length + ' of ' + globalMatrixData.length + ' platforms' + scope + moved;
    }
  }

  toolbar.addEventListener('input', function(e){
    var id = e.target.id;
    if (id === 'mxQ') state.q = e.target.value.trim().toLowerCase();
    if (id === 'mxRegion') state.region = e.target.value;
    if (id === 'mxAvail') state.avail = e.target.value;
    if (id === 'mxSort') state.sort = e.target.value;
    render();
  });
  toolbar.addEventListener('change', function(e){ e.target.dispatchEvent(new Event('input', {bubbles:true})); });
  render();
}

// === COMMAND PALETTE (Cmd/Ctrl+K) ==========================================
function fuzzyScore(needle, hay) {
  needle = needle.toLowerCase(); hay = hay.toLowerCase();
  var idx = hay.indexOf(needle);
  if (idx === 0) return 1000;
  if (idx > 0) return 500 - idx;
  var i = 0, score = 0;
  for (var c = 0; c < hay.length && i < needle.length; c++) {
    if (hay[c] === needle[i]) { score += 2; i++; }
  }
  return i === needle.length ? score : -1;
}

function initPalette() {
  if (document.getElementById('paletteOverlay')) return;

  // The search index is ~110KB. Don't pay for it on page load; fetch it the
  // first time someone actually opens the palette.
  var indexState = (typeof searchIndexData !== 'undefined' && searchIndexData.length) ? 'ready' : 'idle';
  function ensureIndex(cb) {
    if (indexState === 'ready') return cb();
    if (indexState === 'loading') { document.addEventListener('oe-index-ready', cb, { once: true }); return; }
    indexState = 'loading';
    var s = document.createElement('script');
    s.src = 'data/search-index.js';
    s.onload = function () {
      indexState = (typeof searchIndexData !== 'undefined' && searchIndexData.length) ? 'ready' : 'failed';
      document.dispatchEvent(new Event('oe-index-ready'));
      cb();
    };
    s.onerror = function () { indexState = 'failed'; cb(); };
    document.head.appendChild(s);
  }

  var overlay = document.createElement('div');
  overlay.className = 'palette-overlay';
  overlay.id = 'paletteOverlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Search OpenEvidence Insights');
  overlay.innerHTML =
    '<div class="palette"><input class="palette-input" id="paletteInput" type="text" ' +
    'placeholder="Search pages, papers, benchmarks, partners\u2026" aria-label="Search" ' +
    'autocomplete="off" spellcheck="false">' +
    '<ul class="palette-results" id="paletteResults" role="listbox"></ul>' +
    '<div class="palette-hint"><span><kbd>\u2191</kbd><kbd>\u2193</kbd> navigate</span>' +
    '<span><kbd>\u21B5</kbd> open</span><span><kbd>esc</kbd> close</span></div></div>';
  document.body.appendChild(overlay);

  // Trigger button lives in the sidebar footer, so it appears on every page.
  var foot = document.querySelector('.sidebar-footer');
  if (foot && !foot.querySelector('.palette-trigger')) {
    var btn = document.createElement('button');
    btn.className = 'palette-trigger';
    btn.type = 'button';
    btn.innerHTML = '<span>Search\u2026</span><kbd>Ctrl K</kbd>';
    btn.addEventListener('click', openPalette);
    foot.insertBefore(btn, foot.firstChild);
  }

  var input = document.getElementById('paletteInput');
  var results = document.getElementById('paletteResults');
  var matches = [], cursor = 0;

  function search(q) {
    if (typeof searchIndexData === 'undefined') return [];
    if (!q) return searchIndexData.slice(0, 20);
    var scored = [];
    for (var i = 0; i < searchIndexData.length; i++) {
      var e = searchIndexData[i];
      var s = Math.max(fuzzyScore(q, e.l) , Math.floor(fuzzyScore(q, e.s || '') / 2));
      if (s > 0) scored.push([s, e]);
    }
    scored.sort(function(a, b){ return b[0] - a[0]; });
    return scored.slice(0, 30).map(function(p){ return p[1]; });
  }

  function paint() {
    if (!matches.length) { results.innerHTML = '<li class="palette-empty">No matches</li>'; return; }
    results.innerHTML = matches.map(function(e, i) {
      return '<li class="palette-item" role="option" data-i="' + i + '" aria-selected="' + (i === cursor) + '">' +
        '<span class="palette-kind">' + e.t + '</span>' +
        '<span class="palette-label">' + e.l + '</span>' +
        (e.s ? '<span class="palette-sub">' + e.s + '</span>' : '') + '</li>';
    }).join('');
    var sel = results.querySelector('[aria-selected="true"]');
    if (sel) sel.scrollIntoView({ block: 'nearest' });
  }

  function go(e) {
    if (!e) return;
    if (e.x && /^https?:/.test(e.h)) window.open(e.h, '_blank', 'noopener');
    else window.location.href = e.h;
    closePalette();
  }

  function refresh() {
    if (typeof searchIndexData === 'undefined') { matches = []; cursor = 0; paint(); return; }
    matches = search(input.value.trim().toLowerCase()); cursor = 0; paint();
  }

  input.addEventListener('input', refresh);
  input.addEventListener('keydown', function(ev) {
    if (ev.key === 'ArrowDown') { ev.preventDefault(); cursor = Math.min(cursor + 1, matches.length - 1); paint(); }
    else if (ev.key === 'ArrowUp') { ev.preventDefault(); cursor = Math.max(cursor - 1, 0); paint(); }
    else if (ev.key === 'Enter') { ev.preventDefault(); go(matches[cursor]); }
    else if (ev.key === 'Escape') { closePalette(); }
  });
  results.addEventListener('click', function(ev) {
    var li = ev.target.closest('.palette-item');
    if (li) go(matches[parseInt(li.getAttribute('data-i'), 10)]);
  });
  overlay.addEventListener('click', function(ev) { if (ev.target === overlay) closePalette(); });

  document.addEventListener('keydown', function(ev) {
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k') { ev.preventDefault(); openPalette(); }
    else if (ev.key === 'Escape' && overlay.classList.contains('open')) closePalette();
  });

  window.openPalette = openPalette;
  window.closePalette = closePalette;
  function openPalette() {
    overlay.classList.add('open');
    input.value = '';
    matches = [];
    results.innerHTML = '<li class="palette-empty">Loading index\u2026</li>';
    input.focus();
    ensureIndex(function () { refresh(); });
  }
  function closePalette() { overlay.classList.remove('open'); }
}

document.addEventListener('DOMContentLoaded', function () {
  renderSignals();
  renderScoreboard();
  initMatrix();
  initPalette();
});

// === REGIONAL COVERAGE =====================================================
// A coverage view over the availability matrix. Not a geographic map: a real
// map needs a vendored basemap and country-level data the tracker doesn't hold.
function initRegionCoverage() {
  var host = document.getElementById('regionCoverage');
  if (!host || typeof globalMatrixData === 'undefined' || !globalMatrixData.length) return;
  var REGIONS = ['us', 'eu', 'uk', 'cn', 'in', 'jp', 'sea', 'latam', 'mea'];
  var LABEL = { us:'US', eu:'EU', uk:'UK', cn:'China', in:'India', jp:'Japan', sea:'SE Asia', latam:'LATAM', mea:'MEA' };
  var total = globalMatrixData.length;

  var rows = REGIONS.map(function (k) {
    var c = { yes: 0, partial: 0, no: 0, blocked: 0 };
    globalMatrixData.forEach(function (r) { c[r[k] || 'no']++; });
    return { k: k, c: c, score: c.yes + c.partial * 0.5 };
  });
  rows.sort(function (a, b) { return b.score - a.score; });

  var html = '<h2>Regional <span class="accent">Coverage</span></h2>';
  html += '<p class="section-sub">Share of the ' + total + ' tracked platforms available in each region. ' +
          'A coverage view, not a geographic map.</p>';
  rows.forEach(function (r) {
    html += '<div class="coverage-row"><div class="rname">' + LABEL[r.k] + '</div><div class="coverage-bar">';
    ['yes', 'partial', 'no', 'blocked'].forEach(function (s) {
      var n = r.c[s];
      if (!n) return;
      html += '<span class="seg-' + s + '" style="width:' + (n / total * 100).toFixed(2) +
              '%" title="' + s + ': ' + n + ' of ' + total + '"></span>';
    });
    html += '</div><div class="rnum">' + r.c.yes + '/' + total + '</div></div>';
  });
  html += '<div class="coverage-legend">' +
          '<span><i class="seg-yes"></i>Available</span>' +
          '<span><i class="seg-partial"></i>Partial</span>' +
          '<span><i class="seg-no"></i>Unavailable</span>' +
          '<span><i class="seg-blocked"></i>Blocked</span></div>';
  host.innerHTML = html;
}

// === KEYBOARD DISMISSAL ====================================================
// The backdrop divs carry onclick but are presentational (no button semantics),
// so Escape is the accessible route to the same action.
document.addEventListener('keydown', function (ev) {
  if (ev.key !== 'Escape') return;
  var sb = document.getElementById('sidebar');
  if (sb && sb.classList.contains('open')) {
    if (typeof toggleSidebar === 'function') toggleSidebar();
    return;
  }
  var fm = document.getElementById('featureModal');
  if (fm && getComputedStyle(fm).display !== 'none' && typeof closeFeatureModal === 'function') {
    closeFeatureModal();
  }
});

document.addEventListener('DOMContentLoaded', initRegionCoverage);

/* =====================================================================
   UI REVAMP 2026-12 — SHARED HELPERS
   Additive only. Nothing above this block is modified, so every existing
   renderer and all 7 render guards keep working unchanged.
   ===================================================================== */

// Base URL for lazily injected assets. Relative paths only: the GitHub Pages
// fallback is served from /OpenEvidence/, so a root-relative path 404s there.
var OE_BASE = (function () {
  try {
    var s = document.currentScript;
    if (!s) s = document.querySelector('script[src$="shared.js"]');
    if (s && s.src) return s.src.replace(/shared\.js(\?.*)?$/, '');
  } catch (e) {}
  return '';
})();

// HTML escape. Every data field is passed through this before it reaches
// innerHTML. The render guards capture innerHTML, so the write path stays
// innerHTML rather than switching to textContent.
function oeEsc(s) {
  if (s === null || s === undefined) return '';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Only allow http(s), mailto and site-relative links into an href.
function oeUrlSafe(u) {
  if (!u) return '';
  var s = String(u).trim();
  if (/^(https?:|mailto:)/i.test(s)) return s;
  if (/^(\.\.?\/|[A-Za-z0-9_-]+\.html)/.test(s)) return s;
  return '';
}

// Timezone-free date parser. Returns {key, y, m, d, precision} or null.
// Date.parse is deliberately NOT used: "2026 Dec 14" is accepted by V8 but
// not reliably by Firefox or Safari, and ISO strings parse as UTC while
// "Dec 19, 2026" parses as local time, which shifts days by one.
var OE_MONTHS = { jan:1, feb:2, mar:3, apr:4, may:5, jun:6, jul:7, aug:8, sep:9, oct:10, nov:11, dec:12 };
function oeDaysInMonth(y, m) {
  return new Date(y, m, 0).getDate();
}
function oeParseDate(str) {
  if (str === null || str === undefined) return null;
  var s = String(str).trim();
  if (!s) return null;
  var y, m, d, precision = 'day', mm;

  mm = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (mm) { y = +mm[1]; m = +mm[2]; d = +mm[3]; }

  if (y === undefined) {
    mm = s.match(/^([A-Za-z]{3,9})\.?\s+(\d{1,2}),?\s+(\d{4})$/);
    if (mm) {
      m = OE_MONTHS[mm[1].slice(0, 3).toLowerCase()];
      d = +mm[2]; y = +mm[3];
      if (!m) return null;
    }
  }

  if (y === undefined) {
    mm = s.match(/^(\d{4})\s+([A-Za-z]{3,9})\.?\s+(\d{1,2})$/);
    if (mm) {
      m = OE_MONTHS[mm[2].slice(0, 3).toLowerCase()];
      y = +mm[1]; d = +mm[3];
      if (!m) return null;
    }
  }

  if (y === undefined) {
    mm = s.match(/^(\d{4})\s+([A-Za-z]{3,9})$/);
    if (mm) {
      m = OE_MONTHS[mm[2].slice(0, 3).toLowerCase()];
      y = +mm[1]; d = 0; precision = 'month';
      if (!m) return null;
    }
  }

  // "2026-10" — modelStack.js uses this shape for asOf.
  if (y === undefined) {
    mm = s.match(/^(\d{4})-(\d{1,2})$/);
    if (mm) { y = +mm[1]; m = +mm[2]; d = 0; precision = 'month'; }
  }

  // "Dec, 2026" / "Aug 2026" — month precision, no day. publications.js uses
  // this shape for 8 records, which previously parsed to null and lost their date.
  if (y === undefined) {
    mm = s.match(/^([A-Za-z]{3,9})\.?,?\s+(\d{4})$/);
    if (mm) {
      m = OE_MONTHS[mm[1].slice(0, 3).toLowerCase()];
      y = +mm[2]; d = 0; precision = 'month';
      if (!m) return null;
    }
  }

  if (y === undefined) {
    mm = s.match(/^(\d{4})$/);
    if (mm) { y = +mm[1]; m = 0; d = 0; precision = 'year'; }
  }

  if (y === undefined) return null;
  if (m < 0 || m > 12) return null;
  if (precision === 'day') {
    if (d < 1 || d > oeDaysInMonth(y, m)) return null;
  }
  return { key: y * 10000 + m * 100 + d, y: y, m: m, d: d, precision: precision };
}

var OE_MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
// Format straight from the integer sort key. Rebuilding an ISO string and
// re-parsing it lost month- and year-precision dates (key 20270400 rebuilt as
// "2027-04-00", which fails day validation and rendered an empty label).
function oeFmtKey(key) {
  if (key === null || key === undefined) return '';
  var y = Math.floor(key / 10000);
  var m = Math.floor((key % 10000) / 100);
  var d = key % 100;
  if (!m) return String(y);
  if (!d) return OE_MONTH_NAMES[m - 1] + ' ' + y;
  return OE_MONTH_NAMES[m - 1] + ' ' + d + ', ' + y;
}

function oeFmtDate(p) {
  if (!p) return '';
  if (p.precision === 'year') return String(p.y);
  if (p.precision === 'month') return OE_MONTH_NAMES[p.m - 1] + ' ' + p.y;
  return OE_MONTH_NAMES[p.m - 1] + ' ' + p.d + ', ' + p.y;
}

// Non-mutating recency sort. Never calls arr.sort() on the global itself:
// the chat widget and Cmd+K read the same arrays and must not see a
// reordered source. Undated records are kept and placed last, never dropped.
function oeSortByRecency(arr, getDate) {
  if (!arr || !arr.length) return [];
  var dec = [];
  for (var i = 0; i < arr.length; i++) {
    var rec = arr[i];
    if (!rec) continue;
    dec.push({ rec: rec, p: oeParseDate(getDate ? getDate(rec) : rec.date), i: i });
  }
  dec.sort(function (a, b) {
    var ak = a.p ? a.p.key : -1;
    var bk = b.p ? b.p.key : -1;
    if (ak !== bk) return bk - ak;
    return a.i - b.i;
  });
  return dec;
}

// Resolve a data global by name. window[name] is NOT sufficient: a classic
// script that declares `const PUBLISHERS` puts it in the global lexical
// scope, not on window, so window.PUBLISHERS is undefined.
function oeGlobal(name) {
  try { return (0, eval)('typeof ' + name + ' !== "undefined" ? ' + name + ' : undefined'); }
  catch (e) { return undefined; }
}

// Highest date key across an array, ignoring nulls and future dates.
function oeLatestKey(arr, field) {
  var best = null;
  if (!arr || !arr.length) return null;
  var today = oeTodayKey();
  for (var i = 0; i < arr.length; i++) {
    var rec = arr[i];
    if (!rec) continue;
    var p = oeParseDate(field ? rec[field] : rec.date);
    if (!p) continue;
    if (p.key > today) continue;
    if (best === null || p.key > best) best = p.key;
  }
  return best;
}

function oeTodayKey() {
  var n = new Date();
  return n.getFullYear() * 10000 + (n.getMonth() + 1) * 100 + n.getDate();
}

function oeKeyToDate(key) {
  if (key === null || key === undefined) return null;
  var y = Math.floor(key / 10000);
  var m = Math.floor((key % 10000) / 100);
  var d = key % 100;
  return new Date(y, (m || 1) - 1, d || 1);
}

function oeAgeDays(key) {
  var d = oeKeyToDate(key);
  if (!d) return null;
  var n = new Date();
  var today = new Date(n.getFullYear(), n.getMonth(), n.getDate());
  return Math.round((today - d) / 86400000);
}

function oeAgeLabel(days) {
  if (days === null || days === undefined) return '';
  if (days <= 0) return 'today';
  if (days === 1) return '1 day ago';
  return days + ' days ago';
}

// Region writer. Sets the attributes the render guard asserts on, then writes
// innerHTML. The container node itself is never replaced or re-parented.
function oeRenderRegion(el, items, rowFn, opts) {
  opts = opts || {};
  if (!el) return 0;
  var list = items || [];
  var n = 0;
  var html = '';
  try {
    for (var i = 0; i < list.length; i++) {
      var out = rowFn(list[i], i);
      if (out) { html += out; n++; }
    }
  } catch (e) {
    el.setAttribute('data-state', 'error');
    el.setAttribute('data-count', '0');
    el.innerHTML = '<div class="oe-empty">This section could not be rendered.</div>';
    return 0;
  }
  el.setAttribute('data-region', opts.region || '');
  el.setAttribute('data-source', opts.source || '');
  el.setAttribute('data-count', String(n));
  if (!n) {
    el.setAttribute('data-state', opts.missing ? 'error' : 'empty');
    el.innerHTML = '<div class="oe-empty">' + (opts.empty || 'Nothing recorded yet.') + '</div>';
    return 0;
  }
  el.setAttribute('data-state', 'ok');
  el.innerHTML = html;
  return n;
}

// Wrap a DOM mutation in a view transition when the browser supports one.
function oeSwap(fn) {
  try {
    if (document.startViewTransition) {
      return document.startViewTransition(fn);
    }
  } catch (e) {}
  return fn();
}

// Speculation Rules can prerender this page. Anything with side effects must
// wait for activation, or it fires invisibly in a background document.
function oeWhenActivated(fn) {
  try {
    if (document.prerendering) {
      document.addEventListener('prerenderingchange', fn, { once: true });
      return;
    }
  } catch (e) {}
  fn();
}

// Deduped lazy script load, resolved against OE_BASE so it works under a
// subpath. Never re-injects a file the page already loaded.
var OE_LOADED = {};
function oeLoadScript(src) {
  if (OE_LOADED[src]) return OE_LOADED[src];
  OE_LOADED[src] = new Promise(function (resolve) {
    try {
      if (document.querySelector('script[src="' + src + '"]')) { resolve(false); return; }
      var s = document.createElement('script');
      s.src = OE_BASE + src;
      s.async = true;
      s.onload = function () { resolve(true); };
      s.onerror = function () { resolve(false); };
      document.head.appendChild(s);
    } catch (e) { resolve(false); }
  });
  return OE_LOADED[src];
}

function oeIdle(fn) {
  try {
    if (window.requestIdleCallback) { window.requestIdleCallback(fn, { timeout: 2000 }); return; }
  } catch (e) {}
  setTimeout(fn, 300);
}

// In-page search highlight without string concatenation.
function oeMark(text, needle) {
  var out = document.createDocumentFragment();
  var s = String(text || '');
  if (!needle) { out.appendChild(document.createTextNode(s)); return out; }
  var lower = s.toLowerCase(), n = String(needle).toLowerCase();
  var i = 0, at;
  while ((at = lower.indexOf(n, i)) !== -1) {
    if (at > i) out.appendChild(document.createTextNode(s.slice(i, at)));
    var m = document.createElement('mark');
    m.textContent = s.slice(at, at + n.length);
    out.appendChild(m);
    i = at + n.length;
  }
  if (i < s.length) out.appendChild(document.createTextNode(s.slice(i)));
  return out;
}
