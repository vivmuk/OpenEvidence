// Independent evaluation and research relevant to Abridge and ambient clinical AI.
var abridgeResearchData = [
  {
    title:"NEJM Catalyst: Jefferson Health Abridge Deployment — Chart Closure and After-Hours Documentation",
    type:"Peer-reviewed quasi-experimental study",
    date:"Dec 9, 2026",
    finding:"A study published in NEJM Catalyst spans 5,234 provisioned clinicians and more than 283,000 ambulatory encounters at Jefferson Health. Clinicians who used Abridge regularly closed charts 25-39% faster than non-users. After-hours documentation fell 9-17%. Clinicians with the heaviest documentation load gained the most.",
    caveat:"Quasi-experimental design at a single health system. Usage was self-selected rather than randomized.",
    url:"https://www.linkedin.com/posts/abridgehq_jefferson-health-nejm-catalyst-activity-7536446565645987840-SZ--"
  },
  {
    title:"JAMIA: Rapid Comparative Evaluation of Abridge and Nabla at OHSU",
    type:"Peer-reviewed comparative study",
    date:"Nov 24, 2026",
    finding:"In a 90-day cluster randomized crossover comparison at Oregon Health & Science University, 100 providers used both Abridge and Nabla across 16,479 encounters. Both achieved 76% note element accuracy in simulated encounters. Abridge had higher usability scores (78.5 vs 73), lower speech recognition error rates, and was preferred 3-to-1 by clinicians. 95% of patients were neutral or positive. Scribes were used in 35.7% of visits; total EHR time decreased ~5 minutes/day.",
    caveat:"Simulated encounters for accuracy, not real clinical notes. One author affiliated with Talkiatry. No psychiatric encounters tested.",
    url:"https://doi.org/10.1093/jamia/ocag192"
  },
  {
    title:"JAMIA: Longitudinal Effects of Ambient AI Scribe Use at WashU/BJC (150-Day Study)",
    type:"Peer-reviewed quasi-experimental study",
    date:"2026",
    finding:"A 150-day quasi-experimental study followed 220 primary care clinicians from 36 clinics at WashU Medicine/BJC Health across 314,845 encounters. Note writing time fell 7% on first access and 16% by day 150. Pajama time was 19% lower by day 150, time outside scheduled hours 13% lower, and work RVUs 2% higher. Same-day note closure rose 5% initially but returned to baseline. Gains grew over months rather than appearing on day one.",
    caveat:"One author is an unpaid advisor on Abridge's research steering committee. Primary care only; no inpatient or specialty settings.",
    url:"https://pubmed.ncbi.nlm.nih.gov/42893542/"
  },
  {
    title:"KLAS Ambient AI 2026: A High-Performing Market Shifts",
    type:"Market evaluation",
    date:"2026",
    finding:"Abridge, Ambience, and Suki lead on innovation as broader capabilities become table stakes. KLAS reports that Abridge leads in buying decisions as EHR-native competitors enter the category.",
    caveat:"KLAS scores reflect customer feedback and are not a clinical-outcome trial.",
    url:"https://klasresearch.com/report/ambient-ai-2026-a-high-performing-market-shifts-as-ehr-native-tools-adjust-long-term-strategies/3982"
  },
  {
    title:"KLAS First Look: Abridge Ambient AI for Nursing",
    type:"Early performance evaluation",
    date:"Apr 2026",
    finding:"Overall early performance score of 94.3/100. Reviewers cite reduced nursing workflow burden and more complete flowsheet documentation from conversational care capture.",
    caveat:"First Look reports are early, small-sample evaluations, not peer-reviewed trials.",
    url:"https://klasresearch.com/report/abridge-ambient-ai-for-nursing-2026-reducing-nursing-workflow-burden-through-ambient-ai-documentation/3998"
  },
  {
    title:"JAMA: Ambient Scribes and EHR Time Across Five Academic Medical Centers",
    type:"Peer-reviewed observational study",
    date:"2026",
    finding:"AI-powered ambient scribes modestly reduced total EHR time by 13.4 minutes and documentation time by 16.0 minutes per encounter across five academic medical centers.",
    caveat:"Multi-vendor study (Ambience, Nuance DAX, others); not Abridge-specific. Effect size is modest relative to total documentation burden.",
    url:"https://www.aha.org/aha-center-health-innovation-market-scan/2026-04-14-6-health-systems-enhancing-care-delivery-ambient-ai-scribes"
  },
  {
    title:"JAMA Network Open: Ambient AI Scribes and Physician Burnout",
    type:"Peer-reviewed quality improvement study",
    date:"2026",
    finding:"Among 263 physicians across six U.S. health systems, ambient AI scribe use was associated with a dramatic reduction in burnout after one month. Benefits clustered around cognitive burden and after-hours documentation.",
    caveat:"Quality-improvement design without randomization; self-reported burnout outcomes.",
    url:"https://medicine.yale.edu/news-article/ai-scribes-reduce-physician-burnout-return-focus-to-the-patient/"
  },
  {
    title:"NEJM AI: Pragmatic Randomized Trial of Ambient AI and Clinician Well-Being",
    type:"Randomized controlled trial",
    date:"2026",
    finding:"A pragmatic RCT at a large academic health system tested ambient AI documentation against usual care for health-practitioner well-being. The Abridge team provided technical support and manuscript review.",
    caveat:"Single-system trial; well-being endpoints rather than note accuracy or patient outcomes.",
    url:"https://ai.nejm.org/doi/abs/10.1056/AIoa2500945"
  },
  {
    title:"JAMIA: Clinician Interviews on an Ambient AI Documentation Platform",
    type:"Peer-reviewed qualitative study",
    date:"2025-2026",
    finding:"Clinicians reported decreased cognitive burden and singled out Abridge's handling of non-English visits and the History of Present Illness / Patient Instructions sections as differentiated strengths.",
    caveat:"Qualitative interview sample; vendor-specific experience may not generalize.",
    url:"https://www.ovid.com/journals/jamia/fulltext/10.1093/jamia/ocag021~interviews-with-clinicians-about-an-ambient-artificial"
  },
  {
    title:"Comparative Study of Three Ambient Listening Systems",
    type:"Peer-reviewed comparative study",
    date:"Oct 2026",
    finding:"A three-system comparison of ambient listening tools examined documentation quality, edit burden, and clinician experience. Added to the OpenEvidence research index during the Oct 17 weekly sweep.",
    caveat:"Small comparative sample; product versions change quickly.",
    url:"https://pubmed.ncbi.nlm.nih.gov/42887000/"
  },
  {
    title:"Abridge: Evaluating AI-Generated Documentation and Hallucinations",
    type:"Vendor methodology whitepaper",
    date:"2026",
    finding:"Describes Abridge's evaluation process for generated documentation, quantitative performance measures for key systems, and clinician-in-the-loop studies focused on hallucination detection and linked evidence.",
    caveat:"Vendor-authored. Methodology is disclosed but results are not independently replicated.",
    url:"https://www.abridge.com/"
  },
  {
    title:"Business Insider: Inside the Abridge-Epic Relationship",
    type:"Investigative reporting",
    date:"Sep 2025",
    finding:"Epic, once an Abridge partner and shareholder, is now building native AI charting that competes directly with third-party scribes. Abridge told hospital customers its integrations would remain intact.",
    caveat:"Reporting based on unnamed insiders; strategic risk, not a product evaluation.",
    url:"https://www.businessinsider.com/inside-messiest-relationship-in-healthcare-ai-abridge-epic-2025-9"
  },
  {
    title:"Mayo Clinic AI Nurse Scribe Built With Abridge: Design Shown, Results Missing",
    type:"Independent analysis",
    date:"Dec 19, 2026",
    finding:"Mayo Clinic reports an AI scribe for nurses across seven units, co-designed with Abridge around nurses' own workflows. The design grew out of nursing work rather than a top-down IT project, which is credible. However, no before-and-after outcome data has been published yet.",
    caveat:"Independent analysis by Agora Intelligence, not a peer-reviewed study. Results are preliminary; the deployment is a case in progress, not a confirmed success.",
    url:"https://agora-intelligence.com/en/blog/mayo-clinic-abridge-nurse-ai-scribe-seven-units/"
  },
  {
    title:"JMIR Medical Informatics: Ambient AI Scribe Implementation and Patient Experience Across Three Health Systems",
    type:"Peer-reviewed descriptive study",
    date:"Dec 2026",
    finding:"A multisite descriptive study at Endeavor Health, UChicago Medicine, and Sutter Health examined 256 providers across 3 months before and after Abridge go-live. Patient 'likelihood to recommend' scores changed +0.34 percentage points (95% interval -0.87 to +1.64), and an exploratory composite moved +0.47 points (95% interval -0.09 to +1.05). Both intervals cross zero, showing no statistically significant change in patient-reported experience.",
    caveat:"Descriptive, not causal. Only six aggregated site-period observations. All three sites used the same vendor (Abridge). Does not measure clinician outcomes.",
    url:"https://medinform.jmir.org/2026/1/e105281"
  }
];
