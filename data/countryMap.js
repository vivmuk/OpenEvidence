// === COUNTRY MAP DATA (global.html) =====================================
// Hand-curated from dated, sourced research. NOT a market-share ranking:
// public sources do not support one, and this file must never be read as one.
//
// Every entry carries `src` (url), `date` and `q` (verbatim quote) so a reader
// can check it. `conf` is:
//   documented - primary or peer-reviewed source
//   reported   - secondary/news source
//   inferred   - our reading of a source, flagged as such
//
// oe: OpenEvidence availability in that country.
//   live | blocked | unavailable | programme | none (no public evidence found)

var countryMapData = [
  { iso:"840", name:"United States", oe:"live",
    note:"OpenEvidence's home market and the only one where it is fully available.",
    claims:[
      {label:"OpenEvidence scale", q:"OpenEvidence is used by over 700K healthcare professionals in the US and 350K providers globally",
       src:"https://www.openevidence.com/announcements/45-rwandan-clinicians-are-helping-shape-medical-ai-for-low-resource-settings",
       date:"2026-01-20", conf:"documented"},
      {label:"Elsevier Ask AI", q:"Elsevier competes with ClinicalKey and moved quickly on AI, taking Ask AI to more than 1,500 US hospital sites and launching ClinicalKey Nursing AI in September 2026.",
       src:"https://dataintelo.com/report/global-clinical-decision-support-market", date:"", conf:"reported",
       weak:"Market-research vendor, no publication date. Treat the site count as indicative."}
    ]},

  { iso:"826", name:"United Kingdom", oe:"blocked",
    note:"OpenEvidence became unavailable on 27 April 2026. The Terms of Use prohibit access from the UK.",
    claims:[
      {label:"Withdrawal", q:"On the 27th April 2026, OpenEvidence, a platform reporting some 18 million clinical consultations a month, suddenly became unavailable across the European Union and the United Kingdom",
       src:"https://www.thelancet.com/journals/lanepe/article/PIIS2666-7762%2826%2900130-4/fulltext",
       date:"2026-05-23", conf:"documented"},
      {label:"Heidi Health", q:"Awarded to Heidi Health as the sole supplier through a competitive tender managed by The Dudley Group NHS Foundation Trust and Sandwell and West Birmingham Hospitals",
       src:"https://www.healthcare.digital/single-post/nelson-advisors-healthcare-digital", date:"2026-09-23", conf:"reported"},
      {label:"Tandem Health / Accurx Scribe", q:"Hertfordshire Community NHS Trust England + details UK Ambient documentation Accurx Scribe (powered by Tandem Health) Rolling out Digital Health 1 Apr 2026 Three-year contract",
       src:"https://eurohealthcamp.com/tracker/", date:"2026-04-01", conf:"reported",
       weak:"Aggregator tracker, not a primary NHS source."}
    ]},

  { iso:"276", name:"Germany", oe:"blocked",
    note:"EU member state; covered by the 27 April 2026 withdrawal.",
    claims:[
      {label:"Doctolib reach", q:"Doctolib reaches more than 400,000 health professionals in France and Germany, yet it publishes no usage figures for the consultation assistant it launched in 2024.",
       src:"https://cyberfuturists.com/research/ambient-scribes/full.md", date:"", conf:"reported",
       weak:"No publication date. The source itself notes the absence of usage figures."}
    ]},

  { iso:"250", name:"France", oe:"blocked",
    note:"EU member state; covered by the 27 April 2026 withdrawal.",
    claims:[
      {label:"Doctolib reach", q:"Doctolib reaches more than 400,000 health professionals in France and Germany, yet it publishes no usage figures for the consultation assistant it launched in 2024.",
       src:"https://cyberfuturists.com/research/ambient-scribes/full.md", date:"", conf:"reported",
       weak:"No publication date. The source itself notes the absence of usage figures."}
    ]},

  { iso:"356", name:"India", oe:"unavailable",
    note:"OpenEvidence is not served in India and has no Indian App Store listing.",
    claims:[
      {label:"Not available", q:"Opened from India, openevidence.com shows a single line saying the service \"is not available in your location at this time\", and Apple's Indian App Store has no OpenEvidence app",
       src:"https://evidencemd.ai/blogs/openevidence-in-india", date:"2026-11-16", conf:"reported",
       weak:"Secondary tracker, not an OpenEvidence statement. India was also absent from the named LMIC rollout examples."}
    ]},

  { iso:"076", name:"Brazil", oe:"none",
    note:"No public evidence of OpenEvidence availability found.",
    claims:[
      {label:"UpToDate Expert AI", q:"Unimontes teaching hospital gives clinicians UpToDate's Expert AI",
       src:"https://www.straitsai.institute/state-of-applied-ai/latin-america", date:"2026-11-12", conf:"reported",
       weak:"Aggregator. Hospital is Hospital Universitario Clemente de Faria."}
    ]},

  { iso:"682", name:"Saudi Arabia", oe:"none",
    note:"No public evidence of OpenEvidence availability found.",
    claims:[
      {label:"UpToDate via Saudi Digital Library", q:"Saudi Arabia's medical education sector has marked a significant milestone in clinical knowledge access, with the Saudi Digital Library (SDL) and Wolters Kluwer Health partnership",
       src:"https://middleeasthealth.com/saudi-digital-library-and-wolters-kluwer", date:"2024-11-18", conf:"reported",
       weak:"2024 source; current scope not re-verified."}
    ]},

  { iso:"646", name:"Rwanda", oe:"programme",
    note:"Part of the low- and middle-income country programme.",
    claims:[
      {label:"Rwanda Biomedical Center", q:"OpenEvidence partners with Rwanda Biomedical Center and Resolve to Save Lives to adapt clinical decision support AI tool for use in low- and middle-income countries",
       src:"https://www.openevidence.com/announcements/45-rwandan-clinicians-are-helping-shape-medical-ai-for-low-resource-settings",
       date:"2026-01-20", conf:"documented"}
    ]},

  { iso:"072", name:"Botswana", oe:"programme",
    note:"Part of the low- and middle-income country programme via the Botswana-UPenn Partnership.",
    claims:[
      {label:"Botswana-UPenn Partnership", q:"The company also is partnering Penn Medicine to extend its AI-powered clinical decision support to low- and middle-income countries through the Botswana-UPenn Partnership.",
       src:"https://www.fiercehealthcare.com/ai-and-machine-learning/openevidence-partners-anthropic-and-penn-medicine-expand-medical-ai",
       date:"2026-09-28", conf:"documented"}
    ]},

  { iso:"800", name:"Uganda", oe:"programme",
    note:"Named as an example country in the LMIC rollout.",
    claims:[
      {label:"LMIC rollout example", q:"Reports of the rollout to about 100 low- and middle-income countries gave Uganda, Angola, Sudan, Haiti and Mongolia as examples",
       src:"https://evidencemd.ai/blogs/openevidence-in-india", date:"2026-11-16", conf:"reported",
       weak:"Secondary source describing reports, not an OpenEvidence country list."}
    ]}
];

