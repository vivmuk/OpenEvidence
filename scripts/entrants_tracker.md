# Entrant Watch — Runbook

Purpose: catch companies and products that **enter** the clinical AI market, and keep the
competitor surfaces on the site honest about who is being tracked.

Repo: `/home/vivgates/projects/OpenEvidence`
Page: `competitors.html`
Data: `data/competitors.js` (curated cards + news), `data/competitors.csv` (the long watch
list), `data/globalTimeline.js`, `data/globalMatrix.js`, `data/modelStack.js`
Watchlist: `data/watchlist.json`

**Why this job exists.** The old sweep asked 25 generic questions like
`'new clinical AI tool launch 2026 physicians'` and
`'clinical decision support AI new startup 2026'`. None of them contain a company
name, so they only ever surfaced **startups**. An incumbent shipping a new product was
invisible to them: Elsevier's ClinicalKey AI patient-context upgrade (Nov 2026) reached
the site only because a third-party roundup blog happened to mention it, and the site
advertised "52 competitors tracked" while rendering 13 cards, because the tracker
appended new competitors to `data/competitors.csv`, which no page rendered. Both are
fixed. This job keeps them fixed.

**Two hard-won rules for this job, read them before you start:**

1. **Use `exec` (or `edit`), never `apply_patch`,** for files in this repo. `apply_patch`
   is sandboxed to the agent's own workspace and always fails here with
   `Path escapes sandbox root`. Retrying it burns the job's entire time budget.
2. **You have 600 seconds for the whole run.** Search once, in one call. Then edit,
   regenerate, validate, commit and push without re-reading files you already have.

## Guardrails

- Every entry needs a real date, a URL and a source name. No speculation, no invented metrics.
- A vendor claim is labelled a vendor claim. A forum post is not a source.
- **Never run benchmarks** on the OpenEvidence site jobs.
- **Never use `--no-verify`.** The pre-commit gate is the only thing standing between a
  malformed data file and an empty section on a live page.
- If nothing new: no commit, and report exactly `No new market entrants or entrant-adjacent developments this sweep.`

## 1. Rotate the named-vendor watchlist

Read `data/watchlist.json`. It holds every vendor worth watching, grouped by tier, with
the queries to run for each.

Rotate: take **about 8 vendors per run**, and rotate through the list so the whole
watchlist is covered inside a month. Start from a different vendor each run (the last
vendor swept is recorded in the commit message; pick up after it). Always include
`newEntrantPatterns` — those are the category-level phrasings that catch a company with
no name yet.

A vendor that is **already tracked still has to be swept.** A new product from a known
company is a market development and lands on a different surface from a new company.

## 2. Search

Both helpers read the Venice key from `~/.hermes/config.yaml` **in-process**, so the
credential never appears on a command line, in `ps`, or in shell history.

```bash
python3 /home/vivgates/.openclaw/workspace-kriya/scripts/venice_search.py \
  --provider exa \
  --limit 8 \
  --max-chars 700 \
  --query "<QUERY>" \
  --query "<QUERY>"
```

It prints a JSON array of `{title, url, date, snippet}` to stdout and dedupes by URL, so
run every query in one call with repeated `--query` flags. `snippet` is the page text
truncated to `--max-chars`, which keeps the context budget flat. Use `date` as the
publication date; when it is empty, take the date from the snippet or the source page.

To read a page in full:

```bash
python3 /home/vivgates/.openclaw/workspace-kriya/scripts/venice_scrape.py "<URL>"
```

## 3. Classify every hit

| Classification | What it means | Where it goes |
|---|---|---|
| **NEW ENTRANT** | A company that was not previously tracked enters the market | `data/competitors.js` profile card with `entrant:true`, `badge:"NEW ENTRANT"`, `firstSeen:"<date>"`; a `data/globalTimeline.js` entry; a `data/globalMatrix.js` row; a `data/competitors.csv` row |
| **INCUMBENT UPDATE** | A tracked company ships something new | a `data/globalTimeline.js` entry; a `data/competitors.js` news entry; a `data/modelStack.js` entry **if the underlying model changed**; a `data/competitors.csv` row when the row is new |
| **NOISE** | Not clinical AI, or not decision support | nothing |

**A new product from a big incumbent is not "just an update".** If the company already
has a card, the timeline entry and a competitors.js news entry are both required, and
the competitor card's `desc` should be refreshed to reflect the new capability.

## 4. Write it

### 4a. A new competitor profile card — `data/competitors.js`

The file holds two shapes. A **profile card** looks like this:

```js
  {name:"Company Name",type:"Private - City - launched 2026-12-04",badge:"NEW ENTRANT",
   entrant:true,firstSeen:"2026-12-04",
   stats:[{l:"Launched",v:"Dec 4, 2026"},{l:"Base",v:"City"},{l:"Model",v:"Not disclosed"}],
   desc:"What it does, who built it, why it matters, with dates.",
   url:"https://source.url"},
```

`entrant:true` sorts the card to the top of the grid and shows its first-seen date.
A **news entry** looks like this:

```js
  {date:"2026-12-04",company:"Company",type:"Product Launch",desc:"What happened.",
   url:"https://source.url",new:true},
```

`new:true` ages out on the 14-day rule, so it only applies to genuinely recent items.

**Also add a row to `data/competitors.csv`** with the header
`Company,Founded,HQ,Type,Focus,Key_Product,Launch_Date,Revenue,Valuation,Physicians,Health_Systems,Funding_Total,Key_Investors,Comparison_to_OpenEvidence,Source_URL`.
That CSV is now rendered on the competitors page under "Broader Tracked Landscape", so a
row added there is a competitor a visitor can actually read. A card without a CSV row, or
a CSV row without a card, is the exact failure this job exists to prevent.

### 4b. A timeline entry — `data/globalTimeline.js`

```js
{date:"2026-12-04",region:"US",cat:"Product",title:"Short headline",desc:"What happened and why it matters.",src:"Source Name",url:"https://source.url",new:true},
```

`region` is one of `US`, `EU`, `UK`, `CN`, `IN`, `JP`, `SEA`, `LATAM`, `MEA`, `Global`.
`cat` is one of `Product`, `Funding`, `Partnership`, `Acquisition`, `Regulation`,
`Competitor`, `Research`.

### 4c. A matrix row — `data/globalMatrix.js`

```js
{platform:"Company Name",us:"yes",eu:"no",uk:"no",cn:"no",in:"no",jp:"no",sea:"no",latam:"no",mea:"no"},
```

Use `yes` / `no` / `partial`. If availability is genuinely unknown, say `no` only when
you have a source for it; otherwise pick the conservative value and note it in the
timeline entry.

### 4d. A model-stack entry — `data/modelStack.js` (only when the model changed)

```js
 {
  "tool": "Company Name",
  "vendor": "Vendor",
  "category": "Clinical decision support / medical search",
  "model": "What it is, and who says so",
  "modelFamily": "...",
  "confidence": "disclosed | reported | inferred | undisclosed",
  "asOf": "2026-12-04",
  "userSelectable": false,
  "notes": "Every claim dated and sourced.",
  "conflict": "Where sources disagree, show it.",
  "stack": [ {"l": "Models", "v": "..."} ],
  "citations": [ {"title": "...","url":"...","date":"2026-12-04","kind":"vendor | press | third-party","quote":"Verbatim."} ],
  "alternatives": []
 }
```

`confidence` describes the **model claim**, not the tool. A vendor statement outranks
press, which outranks inference; where sources conflict, the most recent dated statement
wins and the conflict is shown rather than hidden. If the vendor genuinely does not
disclose the model, `undisclosed` is the correct answer — that is a finding, not a gap.

## 5. Regenerate, validate, deploy

```bash
cd /home/vivgates/projects/OpenEvidence
node scripts/build_frontend_data.js          # rebuilds the derived front-end layer
node scripts/check_pages_render.js           # every page must render from real data
git add -A
git commit -m "Entrant watch <date>: <what was added> — <vendors swept>"
git push origin main
```

The pre-commit gate runs the comma healer, the syntax check, the derived rebuild, the
validator and the render check. **Do not bypass it.** If the commit is blocked, fix the
data and commit again.

## 6. Report

Summarise:

- New entrants found (name, what it does, why it matters) — and say plainly if there
  were none.
- Incumbent updates found.
- Which vendors were swept this run and which are next.
- The total number of competitors now tracked.