// Countries where we searched and found no public adoption evidence.
// Rendered as "no public data" rather than left blank, so the map never
// implies a country has nothing when it simply has nothing published.
var countryMapNoData = [
  { iso:"528", name:"Netherlands" }, { iso:"752", name:"Sweden" }, { iso:"208", name:"Denmark" },
  { iso:"724", name:"Spain" },      { iso:"380", name:"Italy" },  { iso:"616", name:"Poland" },
  { iso:"372", name:"Ireland" },    { iso:"756", name:"Switzerland" },
  { iso:"124", name:"Canada" },     { iso:"036", name:"Australia" }, { iso:"554", name:"New Zealand" },
  { iso:"156", name:"China" },      { iso:"392", name:"Japan" },  { iso:"410", name:"South Korea" },
  { iso:"702", name:"Singapore" },  { iso:"360", name:"Indonesia" }, { iso:"764", name:"Thailand" },
  { iso:"704", name:"Vietnam" },    { iso:"484", name:"Mexico" }, { iso:"032", name:"Argentina" },
  { iso:"170", name:"Colombia" },   { iso:"152", name:"Chile" },  { iso:"784", name:"United Arab Emirates" },
  { iso:"376", name:"Israel" },     { iso:"792", name:"Turkey" }, { iso:"818", name:"Egypt" },
  { iso:"566", name:"Nigeria" },    { iso:"404", name:"Kenya" },  { iso:"710", name:"South Africa" }
];
