// Model stack - which underlying model powers each clinical AI tool.
//
// Every claim here is tied to a dated, clickable source. A vendor statement
// outranks press, which outranks inference; where sources conflict the most
// recent dated statement wins and the conflict is shown rather than hidden.
// Where a vendor genuinely does not disclose the model, the entry says so - // that is a finding, not a gap.
//
// `confidence` describes the model claim, not the tool:
//   disclosed - the vendor states the model
//   reported - a credible third party states it
//   inferred - deduced, with the reasoning shown
//   undisclosed - no public statement
//
// Updated as of 2026-11-07. Regenerate the JSON mirror from this file.
var modelStackData = [
 {
  "tool": "OpenEvidence",
  "vendor": "OpenEvidence",
  "category": "Clinical decision support / medical search",
  "model": "OpenEvidence Model Family - Osler (fast, default, ~5s), Sackett (deeper search, ~30s), Snow (successor to Deep Consult, ~5 min), Darwin (frontier reasoning model, research preview, application-only)",
  "modelFamily": "OpenEvidence Model Family (Osler / Sackett / Snow / Darwin) - proprietary, base architecture never disclosed",
  "confidence": "disclosed",
  "asOf": "2026-11-03",
  "userSelectable": true,
  "notes": "OpenEvidence released a named model family on 2026-09-03: Osler (fast, default, ~5s), Sackett (deeper search, ~30s), Snow (successor to Deep Consult, ~5 min), plus Darwin (frontier reasoning model, research preview and API by application only). All three production models are user-selectable via a model selector in the interface and free for verified clinicians. The stack is custom domain-specialized LLMs trained on licensed peer-reviewed literature (NEJM, JAMA specialty journals, NCCN, Springer Nature) and deliberately not on the open internet, trained and served on Baseten (Baseten Training + Baseten Embeddings Inference; end-to-end latency 700ms to 160ms; 'billions of custom, fine-tuned LLM calls per week'), with a corpus-anchored retrieval layer that selects the most relevant papers and grades evidence strength (EvidenceGrade, GRADE-inspired). Frontend is Next.js on Vercel; backend is Python/ML. No base model, parameter count, or architecture is disclosed for any of the four models; CEO Daniel Nadler describes an 'ensemble architecture' of roughly half a dozen smaller specialized models (retrieval, ranking, synthesis) rather than one large model. Separately, Reuters reported on 2026-09-22 that Anthropic's technology provides back-end support for the free, locally adapted OpenEvidence rollout across ~100 low- and middle-income countries - the only public sign that any part of OpenEvidence runs on Claude.",
  "conflict": "Baseten's training case study says OpenEvidence trains 'custom open-source models' but never names a base model, so 'fine-tuned open-weight base model' is inference, not disclosure. The 2026-09-03 model-family announcement is product naming, not a technical spec - it does not say whether Osler/Sackett/Snow/Darwin are single models or ensembles, nor whether Darwin uses Claude. The Anthropic partnership is a back-end technology relationship for the global/LMIC edition only; there is no evidence the US product's answers are Claude-generated. The pre-September-2026 default model was never named. A third-party systems-design essay speculates on H100 fleet sizing, LoRA/PEFT adapters and cross-encoder rerankers - plausible but unverified by the vendor, so not treated as fact.",
  "stack": [
   {
    "l": "Models",
    "v": "Osler (default), Sackett, Snow - user-selectable"
   },
   {
    "l": "Research preview",
    "v": "Darwin (application only)"
   },
   {
    "l": "Training data",
    "v": "Licensed journals, NCCN, Cochrane - not the open internet"
   },
   {
    "l": "Inference",
    "v": "Baseten (training + embedding inference)"
   },
   {
    "l": "Retrieval",
    "v": "Corpus-anchored; EvidenceGrade strength scoring"
   },
   {
    "l": "Architecture",
    "v": "Ensemble of ~6 specialised models (retrieval, ranking, synthesis)"
   }
  ],
  "citations": [
   {
    "title": "Introducing the OpenEvidence Model Family",
    "url": "https://www.openevidence.com/blog/model-family",
    "date": "2026-09-03",
    "kind": "vendor",
    "quote": "Osler, the fastest of the three and the successor to the model that currently powers OpenEvidence answers, will be the default model going forward."
   },
   {
    "title": "OpenEvidence Model Family - model selector",
    "url": "https://www.openevidence.com/blog/model-family",
    "date": "2026-09-03",
    "kind": "vendor",
    "quote": "Starting today, models can be toggled via the model selector in the OpenEvidence interface."
   },
   {
    "title": "OpenEvidence Model Family - Darwin",
    "url": "https://www.openevidence.com/blog/model-family",
    "date": "2026-09-03",
    "kind": "vendor",
    "quote": "Darwin is our most intelligent model ever, and the most advanced medical AI model in the world at time of release. It is released as a research preview, and access is by application only"
   },
   {
    "title": "OpenEvidence Model Family - benchmark baselines",
    "url": "https://www.openevidence.com/blog/model-family",
    "date": "2026-09-03",
    "kind": "vendor",
    "quote": "Baselines were run as `claude-fable-5` with adaptive thinking, `gpt-5.6-sol` at default reasoning effort, and `gemini-3.7-flash` at default reasoning effort."
   },
   {
    "title": "Models | OpenEvidence User Guide",
    "url": "https://www.openevidence.com/user-guide/models",
    "date": "undated (accessed 2026-11-07)",
    "kind": "vendor",
    "quote": "OpenEvidence offers a family of medical AI models, named for founders of modern medicine: Osler, Sackett, and Snow."
   },
   {
    "title": "Deep Consult | OpenEvidence User Guide",
    "url": "https://www.openevidence.com/user-guide/deep-consult",
    "date": "undated (accessed 2026-11-07)",
    "kind": "vendor",
    "quote": "It has been replaced by OpenEvidence Snow, which you choose from the model selector rather than open as a separate tool."
   },
   {
    "title": "Introducing EvidenceGrade - Grading the Strength of Medical Evidence in Real Time",
    "url": "https://www.openevidence.com/blog/introducing-evidencegrade-grading-the-strength-of-medical-evidence-in-real-time",
    "date": "2026-07-09",
    "kind": "vendor",
    "quote": "The retrieval system powering OpenEvidence is optimized for exactly this: surfacing the most relevant, informative, and complementary papers and combining them into a set that answers the question completely."
   },
   {
    "title": "How OpenEvidence trains accurate, domain-specific models with Baseten Training",
    "url": "https://www.baseten.co/resources/customers/openevidence-baseten-training",
    "date": "undated (accessed 2026-11-07)",
    "kind": "vendor",
    "quote": "Models are trained exclusively on peer-reviewed medical literature rather than the open internet or social media to ensure accuracy"
   },
   {
    "title": "OpenEvidence delivers instant, accurate medical information with the Baseten Inference Stack",
    "url": "https://www.baseten.co/resources/customers/openevidence-delivers-instant-medical-information-with-baseten/",
    "date": "undated (accessed 2026-11-07)",
    "kind": "vendor",
    "quote": "Baseten supports billions of custom, fine-tuned LLM calls per week from OpenEvidence, serving high-stakes medical information to healthcare providers"
   },
   {
    "title": "How OpenEvidence scales medical search for 650K doctors | Vercel",
    "url": "https://vercel.com/blog/how-openevidence-scales-medical-search-for-doctors",
    "date": "2026-11-03",
    "kind": "vendor",
    "quote": "OpenEvidence helps healthcare professionals find medical evidence at the point of care, with answers sourced, cited, and grounded in peer-reviewed literature."
   },
   {
    "title": "Reference quality of OpenEvidence across five medical specialties (npj Health Systems)",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13538487/",
    "date": "2026-09-02",
    "kind": "academic",
    "quote": "It draws on licensed content from the JAMA Network, Cochrane, NCCN, and other specialty sources."
   },
   {
    "title": "Daniel Nadler on OpenEvidence: Doctors' Favorite AI App | Sequoia Capital",
    "url": "https://sequoiacap.com/podcast/training-data-daniel-nadler",
    "date": "2025-03",
    "kind": "press",
    "quote": "it's an ensemble architecture. There's multiple models that do different things, there's half a dozen models, they hand off tasks to each other."
   },
   {
    "title": "EXCLUSIVE: Anthropic, OpenEvidence partner to bring medical AI worldwide | Reuters",
    "url": "https://www.reuters.com/legal/litigation/anthropic-openevidence-partner-bring-medical-ai-worldwide-2026-09-22/",
    "date": "2026-09-22",
    "kind": "press",
    "quote": "Anthropic's technology will provide back-end support, while OpenEvidence will tailor the system to different regions, the companies said."
   }
  ],
  "alternatives": [
   {
    "model": "Unnamed pre-September-2026 default model",
    "note": "Osler's predecessor; never named by OpenEvidence",
    "url": "https://www.openevidence.com/blog/model-family",
    "date": "2026-09-03"
   },
   {
    "model": "Deep Consult",
    "note": "previous deep-research product (July 2025); replaced by Snow",
    "url": "https://www.openevidence.com/user-guide/deep-consult",
    "date": "2026-09-03"
   },
   {
    "model": "Anthropic Claude (model ID not disclosed)",
    "note": "reported as back-end technology for the free OpenEvidence rollout in ~100 LMICs",
    "url": "https://www.reuters.com/legal/litigation/anthropic-openevidence-partner-bring-medical-ai-worldwide-2026-09-22/",
    "date": "2026-09-22"
   }
  ]
 },
 {
  "tool": "ChatGPT for Clinicians",
  "vendor": "OpenAI",
  "category": "General-purpose LLM with clinical layer",
  "model": "GPT-6  (Sol at Instant - Extra High; Pro powered by Astra)",
  "modelFamily": "GPT-6 (GPT-6 Sol at Instant-Extra High; GPT-6 Pro powered by GPT-6 Astra at Pro effort)",
  "confidence": "disclosed",
  "asOf": "2026-11-07",
  "userSelectable": false,
  "notes": "Free, NPI-verified U.S. clinician workspace (MD/DO, NP, PA, pharmacist) sitting alongside the user's normal ChatGPT workspace in the account switcher. OpenAI's own product page now advertises 'Higher limits on GPT-6 - our most capable model for healthcare', so the launch model GPT-5.4 has been superseded. In Chat, GPT-6 is GPT-6 Sol (Instant, Medium, High, Extra High) and Pro effort is GPT-6 Pro powered by GPT-6 Astra; per OpenAI's health lead (Sept 10, 2026) verified U.S. clinicians get free GPT-6 Astra (Pro) access through ChatGPT for Clinicians. Grounding is explicit: 'trusted clinical search' over millions of peer-reviewed sources with citations (title, journal, authors, publication date), deep research across medical literature, CME credit on eligible evidence reviews, and a Healthcare Public Data plugin (PubMed, ClinicalTrials.gov, DailyMed, RxNorm, openFDA, CMS data, NPI Registry). The Epic chart plugin is enterprise-only; image generation is unsupported; content is never used for training. No published clinician-specific model-picker doc was found, though Astra/Pro availability implies at least effort-level selection.",
  "conflict": "OpenAI's two healthcare pages disagree. The clinician plan page says 'Higher limits on GPT-6'; the organisation-facing healthcare page still says 'Powered by our latest GPT-5 models'. Resolved to GPT-6 - the more specific, more recently updated product page, and strictly newer than any GPT-5. The launch blog (Apr 2026) named GPT-5.4, now superseded.",
  "stack": [
   {
    "l": "Model",
    "v": "GPT-6 - Sol (Instant/Medium/High/Extra High), Pro = Astra"
   },
   {
    "l": "Launch",
    "v": "Apr 22, 2026 · free for verified US clinicians"
   },
   {
    "l": "Grounding",
    "v": "Trusted clinical search; Healthcare Public Data plugin"
   },
   {
    "l": "Benchmark",
    "v": "HealthBench Professional - Astra SOTA"
   },
   {
    "l": "Privacy",
    "v": "Content never used for training; HIPAA-ready"
   }
  ],
  "citations": [
   {
    "title": "ChatGPT for Clinicians (product page)",
    "url": "https://chatgpt.com/plans/clinicians/",
    "date": "no visible date on page; retrieved 2026-12-15",
    "kind": "vendor",
    "quote": "Higher limits on GPT-6.2 - our most capable model for healthcare - help with complex questions, research, and documentation more reliably."
   },
   {
    "title": "Making ChatGPT better for clinicians | OpenAI",
    "url": "https://openai.com/index/making-chatgpt-better-for-clinicians/",
    "date": "2026-04-22",
    "kind": "vendor",
    "quote": "ChatGPT for Clinicians builds on models like GPT‑5.4, which outperform other models on OpenAI’s HealthBench."
   },
   {
    "title": "ChatGPT for Clinicians | OpenAI Help Center",
    "url": "https://help.openai.com/en/articles/20001202-chatgpt-for-clinicians",
    "date": "updated ~2026-10-23 (page says 'Updated: 15 days ago')",
    "kind": "vendor",
    "quote": "For clinical questions, ChatGPT can pull from trusted medical sources, including peer-reviewed studies, authoritative public health guidance, and clinical guidelines."
   },
   {
    "title": "GPT-6 and other models in ChatGPT | OpenAI Help Center",
    "url": "https://help.openai.com/en/articles/20001354-gpt-6-and-other-models-in-chatgpt",
    "date": "updated ~2026-11-24 (page says 'Updated: 3 weeks ago')",
    "kind": "vendor",
    "quote": "When GPT‑6.2 is selected, GPT‑6.2 Sol powers Instant, Medium, High, and Extra High; Pro uses GPT‑6.2 Pro, powered by GPT‑6.2 Astra."
   },
   {
    "title": "Karan Singhal (Health and Human Flourishing @ OpenAI): verified U.S. clinicians can get free GPT-6 Astra (Pro) via ChatGPT for Clinicians",
    "url": "https://www.linkedin.com/posts/karan1149_verified-us-clinicians-can-get-free-gpt-activity-7503872841831075840-99aj",
    "date": "2026-09-10",
    "kind": "vendor",
    "quote": "Verified U.S. clinicians can get free GPT-6 Astra (Pro) access today via ChatGPT for Clinicians."
   },
   {
    "title": "ChatGPT for Healthcare | OpenAI Help Center (enterprise sibling)",
    "url": "https://help.openai.com/en/articles/20001046-chatgpt-for-healthcare",
    "date": "no visible date; retrieved 2026-11-07",
    "kind": "vendor",
    "quote": "It combines OpenAI’s latest healthcare-optimized models with enterprise-grade security, governance, and compliance, plus access to trusted clinical search."
   }
  ],
  "alternatives": [
   {
    "model": "GPT-5.4",
    "note": "launch model for the ChatGPT for Clinicians workspace (Apr 2026); topped OpenAI's HealthBench Professional in the workspace configuration",
    "url": "https://openai.com/index/making-chatgpt-better-for-clinicians/",
    "date": "2026-04-22"
   },
   {
    "model": "GPT-6.1 Sol",
    "note": "newest OpenAI model (2026-09-29) but documented for ChatGPT Work/Codex and API, not the clinician chat workspace",
    "url": "https://openai.com/index/introducing-gpt-6-1-sol/",
    "date": "2026-09-29"
   },
   {
    "model": "GPT-5.6 Sol",
    "note": "prior frontier model for healthcare through mid-2026 (released 2026-07-09)",
    "url": "https://clinicalbenchmarks.ai/labs/openai",
    "date": "2026-07-09"
   }
  ]
 },
 {
  "tool": "Doximity Ask",
  "vendor": "Doximity",
  "category": "Clinical decision support / point-of-care reference",
  "model": "Doximity Ask V7",
  "modelFamily": "Doximity post-trained reasoning model (open-weights base, trained and served on Fireworks AI)",
  "confidence": "reported",
  "asOf": "2026-11-06",
  "userSelectable": false,
  "notes": "Doximity does not run a named third-party frontier model here: it post-trains its own clinical reasoning model on open weights with Fireworks AI and serves it in-house. Ask has two inference modes that the clinician can pick from a single dropdown - Instant (fast) and Thinking (deeper, shows its work) - with automatic Instant-to-Thinking escalation for complex questions; the mode list is the closest thing to a user-selectable model choice. Stack is RAG over a physician-governed evidence library (millions of peer-reviewed publications and specialty-society guidelines refreshed daily), a fixed registry of deterministic clinical calculators/drug lookups, a structured medical knowledge graph for exact doses and interactions, and a bibliography service that resolves DOI/PMID/authors so citation metadata is never generated from model memory. PeerCheck physician review (12,000+ physicians) closes the loop as training signal. Key contrast with Doximity Scribe: Ask runs Doximity's own post-trained model, while Scribe's note summarization is OpenAI GPT-4o with OpenAI transcription under a Doximity-OpenAI BAA; since 2026-09-14 Ask is embedded inside Scribe as its copilot. Ask also now carries UpToDate content alongside its own answers (Oct 2026).",
  "conflict": "Doximity's engineering article names no base model family, only 'a post-trained reasoning model', and Fireworks - its training partner - says it 'trains open models' without naming the base. Third-party trackers name bases Doximity has never confirmed. The version number is firmer: the Bedside Bench leaderboard (Nov 6, 2026) lists Doximity Ask V7, and a Doximity VP states V7 was developed and evaluated with it. Resolved to V7, with the base model recorded as undisclosed.",
  "stack": [
   {
    "l": "Version",
    "v": "Doximity Ask V7 (base model never named)"
   },
   {
    "l": "Training",
    "v": "Own post-trained open-weights model via Fireworks AI"
   },
   {
    "l": "Modes",
    "v": "Instant and Thinking - clinician-selectable"
   },
   {
    "l": "Retrieval",
    "v": "RAG over physician-governed evidence library"
   },
   {
    "l": "Tool use",
    "v": "Fixed registry of validated calculators and lookups"
   },
   {
    "l": "Citations",
    "v": "Bibliography service resolves DOI/PMID - never model memory"
   },
   {
    "l": "Contrast",
    "v": "Doximity Scribe summarisation = OpenAI GPT-4o"
   }
  ],
  "citations": [
   {
    "title": "Doximity Ask (technology blog)",
    "url": "https://technology.doximity.com/articles/doximity-ask",
    "date": "2026-06-23",
    "kind": "vendor",
    "quote": "a post-trained reasoning model that orchestrates retrieval, tool calls, and citation-grounded generation"
   },
   {
    "title": "Doximity Ask (technology blog) - two inference modes",
    "url": "https://technology.doximity.com/articles/doximity-ask",
    "date": "2026-06-23",
    "kind": "vendor",
    "quote": "Doximity Ask operates in two inference modes: Instant and Thinking."
   },
   {
    "title": "Bedside Bench leaderboard by Doximity | Fireworks Specialized Intelligence Index",
    "url": "https://fireworks.ai/specialized-intelligence-index/benchmarks/healthcare/bedside-bench",
    "date": "2026-11-06 (last updated)",
    "kind": "press",
    "quote": "Doximity Ask V7 (95.4%, reported by Doximity) is shown but not ranked."
   },
   {
    "title": "Jon Hershon (VP, Clinical AI @ Doximity) on Bedside Bench and Doximity Ask V7",
    "url": "https://www.linkedin.com/posts/jonathan-hershon-st-jean_bedside-bench-activity-7508302583103426560-9D2U",
    "date": "2026-09-22",
    "kind": "vendor",
    "quote": "We also used Bedside Bench to help develop and evaluate Doximity Ask V7."
   },
   {
    "title": "When prompting isn't enough: How Doximity trained beyond the frontier | Fireworks AI webinar",
    "url": "https://fireworks.ai/webinars/how-Doximity-trained-beyond-the-frontier",
    "date": "2026-11-17 (upcoming session date shown)",
    "kind": "press",
    "quote": "Using Fireworks, the team trains open models using its clinical expertise and physician feedback, then serves those models at the speed clinicians needed."
   },
   {
    "title": "How To Use Doximity Scribe - Help Center (model disclosure for Scribe, not Ask)",
    "url": "https://support.doximity.com/hc/en-us/articles/55409797170451-How-To-Use-Doximity-Scribe",
    "date": "no visible date; retrieved 2026-11-07",
    "kind": "vendor",
    "quote": "Scribe uses GPT-4o to summarize conversations."
   },
   {
    "title": "Doximity Outranks Frontier Models in Independent Stanford-Harvard Study of Clinical AI Safety",
    "url": "https://blog.doximity.com/articles/which-ai-gives-the-safest-medical-advice",
    "date": "2026-10-19",
    "kind": "vendor",
    "quote": "Doximity Ask is built on an evidence-first architecture that uses current, peer-reviewed sources as the foundation for every response, rather than relying solely on static model memory."
   },
   {
    "title": "Scribe - Doximity Ask is Now Integrated",
    "url": "https://blog.doximity.com/articles/scribe-doximity-ask-is-now-integrated",
    "date": "2026-09-14",
    "kind": "vendor",
    "quote": "Doximity Ask lives in a right-hand sidebar next to your generated note and is the the next evolution of Smart Edits, now powered by the same engine behind Ask."
   }
  ],
  "alternatives": [
   {
    "model": "Doximity Ask 6.2 (Instant)",
    "note": "previous named Ask model release, better citation accuracy",
    "url": "https://blog.doximity.com/articles/ask-instant-v6-2",
    "date": "2026-06-05"
   },
   {
    "model": "Doximity Ask Thinking V6.1",
    "note": "previous Thinking-mode release",
    "url": "https://blog.doximity.com/articles/ask-thinking-v6-1",
    "date": "2026-05-18"
   },
   {
    "model": "GPT-4o (OpenAI)",
    "note": "powers Doximity Scribe note summarization under a Doximity-OpenAI BAA - i.e. the sibling tool, not Ask",
    "url": "https://support.doximity.com/hc/en-us/articles/55409797170451-How-To-Use-Doximity-Scribe",
    "date": "2026-11-07 (retrieved)"
   }
  ]
 },
 {
  "tool": "Pathway Medical",
  "vendor": "Doximity",
  "category": "AI clinical reference (absorbed into Doximity Ask)",
  "model": "Doximity Ask V7 - Pathway's corpus and AI model are now part of Ask",
  "modelFamily": "Doximity post-trained reasoning model (Pathway's model integrated into it)",
  "confidence": "disclosed",
  "asOf": "2025-09-17",
  "userSelectable": null,
  "notes": "Pathway Medical was a Montreal clinical-reference AI that Doximity acquired for $63M (announced Aug 7, 2025; closed July 29). It is no longer a standalone product: Doximity's own announcement of the integration states that 'their medical corpus and AI model are fully integrated into Doximity Ask, live across web and mobile' - so the current answer to 'what model powers Pathway' is the Doximity Ask stack, not a separate one. Pathway's contribution was its structured, cross-linked medical dataset spanning guidelines, drugs and landmark trials, with an evidence-strength scorer; Doximity's CEO Jeff Tangney described it as 'much more than an LLM'. Pathway's model had set a USMLE record of 96% at acquisition, which Vera Health later surpassed at 97.5%.",
  "conflict": "The acquisition coverage of 2025 describes Pathway as having its own model; that model now runs inside Doximity Ask rather than as a separate service. Tracked here as a discontinued standalone entry rather than a current one.",
  "stack": [
   {
    "l": "Status",
    "v": "Acquired by Doximity Aug 2025 ($63M); no standalone product"
   },
   {
    "l": "Now runs in",
    "v": "Doximity Ask (web + mobile)"
   },
   {
    "l": "Contribution",
    "v": "Structured, cross-linked guideline/drug/trial dataset + evidence scoring"
   },
   {
    "l": "Peak benchmark",
    "v": "96% USMLE at acquisition (later surpassed by Vera at 97.5%)"
   }
  ],
  "citations": [
   {
    "title": "Doximity Ask: Faster and Peer Reviewed | Doximity",
    "url": "https://blog.doximity.com/articles/Doximity-Ask-Faster-and-Peer-Reviewed",
    "date": "2025-09-17",
    "kind": "vendor",
    "quote": "Just seven weeks ago, we acquired Pathway, a leader in AI clinical reference. Today, their medical corpus and AI model are fully integrated into Doximity Ask, live across web and mobile."
   },
   {
    "title": "Doximity Acquires Pathway, a Leader in AI Clinical Reference",
    "url": "https://investors.doximity.com/news/news-details/2025/Doximity-Acquires-Pathway-a-Leader-in-AI-Clinical-Reference/",
    "date": "2025-08-07",
    "kind": "vendor",
    "quote": "$63M acquisition brings physician AI team and datasets to Doximity's AI suite"
   },
   {
    "title": "Doximity acquires AI-powered clinical decision support tool | TechTarget",
    "url": "https://www.techtarget.com/virtualhealthcare/news/366629094/Doximity-acquires-AI-powered-clinical-decision-support-tool",
    "date": "2025-08-12",
    "kind": "press",
    "quote": "Doximity has acquired Pathway Medical, an AI-based clinical reference tool, for $63 million"
   }
  ],
  "alternatives": [
   {
    "model": "Doximity Ask V7",
    "note": "the current product that carries Pathway's model",
    "url": "https://blog.doximity.com/articles/Doximity-Ask-Faster-and-Peer-Reviewed",
    "date": "2025-09-17"
   }
  ]
 },
 {
  "tool": "UpToDate Expert AI",
  "vendor": "Wolters Kluwer",
  "category": "Clinical decision support / point-of-care reference",
  "model": null,
  "modelFamily": "OpenAI models via Wolters Kluwer's FAB platform (model-agnostic; also selects models on Microsoft Foundry)",
  "confidence": "undisclosed",
  "asOf": "2026-06-03",
  "userSelectable": false,
  "notes": "Wolters Kluwer never names a specific model behind UpToDate Expert AI. What is disclosed: the June 2026 expansion of the OpenAI enterprise collaboration states that UpToDate Expert AI was rebuilt 'by working closely with OpenAI' and that 'moving to the latest models' significantly increased clinical relevance, with OpenAI APIs and platform capabilities deployed inside Wolters Kluwer's own model-agnostic enablement platform, FAB (grounding, tracing, logging, tuning, evaluation); the same company's Ignite 2025 case study says UpToDate Expert AI is 'enabled by Microsoft Foundry's secure model access', i.e. multi-model selection across OpenAI/Anthropic/Google on Azure. What users get instead of a model picker are subscription tiers - UpToDate ($579/yr), UpToDate Pro Plus ($699/yr) and Trainee ($219/yr) all ship the same Expert AI feature set; Pro Plus adds CME state-tagged topics, Kidney Dosing, antidepressant switching and MobileComplete, and a new UpToDate Pro Premium bundle adds Lexidrug Premium. No user-facing model selection exists. Grounding is closed to the open web: answers surface only peer-reviewed UpToDate content with inline topic citations, visible assumptions and rationale, plus Lexidrug dosing; CME credit accrues inside the AI workflow; a Clinical AI Validation Framework (1,669 queries / 15,000+ criteria) reports 99.9% clinical alignment.",
  "conflict": "Wolters Kluwer never names a specific GPT version for UpToDate Expert AI - 'the latest models' is the actual published claim - so this records OpenAI models without pinning a version rather than inferring one. Earlier (2023-2024) Wolters Kluwer described a bespoke LLM 'exclusively trained on UpToDate trusted content'; both can be true over time, but the current base model is not stated. Note the site previously recorded 'GPT-5' for this tool in benchmark contexts; those were the benchmark's comparison models, not UpToDate's production stack.",
  "stack": [
   {
    "l": "Model",
    "v": "Not disclosed (OpenAI models via FAB platform)"
   },
   {
    "l": "Strategy",
    "v": "Explicitly model-agnostic; also Microsoft Foundry"
   },
   {
    "l": "Tiers",
    "v": "UpToDate $579 · Pro Plus $699 · Trainee $219 (yr)"
   },
   {
    "l": "Grounding",
    "v": "Curated UpToDate content only, closed to the open web"
   },
   {
    "l": "Validation",
    "v": "1,669 queries / 15,000+ criteria - 99.9% aligned"
   }
  ],
  "citations": [
   {
    "title": "Wolters Kluwer and OpenAI expand enterprise AI collaboration to advance trusted Expert AI for regulated professionals",
    "url": "https://www.wolterskluwer.com/en/news/wolters-kluwer-and-openai-expand-enterprise-ai-collaboration-to-advance-trusted-expert-ai",
    "date": "2026-06-03",
    "kind": "vendor",
    "quote": "by moving to the latest models we were able to significantly increase clinical relevance, emphasizing our commitment to UpToDate’s gold-standard, trusted and verified clinical decision support"
   },
   {
    "title": "Wolters Kluwer and OpenAI expand enterprise AI collaboration (FAB platform)",
    "url": "https://www.wolterskluwer.com/en/news/wolters-kluwer-and-openai-expand-enterprise-ai-collaboration-to-advance-trusted-expert-ai",
    "date": "2026-06-03",
    "kind": "vendor",
    "quote": "Wolters Kluwer can deploy OpenAI technologies within its secure, model-agnostic GenAI enablement platform (\"FAB\"), while staying within its existing enterprise infrastructure"
   },
   {
    "title": "Wolters Kluwer showcases AI leadership at Microsoft Ignite 2025",
    "url": "https://www.wolterskluwer.com/en/news/wolters-kluwer-showcases-ai-leadership-at-microsoft-ignite-2025",
    "date": "2025-11-19",
    "kind": "vendor",
    "quote": "Enabled by Microsoft Foundry's secure model access and advanced compliance features, UpToDate Expert AI sets a new standard for clinical decision support"
   },
   {
    "title": "UpToDate Expert AI: Clinical AI for medical professionals",
    "url": "https://www.wolterskluwer.com/en/solutions/uptodate/uptodate-expert-ai",
    "date": "no visible date; retrieved 2026-11-07",
    "kind": "vendor",
    "quote": "UpToDate Expert AI is generative AI built solely on the trusted, evidence-based UpToDate content created by over 7,600 clinical experts"
   },
   {
    "title": "UpToDate Pro Suite - compare UpToDate Expert AI solutions and tiers",
    "url": "https://www.wolterskluwer.com/en/solutions/uptodate/pro",
    "date": "no visible date; retrieved 2026-11-07",
    "kind": "vendor",
    "quote": "Compare UpToDate Expert AI solutions | UpToDate $579 / Year | UpToDate Pro Plus $699 / Year | Trainee Subscription $219 / Year"
   },
   {
    "title": "Wolters Kluwer releases validation framework for evaluating Clinical AI at point of care",
    "url": "https://www.wolterskluwer.com/en/news/validation-framework-evaluating-clinical-ai-point-of-care",
    "date": "2026-05-21",
    "kind": "vendor",
    "quote": "tested on 1,669 clinical queries comprising more than 15,000 criteria ... provided clinically aligned information for 99.9% of assessed criteria."
   },
   {
    "title": "Is UpToDate Expert AI HIPAA Compliant? BAA Status (2026) - third-party note on non-disclosure",
    "url": "https://aivendorbaacheck.com/tools/uptodate-expert-ai",
    "date": "no visible date; retrieved 2026-11-07",
    "kind": "press",
    "quote": "Wolters Kluwer says it works closely with OpenAI on its expert AI platform but does not state which model powers Expert AI."
   }
  ],
  "alternatives": [
   {
    "model": "UpToDate AI Labs LLM ('exclusively trained on trusted UpToDate content')",
    "note": "earlier Wolters Kluwer-branded clinical model lineage (2023-2025)",
    "url": "https://www.wolterskluwer.com/en/news/himss-uptodate-ailabs",
    "date": "2024-03-11"
   },
   {
    "model": "Multi-provider selection via Microsoft Foundry (OpenAI / Anthropic / Google)",
    "note": "model-agnostic orchestration layer described at Ignite 2025 - no single model named",
    "url": "https://www.wolterskluwer.com/en/news/wolters-kluwer-showcases-ai-leadership-at-microsoft-ignite-2025",
    "date": "2025-11-19"
   }
  ]
 },
 {
  "tool": "Vera Health",
  "vendor": "Vera Health",
  "category": "Clinical decision support / evidence-graded search",
  "model": null,
  "modelFamily": "Vera's own medical reasoning models (not named publicly)",
  "confidence": "undisclosed",
  "asOf": "2025-10-14",
  "userSelectable": null,
  "notes": "Vera Health does not publish the model behind its reasoning; its retrieval layer is the documented part of the stack. ZeroEntropy's own engineering case study describes Vera integrating the full ZeroEntropy retrieval API - hybrid search plus a precision reranker that filters and orders results so only the top evidence-based snippets reach the LLM - across more than 60 million peer-reviewed papers and clinical guidelines, and credits 'ZeroEntropy's retrieval intelligence' combined with 'Vera's medical reasoning models and AI Agents'. The same case study reports Vera setting a USMLE record of 97.5%, ahead of Pathway's 94%, Claude 3 Sonnet at 71% on NEJM Q&A, and GPT-4o at 37% on MedXpertQA. Vera's own site benchmarks itself against GPT-6, Gemini 3 and Claude Opus 5 on the Real-POCQi point-of-care question set. Note the retrieval dependency has since changed hands: ZeroEntropy was acquired by Notion in July 2026 and published a migration guide for applications moving off its API, so the retrieval layer Vera documents may no longer be the one in production. Vera raised a $28.5M Series A (Oct 2026) and reports 800,000+ clinicians across 190 countries.",
  "conflict": "ZeroEntropy's case study is the clearest public description of the stack, but it dates from October 2025 and predates ZeroEntropy's acquisition by Notion in July 2026 and the accompanying API-migration guide. Vera's own site does not name the model or the retrieval vendor, so the current production configuration cannot be confirmed from a vendor source.",
  "stack": [
   {
    "l": "Model",
    "v": "Not disclosed - 'Vera's medical reasoning models'"
   },
   {
    "l": "Retrieval",
    "v": "ZeroEntropy Retrieval API - hybrid search + reranker (as of Oct 2025)"
   },
   {
    "l": "Corpus",
    "v": "60M+ peer-reviewed papers, guidelines, consensus statements, drug labels"
   },
   {
    "l": "Evidence grading",
    "v": "Own strength grading; red = thin evidence, shown to the clinician"
   },
   {
    "l": "Benchmark",
    "v": "USMLE 97.5% record; compared vs GPT-6 / Gemini 3 / Claude Opus 5"
   }
  ],
  "citations": [
   {
    "title": "How Vera Health Achieved State-of-the-Art Clinical Accuracy Using ZeroEntropy",
    "url": "https://zeroentropy.dev/articles/how-vera-health-achieved-state-of-the-art-clinical-accuracy-using-zeroentropy/",
    "date": "2025-10-14",
    "kind": "press",
    "quote": "Behind this performance is ZeroEntropy's Retrieval API, powering real-time search and retrieval across more than 60 million peer-reviewed papers and clinical guidelines."
   },
   {
    "title": "ZeroEntropy case study - precision reranking",
    "url": "https://zeroentropy.dev/articles/how-vera-health-achieved-state-of-the-art-clinical-accuracy-using-zeroentropy/",
    "date": "2025-10-14",
    "kind": "press",
    "quote": "ZeroEntropy's reranker filters and orders results for clinical relevance, ensuring that only the top evidence-based snippets reach the LLM"
   },
   {
    "title": "ZeroEntropy case study - Vera's own models",
    "url": "https://zeroentropy.dev/articles/how-vera-health-achieved-state-of-the-art-clinical-accuracy-using-zeroentropy/",
    "date": "2025-10-14",
    "kind": "press",
    "quote": "By combining ZeroEntropy's retrieval intelligence with Vera's medical reasoning models and AI Agents"
   },
   {
    "title": "Vera Health raises $32 million | Vera Health",
    "url": "https://www.verahealth.ai/blog/vera-health-raises-32-million",
    "date": "2026-10-27",
    "kind": "vendor",
    "quote": "Vera Health finds the evidence first, then writes the answer, searching more than 60 million peer-reviewed publications, clinical guidelines, consensus statements and drug labels."
   },
   {
    "title": "Vera Health - company site (model comparison)",
    "url": "https://www.verahealth.ai/",
    "date": "undated (accessed 2026-11-07)",
    "kind": "vendor",
    "quote": "How does Vera compare with frontier AI labs on the questions doctors really ask? We put 100 real point-of-care questions from the Real-POCQi study"
   }
  ],
  "alternatives": [
   {
    "model": "Pathway (96% USMLE)",
    "note": "the previous SOTA Vera overtook; now inside Doximity Ask",
    "url": "https://zeroentropy.dev/articles/how-vera-health-achieved-state-of-the-art-clinical-accuracy-using-zeroentropy/",
    "date": "2025-10-14"
   },
   {
    "model": "Claude 3 Sonnet (71% NEJM Q&A)",
    "note": "comparison baseline",
    "url": "https://zeroentropy.dev/articles/how-vera-health-achieved-state-of-the-art-clinical-accuracy-using-zeroentropy/",
    "date": "2025-10-14"
   },
   {
    "model": "GPT-4o (37% MedXpertQA)",
    "note": "comparison baseline",
    "url": "https://zeroentropy.dev/articles/how-vera-health-achieved-state-of-the-art-clinical-accuracy-using-zeroentropy/",
    "date": "2025-10-14"
   }
  ]
 },
 {
  "tool": "Abridge",
  "vendor": "Abridge",
  "category": "Ambient documentation + clinical decision support",
  "model": "Multi-model stack - OpenAI GPT-5.5 (note generation + CDS), OpenAI GPT-5.4 (nursing flowsheets), in-house fine-tuned open-source models, in-house LLM-based clinical ASR, plus a co-developed NVIDIA Nemotron-based clinical foundation model (announced Jun 2026, not yet released)",
  "modelFamily": "Mixed: OpenAI GPT-5.x frontier + Abridge in-house + NVIDIA Nemotron-derived",
  "confidence": "disclosed",
  "asOf": "2026-10-25",
  "userSelectable": false,
  "notes": "Abridge explicitly runs a multi-model stack and refuses to name one model: frontier models for high-value reasoning plus purpose-built in-house models for ASR, per-section note generation and ICD-10 coding. Their most recent tech-blog post (Oct 2026) describes an LLM-based clinical ASR model (audio encoder + projector + LLM backbone, SFT then GSPO reinforcement learning) that beats Whisper-large-v3, Qwen3-ASR-1.7B, GPT-4o, GPT-Realtime-2, Gemini 3.1 Pro and Gemini 3.5 Flash on WER and medical-term miss rate; the base LLM is not named. On Jun 11 2026 Abridge and NVIDIA announced a first-of-its-kind foundation model for clinical conversations built on the NVIDIA Nemotron open model family, trained on Blackwell with pre-/mid-/post-training on de-identified data, exclusive to Abridge's platform and expected later in 2026. Model selection is explicitly not exposed to the customer - 'selecting and orchestrating the right model for each task is our responsibility' - and model changes are communicated through a partner release-update process. Clinical decision support is grounded with a curated evidence library (UpToDate, NEJM, JAMA, Wolters Kluwer, ADA, AAFP, Neurology, JCO) with citations, integrated with Epic, Oracle Health and athenahealth.",
  "conflict": "Sources disagree on which frontier model is live because Abridge uses different models per task: the nursing flowsheet blog (May 2026) names GPT-5.4, the CDS/note-generation blog (Apr 2026) names GPT-5.5, and CEO Shiv Rao said in an April 2026 interview that roughly 70-80% of what Abridge does is driven by in-house models with ~30% involving a frontier model. Resolved to GPT-5.5 as the most recently named frontier model, with GPT-5.4 still named for nursing and the Nemotron model pending.",
  "stack": [
   {
    "l": "Note generation",
    "v": "OpenAI GPT-5.5 (early access, Apr 2026)"
   },
   {
    "l": "Nursing flowsheets",
    "v": "OpenAI GPT-5.4 (May 2026 architecture)"
   },
   {
    "l": "Speech recognition",
    "v": "In-house LLM-based clinical ASR (base LLM unnamed)"
   },
   {
    "l": "In development",
    "v": "NVIDIA Nemotron-based clinical foundation model"
   },
   {
    "l": "Evidence grounding",
    "v": "UpToDate, NEJM, JAMA, ADA, AAFP, JCO"
   },
   {
    "l": "EHR",
    "v": "Epic, Oracle Health, athenahealth"
   }
  ],
  "citations": [
   {
    "title": "AI Model Strategy at Abridge",
    "url": "https://tech.abridge.com/blog/ai-model-strategy",
    "date": "2026-10-20",
    "kind": "vendor",
    "quote": "No single model is the right tool for all of them, which is why we use both frontier models as well as specialized fine-tuned open-source models within Abridge products."
   },
   {
    "title": "Building LLM-based Speech Recognition for Clinical Conversations",
    "url": "https://tech.abridge.com/blog/clinical-speech-recognition",
    "date": "2026-10-25",
    "kind": "vendor",
    "quote": "Our model achieves the lowest WER as well as the lowest MTMR score across all evaluated systems."
   },
   {
    "title": "Early Access Impact Results from OpenAI's GPT-5.5",
    "url": "https://www.abridge.com/blog/open-ai-gpt-5-5",
    "date": "2026-04-22",
    "kind": "vendor",
    "quote": "Abridge builds many of these features by training models on proprietary data flywheels while also leveraging the strongest capabilities of foundation models, like GPT-5.5, to power other features."
   },
   {
    "title": "Scaling Abridge for Nurses at the Bedside with OpenAI's Frontier Models",
    "url": "https://www.abridge.com/blog/scaling-open-ai-gpt-models-nursing",
    "date": "2026-05-11",
    "kind": "vendor",
    "quote": "In deployments of Abridge's latest nursing flowsheet architecture with GPT-5.4, Abridge drafted approximately 30-40% more flowsheet fields from the bedside conversation versus the previous generation"
   },
   {
    "title": "Abridge Unveils Unified Healthcare Intelligence Platform (Keynote)",
    "url": "https://www.abridge.com/press-release/patient-centered-clinician-intelligence-platform-keynote",
    "date": "2026-06-11",
    "kind": "vendor",
    "quote": "Building on the NVIDIA Nemotron open model family, where both the model weights and training data are available, the new Abridge model will be trained on NVIDIA Blackwell AI infrastructure"
   },
   {
    "title": "Interview with Shiv Rao, CEO of Abridge",
    "url": "https://www.fixhealth.ai/p/interview-with-shiv-rao-ceo-of-abridge",
    "date": "2026-04-08",
    "kind": "press",
    "quote": "roughly 70% to 80% of what Abridge does is driven by in-house models, with about 30% involving a frontier model."
   }
  ],
  "alternatives": [
   {
    "model": "GPT-5.4",
    "note": "frontier model used for nursing flowsheet generation",
    "url": "https://www.abridge.com/blog/scaling-open-ai-gpt-models-nursing",
    "date": "2026-05-11"
   },
   {
    "model": "NVIDIA Nemotron-based clinical foundation model",
    "note": "announced Jun 2026; exclusive to Abridge; expected later in 2026",
    "url": "https://www.abridge.com/press-release/patient-centered-clinician-intelligence-platform-keynote",
    "date": "2026-06-11"
   },
   {
    "model": "Whisper-large-v3 / GPT-4o / Gemini 3.1 Pro / Gemini 3.5 Flash",
    "note": "baselines Abridge's in-house ASR model outperforms",
    "url": "https://tech.abridge.com/blog/clinical-speech-recognition",
    "date": "2026-10-25"
   }
  ]
 },
 {
  "tool": "Ambience Healthcare",
  "vendor": "Ambience Healthcare",
  "category": "Ambient documentation + CDI + coding",
  "model": "OpenAI GPT-5 (reasoning) combined with Ambience's own proprietary AI reasoning models; ASR is in-house fine-tuned streaming speech models plus a chart-grounded reconciliation LLM",
  "modelFamily": "OpenAI GPT-5 + proprietary Ambience models",
  "confidence": "disclosed",
  "asOf": "2026-09-22",
  "userSelectable": false,
  "notes": "Ambience says its platform is 'powered by proprietary AI reasoning models', and for point-of-care CDI and Chart Chat it names OpenAI explicitly - built on 'OpenAI GPT-5's advanced reasoning capabilities with Ambience's proprietary models', with the coding model trained using OpenAI's Reinforcement Fine-Tuning (the ICD-10 model that beat board-certified physicians by a 27% relative margin). Ambience has deliberately moved up the stack from models to infrastructure: Ambience Chorus (announced Aug 2026) is the shared AI infrastructure and agent harness - a System of Context maintaining a source-linked understanding of the patient across the longitudinal chart, plus a System of Action. On the audio side (Sep 2026) Ambience runs two in-house fine-tuned streaming ASR models in parallel (a large one for narrative structure, a small one specialised for medical terminology) arbitrated by a reconciliation LLM grounded in the patient's chart, inside a rolling-window ensemble. No user-selectable model - 'Ambience Standard' prices on outcomes rather than tokens or seats. Cloud/SaaS via the Microsoft Azure Marketplace since Apr 2025, with Epic, Oracle Health/Cerner and athenahealth integrations; no vendor statement of on-premises deployment. Chart Chat is grounded in BMJ Best Practice with citations.",
  "conflict": null,
  "stack": [
   {
    "l": "CDI reasoning",
    "v": "OpenAI GPT-5 + Ambience proprietary models"
   },
   {
    "l": "Chart Chat",
    "v": "OpenAI Reinforcement Fine-Tuning"
   },
   {
    "l": "Medical coding",
    "v": "OpenAI RFT-tuned ICD-10 model (+27% vs physicians)"
   },
   {
    "l": "ASR",
    "v": "In-house fine-tuned streaming ASR (2 models)"
   },
   {
    "l": "Grounding",
    "v": "BMJ Best Practice"
   },
   {
    "l": "Deploy",
    "v": "Azure Marketplace, Epic, Oracle Health, athenahealth"
   }
  ],
  "citations": [
   {
    "title": "Ambience Healthcare Becomes First Ambient AI Platform to Launch Inpatient CDI at the Point of Care, Built on OpenAI",
    "url": "https://www.ambiencehealthcare.com/blog/ambience-healthcare-becomes-first-ambient-ai-platform-to-launch-inpatient-cdi-at-the-point-of-care-built-on-openai",
    "date": "2025-10-02",
    "kind": "vendor",
    "quote": "Built on top of OpenAI GPT-5's advanced reasoning capabilities with Ambience's proprietary models, the platform addresses one of hospital medicine's most persistent challenges"
   },
   {
    "title": "Ambience Healthcare Unveils Chart Chat: The First AI Copilot Built Into the EHR",
    "url": "https://www.ambiencehealthcare.com/blog/ambience-healthcare-unveils-chart-chat-the-first-ai-copilot-built-into-the-ehr",
    "date": "2025-08-18",
    "kind": "vendor",
    "quote": "Powered by OpenAI's Reinforcement Fine-Tuning technology, this first-in-class AI copilot delivers real-time, patient-specific, evidence-based insights, directly within the EHR"
   },
   {
    "title": "Beyond First Guess: Improving transcript accuracy with rolling-window ensembles for clinical ASR",
    "url": "https://www.ambiencehealthcare.com/blog/beyond-the-first-guess-rolling-window-ensembles-for-clinical-asr",
    "date": "2026-09-22",
    "kind": "vendor",
    "quote": "We started with a single, domain-adapted, streaming speech-recognition model. This model is fine-tuned on clinical audio."
   },
   {
    "title": "Introducing Ambience Chorus - Part 1: System of Context",
    "url": "https://www.ambiencehealthcare.com/blog/introducing-ambience-chorus----part-1-system-of-context",
    "date": "2026-08-24",
    "kind": "vendor",
    "quote": "Chorus maintains a shared understanding of the patient across Ambience capabilities. Access to the chart is only the starting point."
   },
   {
    "title": "Ambience Healthcare's AI Platform Now Available in Microsoft Azure Marketplace",
    "url": "https://www.ambiencehealthcare.com/blog/ambience-healthcare-s-ai-platform-for-documentation-cdi-and-coding-now-available-in-microsoft-azure-marketplace",
    "date": "2025-04-23",
    "kind": "vendor",
    "quote": "Microsoft Azure customers worldwide now gain access to Ambience's AI platform for health systems"
   },
   {
    "title": "Ambience Healthcare scores $243M for ambient AI documentation platform",
    "url": "https://www.mobihealthnews.com/news/ambience-healthcare-scores-243m-ambient-ai-documentation-platform",
    "date": "2025-07-29",
    "kind": "press",
    "quote": "The company says its platform is built on proprietary AI reasoning models that can handle the regulatory, operational, and clinical demands of healthcare."
   }
  ],
  "alternatives": [
   {
    "model": "OpenAI RFT-tuned ICD-10 coding model",
    "note": "beat physician ICD-10 benchmarks by 27% relative",
    "url": "https://www.ambiencehealthcare.com/blog/ambience-healthcare-s-ai-platform-surpasses-clinician-performance-by-27-in-medical-coding-powered-by-new-openai-breakthrough",
    "date": "2025-05-27"
   }
  ]
 },
 {
  "tool": "Nabla",
  "vendor": "Nabla",
  "category": "Ambient documentation + clinical assistant",
  "model": null,
  "modelFamily": "Undisclosed (proprietary + commercial LLM mix; Whisper-derived ASR)",
  "confidence": "undisclosed",
  "asOf": "2026-09-25",
  "userSelectable": false,
  "notes": "Nabla has deliberately stopped naming frontier models: its Sep 2026 explainer states it combines proprietary and commercial models, each selected for the performance it brings to a specific step of clinical documentation, and that Nabla trains its own smaller specialised models for precise documentation tasks in French and English rather than one big model. The help centre confirms notes are generated 'using a combination of in-house natural language algorithms and Large Language Model (LLMs)'. The only model lineage Nabla has named publicly is the speech layer: 'our model is based on Whisper', fine-tuned on 7,000 hours of manually annotated medical encounter audio, with added hallucination suppression and medical-term accuracy. Integrity is enforced by an atomic-fact verification pass - every note is split into atomic facts checked back against the transcript and patient context before the note is written. A trust-centre AI Model Card (CHAI version 3, Apr 2026) is available only on request, so the underlying models are not public. Nabla hosts on Google Cloud (US for US clients, Belgium/EU otherwise) with speech-to-text via Microsoft Azure, and holds an exclusive partnership with AMI (Yann LeCun's world-model company) for future agentic, FDA-certifiable systems. No user-selectable model; clinicians choose note templates, custom instructions and a personal medical dictionary instead.",
  "conflict": "Historical sources name OpenAI models - GPT-3 at Copilot launch (Mar 2023), GPT-4 by late 2023 - and press in Jan 2024 described a migration to open-source models. These are stale; Nabla's own most recent public statement (Sep 2026) names no model at all, so the current stack is best characterised as undisclosed rather than GPT-4 or open-source.",
  "stack": [
   {
    "l": "Note generation",
    "v": "Not disclosed (proprietary + commercial mix)"
   },
   {
    "l": "ASR",
    "v": "In-house model fine-tuned from OpenAI Whisper"
   },
   {
    "l": "ASR training",
    "v": "7,000 hours annotated medical audio"
   },
   {
    "l": "Integrity",
    "v": "Atomic-fact verification against transcript"
   },
   {
    "l": "Hosting",
    "v": "Google Cloud (US / EU), Azure speech"
   },
   {
    "l": "Model card",
    "v": "CHAI v3 - request-gated, not public"
   }
  ],
  "citations": [
   {
    "title": "Why clinical AI assistants are not medical ChatGPTs",
    "url": "https://www.nabla.com/fr/blog/assistant-ia-clinique-vs-llm-generaliste",
    "date": "2026-09-25",
    "kind": "vendor",
    "quote": "Nabla a fait un autre choix : combiner des modeles proprietaires et des modeles commerciaux, chacun selectionne pour les performances qu'il apporte"
   },
   {
    "title": "How does Nabla work?",
    "url": "https://help.nabla.com/en/articles/768386",
    "date": "2024-04-23",
    "kind": "vendor",
    "quote": "Nabla then generates a note from this transcript using a combination of in-house natural language algorithms and Large Language Model (LLMs)."
   },
   {
    "title": "How Nabla Uses Whisper",
    "url": "https://www.nabla.com/blog/how-nabla-uses-whisper",
    "date": "2024-10-28",
    "kind": "vendor",
    "quote": "Our model is based on Whisper, but it contains many improvements specifically developed to suppress hallucinations and make the transcription of medical terms more accurate"
   },
   {
    "title": "Nabla Trust Center - AI Model Card (CHAI version 3, available on request)",
    "url": "https://trust.nabla.com/",
    "date": "2026-04",
    "kind": "vendor",
    "quote": "AI Model Card CHAI version 3"
   },
   {
    "title": "Nabla Announces Exclusive Partnership With Advanced Machine Intelligence",
    "url": "https://www.nabla.com/press-release/nabla-announces-exclusive-partnership-with-advanced-machine-intelligence-to-pioneer-the-next-era-of-agentic-healthcare-ai",
    "date": "2025-12-18",
    "kind": "vendor",
    "quote": "Nabla will gain first access to Advanced Machine Intelligence's emerging world model technologies, positioning the company to become the first to bring FDA-certifiable agentic AI systems"
   },
   {
    "title": "Health AI Startup Nabla Was Built On GPT-4. Now, It's Abandoning OpenAI For Open Source.",
    "url": "https://www.forbes.com/sites/katiejennings/2024/01/05/health-ai-startup-nabla-was-built-on-gpt-4-now-its-abandoning-openai-for-open-source/",
    "date": "2024-01-05",
    "kind": "press",
    "quote": "shift its doctor note-taking software towards the open source AI models championed by Meta AI chief Yann Lecun, one of its investors."
   }
  ],
  "alternatives": [
   {
    "model": "OpenAI GPT-4",
    "note": "historically used for Nabla's backend, later displaced",
    "url": "https://www.forbes.com/sites/katiejennings/2024/01/05/health-ai-startup-nabla-was-built-on-gpt-4-now-its-abandoning-openai-for-open-source/",
    "date": "2024-01-05"
   },
   {
    "model": "AMI world models",
    "note": "future agentic stack via exclusive partnership; not in production notes",
    "url": "https://www.nabla.com/blog/ami-raises-1-03b-to-build-world-models----powering-the-next-generation-of-healthcare-ai-with-nabla",
    "date": "2026-03-10"
   }
  ]
 },
 {
  "tool": "Heidi Health",
  "vendor": "Heidi Health",
  "category": "Ambient documentation + evidence assistant",
  "model": "Mixed stack - ASR: in-house NVIDIA Parakeet V2 0.6B TDT fine-tuned via NVIDIA NeMo (own weights); note generation: multi-provider LLM stack not named by the vendor (Amazon Bedrock, Google Cloud, self-hosted open-weight models on Amazon EKS); Heidi Evidence: in part built on Anthropic Claude",
  "modelFamily": "NVIDIA Parakeet V2 (ASR) + multi-cloud LLM stack (Claude named for Evidence only)",
  "confidence": "disclosed",
  "asOf": "2026-10-20",
  "userSelectable": false,
  "notes": "Heidi's most recent and most specific model disclosure (Oct 2026) is about speech: it moved off closed vendor ASR to its own stack, fine-tuning the open NVIDIA Parakeet V2 0.6B TDT model on 1,500 hours of curated clinical audio with NVIDIA NeMo and 8x H100s, reaching 9.4% WER and a 93.5% medical-terms F1 (vs 13% WER for its legacy vendor solution), cutting latency from ~3.0s to ~0.7s and OpEx 64%, with 'full model ownership' enabling deployment in any region or private cloud. It is also testing NVIDIA Nemotron 3 Speech-to-Speech for voice agents. For the language side Heidi has not published which LLM writes notes; what is public is the routing architecture - a 'Bedrock for speed, EKS for control' hybrid (Amazon Bedrock for immediate regional compliance, self-hosted open-weight models on Amazon EKS for control), plus an earlier Google Cloud partnership providing 'clinically tuned models and speech-to-text' via Vertex AI Model Garden. The one named LLM is Claude, and only for Heidi Evidence (launched Feb 2026), 'in part built on Claude, Anthropic's AI models', grounding answers in HealthPathways, EMGuidance, MIMS, Vidal, NICE and BMJ Group content with citations. Heidi II (Sep 2026) added agents, memory and journal-grounded answers; clinician approval gates every write-back. No user-selectable model.",
  "conflict": "Third-party trackers name Gemini/GPT-family models for Heidi's note generation and Anthropic Claude for Evidence, but Heidi itself only ever names Claude for Evidence, so the Scribe LLM attribution is reported rather than disclosed. The Oct 2026 Nemotron/Parakeet ASR stack supersedes the earlier Google Cloud-based speech stack.",
  "stack": [
   {
    "l": "Speech recognition",
    "v": "In-house NVIDIA Parakeet V2 0.6B TDT (NeMo)"
   },
   {
    "l": "ASR performance",
    "v": "9.4% WER · 93.5% medical-terms F1"
   },
   {
    "l": "Note generation",
    "v": "Multi-provider stack - not named by vendor"
   },
   {
    "l": "Routing",
    "v": "Amazon Bedrock + self-hosted on Amazon EKS"
   },
   {
    "l": "Evidence",
    "v": "HealthPathways, EMGuidance, MIMS, Vidal, NICE, BMJ"
   },
   {
    "l": "Deploy",
    "v": "Any region or private cloud (own weights)"
   }
  ],
  "citations": [
   {
    "title": "How Heidi Cut ASR Costs 64% and Latency 75% with NVIDIA Nemotron Open ASR",
    "url": "https://www.heidihealth.com/blog/how-heidi-improved-asr-nvidia-nemotron",
    "date": "2026-10-20",
    "kind": "vendor",
    "quote": "We selected the open NVIDIA Parakeet V2 0.6B TDT (\"Parakeet V2\") model as our foundation."
   },
   {
    "title": "Heidi launches Heidi Evidence and acquires AutoMedica",
    "url": "https://www.heidihealth.com/blog/heidi-launches-evidence",
    "date": "2026-02-24",
    "kind": "vendor",
    "quote": "Heidi Evidence is in part built on Claude, Anthropic's AI models, to deliver real-time clinical insights at the point of care."
   },
   {
    "title": "Heidi II puts agents to work on visit admin",
    "url": "https://www.heidihealth.com/en-us/blog/heidi-ii",
    "date": "2026-09-28",
    "kind": "vendor",
    "quote": "Heidi II, a new version of its platform that acts on the administrative work surrounding every patient visit rather than documenting the visit alone."
   },
   {
    "title": "Heidi at Google Cloud Summit",
    "url": "https://www.heidihealth.com/blog/google-cloud-summit",
    "date": "2025-08-05",
    "kind": "vendor",
    "quote": "Google Cloud's AI Platform provides the clinically tuned models and speech-to-text capabilities that allow us to deliver accurate, context-aware documentation"
   },
   {
    "title": "APA Committee on Mental Health IT Survey - Heidi responses",
    "url": "https://www.psychiatry.org/getContentAsset/384046ae-476f-4abe-902d-aa2173c24b3e/dfc3d011-8f63-43f6-9ed8-4b444333a1d0/APA-MentalHealthIT-Heidi-Inquiry.pdf?language=en",
    "date": "2025",
    "kind": "vendor",
    "quote": "Heidi primarily uses two categories of models: 1. Speech-to-Text (STT) models for transcription of sessions 2. Large Language Models (LLMs) for generation of clinical notes"
   },
   {
    "title": "Heidi Health: AI-Powered Clinical Documentation with Multi-Region Healthcare Compliance",
    "url": "https://www.zenml.io/llmops-database/ai-powered-clinical-documentation-with-multi-region-healthcare-compliance",
    "date": "2025",
    "kind": "press",
    "quote": "using a hybrid approach of Amazon Bedrock for immediate availability and EKS for self-hosted model control"
   }
  ],
  "alternatives": [
   {
    "model": "Legacy vendor ASR (unnamed third-party speech API)",
    "note": "13.0% WER, ~3.0s latency; replaced by the in-house Parakeet stack",
    "url": "https://www.heidihealth.com/blog/how-heidi-improved-asr-nvidia-nemotron",
    "date": "2026-10-20"
   },
   {
    "model": "Base NVIDIA Parakeet V2 0.6B TDT (unmodified)",
    "note": "11.5% WER before Heidi's clinical fine-tune",
    "url": "https://www.heidihealth.com/blog/how-heidi-improved-asr-nvidia-nemotron",
    "date": "2026-10-20"
   },
   {
    "model": "NVIDIA Nemotron 3 Speech-to-Speech",
    "note": "being evaluated for voice agents, not yet in production",
    "url": "https://www.heidihealth.com/blog/how-heidi-improved-asr-nvidia-nemotron",
    "date": "2026-10-20"
   }
  ]
 },
 {
  "tool": "Microsoft Dragon Copilot",
  "vendor": "Microsoft",
  "category": "Ambient documentation + clinical assistant",
  "model": null,
  "modelFamily": "Microsoft in-house fine-tuned clinical model (Dragon core medical model) on Azure; Azure OpenAI Service for content filtering and Healthcare Agent Service; MAI Transcribe / MAI-Transcribe-1.5 for multilingual ASR (rolled out worldwide Dec 2026)",
  "confidence": "undisclosed",
  "asOf": "2026-12-14",
  "userSelectable": false,
  "notes": "Microsoft never names the generative model that writes Dragon Copilot's notes; the transparency note (updated 2026-10-13) and privacy whitepaper speak only of 'large language models and generative AI technology specific to Microsoft for Healthcare' and 'AI/ML models trained solely on anonymized data'. What is verifiable: Dragon Copilot (launched 2025-03-03) merges Dragon Medical One dictation/ASR with DAX Copilot ambient listening plus fine-tuned generative AI with healthcare-adapted safeguards; the note generator is a 'trusted core medical model, fine-tuned on millions of real-world patient encounters' and then specialty-adapted (clinician's primary specialty selects which note model runs). An Azure engineering post describes a 'signals loop': they fine-tune on a clinical-data repository and re-evaluate whenever new foundation models ship, with current models ~50% better than the base foundation model - i.e. the base is a moving target that Microsoft has not named. ASR is now Microsoft in-house: MAI-Transcribe-1.5 replaced the prior transcription model in Dragon Copilot's multilingual workflow across 58 languages (July 2026). Content filtering uses Azure OpenAI Service classifiers, and the Information Assist extension is powered by Microsoft Azure Healthcare Agent Service doing RAG over admin-enabled vetted sources (FDA, CDC, MedlinePlus, MSD Manuals, DailyMed, plus customer sources) with a Clinical Safeguards engine and inline reference numbers. Lineage: the older Nuance DAX Express was explicitly built on OpenAI GPT-4 hosted in Azure OpenAI. Clinicians do not pick a model; they pick their specialty, their templates, their Information Assist sources, and partner-built Marketplace apps/agents. On 2026-12-14 Microsoft said its in-house MAI Transcribe model now powers Dragon Copilot speech across the product worldwide and that the assistant handles about 10 million clinical conversations a month; Dragon Copilot 6.1 shipped the same month. That is the vendor's own claim (Microsoft AI blog); the generative note model remains unnamed.",
  "conflict": "Older coverage (2023-2025) states the generative layer is GPT-4/GPT-4o on Azure OpenAI; current Microsoft documentation names no model and describes an in-house fine-tuned core medical model plus MAI models for speech. The in-house description is the current one, so no GPT claim is recorded for 2026.",
  "stack": [
   {
    "l": "Model",
    "v": "Not disclosed - in-house fine-tuned core medical model"
   },
   {
    "l": "Training",
    "v": "Millions of real-world patient encounters; specialty-adapted"
   },
   {
    "l": "Speech",
    "v": "MAI-Transcribe-1.5 across 58 languages"
   },
   {
    "l": "Platform",
    "v": "Azure; Azure OpenAI Service classifiers for safety"
   },
   {
    "l": "Information Assist",
    "v": "Azure Healthcare Agent Service, RAG over vetted sources"
   },
   {
    "l": "Version",
    "v": "Dragon Copilot 6.1 (Dec 2026)"
   }
  ],
  "citations": [
   {
    "title": "MAI Transcribe in Dragon Copilot: Powering 10 million clinical conversations a month | Microsoft AI",
    "url": "https://microsoft.ai/news/mai-transcribe-in-dragon-copilot/",
    "date": "2026-12-14",
    "kind": "vendor",
    "quote": "MAI Transcribe in Dragon Copilot: Powering 10 million clinical conversations a month."
   },
   {
    "title": "Transparency white paper | Microsoft Learn (Dragon Copilot)",
    "url": "https://learn.microsoft.com/en-us/industry/healthcare/dragon-copilot/whitepapers/transparency",
    "date": "2026-10-13 (ms.date)",
    "kind": "vendor",
    "quote": "Content filter | Azure OpenAI Service classifiers that detect and block disallowed content (violence, hate, self‑harm, sexual) in prompts or outputs."
   },
   {
    "title": "Introducing MAI-Image-2.5-Pro and MAI-Voice-2-Flash | Microsoft AI (Dragon Copilot speech model)",
    "url": "https://microsoft.ai/news/introducing-mai-image-2-5-pro-and-mai-voice-2-flash/",
    "date": "2026-07-23",
    "kind": "vendor",
    "quote": "MAI-Transcribe-1.5 now supports Dragon Copilot’s multilingual workflow, replacing the previous model with our own best-in-class model across 58 languages."
   },
   {
    "title": "A specialty-specific approach with Microsoft Dragon Copilot | Microsoft Community Hub",
    "url": "https://techcommunity.microsoft.com/blog/healthcareandlifesciencesblog/a-specialty-specific-approach-with-microsoft-dragon-copilot/4405458",
    "date": "2025-04-17",
    "kind": "vendor",
    "quote": "Dragon Copilot is built on a trusted core medical model, fine-tuned on millions of real-world patient encounters."
   },
   {
    "title": "The Signals Loop: Fine-tuning for world-class AI apps and agents | Microsoft Azure Blog",
    "url": "https://azure.microsoft.com/en-us/blog/the-signals-loop-fine-tuning-for-world-class-ai-apps-and-agents/",
    "date": "2025-10-21",
    "kind": "vendor",
    "quote": "The team built a fine-tuned model using a repository of clinical data, which resulted in much better performance than the base foundational model with prompting only."
   },
   {
    "title": "Transparency white paper - Information Assist in Dragon Copilot | Microsoft Learn",
    "url": "https://learn.microsoft.com/en-us/industry/healthcare/dragon-copilot/whitepapers/transparency-information-assist",
    "date": "no visible date; retrieved 2026-11-07",
    "kind": "vendor",
    "quote": "This is powered by Microsoft Azure Healthcare Agent Service, which orchestrates the response to an approved, vetted, and tested external source"
   },
   {
    "title": "Meet Microsoft Dragon Copilot: Your new AI assistant for clinical workflow | Microsoft Cloud Blog",
    "url": "https://www.microsoft.com/en-us/microsoft-cloud/blog/healthcare/2025/03/03/meet-microsoft-dragon-copilot-your-new-ai-assistant-for-clinical-workflow/",
    "date": "2025-03-03",
    "kind": "vendor",
    "quote": "Dragon Copilot brings together the trusted natural language voice dictation capabilities of DMO with the ambient listening capabilities of DAX, fine-tuned generative AI"
   },
   {
    "title": "Epic, Nuance broaden GPT4-powered ambient documentation | Healthcare IT News (DAX lineage)",
    "url": "https://www.healthcareitnews.com/news/epic-nuance-broaden-gpt4-powered-ambient-documentation",
    "date": "2023-06-27",
    "kind": "press",
    "quote": "DAX Express is billed as the first clinical documentation application to combine Nuance's conversational and ambient AI with the powerful AI model, GPT4. Hosted in Microsoft's Azure OpenAI Service"
   }
  ],
  "alternatives": [
   {
    "model": "MAI-Transcribe-1.5",
    "note": "current speech-to-text model for Dragon Copilot's multilingual workflow (58 languages), replacing the previous transcription model",
    "url": "https://microsoft.ai/news/introducing-mai-image-2-5-pro-and-mai-voice-2-flash/",
    "date": "2026-07-23"
   },
   {
    "model": "OpenAI GPT-4 (Azure OpenAI Service)",
    "note": "model behind the predecessor Nuance DAX Express; historical, not a current statement about Dragon Copilot",
    "url": "https://www.healthcareitnews.com/news/epic-nuance-broaden-gpt4-powered-ambient-documentation",
    "date": "2023-06-27"
   },
   {
    "model": "Azure OpenAI Service classifiers / Azure Healthcare Agent Service",
    "note": "named Microsoft AI services in the stack: content filtering and Information Assist retrieval",
    "url": "https://learn.microsoft.com/en-us/industry/healthcare/dragon-copilot/whitepapers/transparency-information-assist",
    "date": "2026-10-13"
   }
  ]
 },
 {
  "tool": "Copilot Health",
  "vendor": "Microsoft",
  "category": "Consumer health assistant (inside Copilot)",
  "model": null,
  "modelFamily": "Microsoft Copilot multi-model routing (parent exposes GPT-6.x and Claude 5.x); Copilot Health's specific model not named",
  "confidence": "undisclosed",
  "asOf": "2026-10",
  "userSelectable": false,
  "notes": "Copilot Health is a real, distinct product: Microsoft launched it on 2026-03-12 as 'a separate, secure space within Copilot' for Microsoft 365 Personal/Family/Premium subscribers in the US, connecting EHRs (HealthEx, 50,000+ US hospitals), labs (Function) and 50+ wearables, with a Health Profile and grounded answers sourced from credible health organizations selected using National Academy of Medicine principles, plus Harvard Health content. Microsoft never names the foundation model serving Copilot Health: its launch post only says it 'makes use of increasingly sophisticated AI' and points to the MAI-DxO medical diagnostic orchestrator research, and the support FAQ states only that data 'is not used to train AI models'. Microsoft Copilot as a product is explicitly a routed multi-model surface (GPT-6 Sol, GPT-6.1 Sol, Claude Opus 5.5, Claude Sonnet 5.5 as of late September 2026), and a clinician review of consumer AI health tools concluded Copilot Health runs on the 'same underlying models' as general-purpose assistants with a health-specific wrapper, but no source names the specific model behind the Health surface. Note: as of the support page's October 2026 update, Copilot Health is temporarily unavailable during the transition to the unified Copilot experience.",
  "conflict": "Microsoft's broader Copilot stack is public (GPT-6 Sol / GPT-6.1 Sol from OpenAI, Claude Opus 5.5 / Sonnet 5.5 from Anthropic, with consumer 'Smart' mode on GPT-5), which invites the assumption that Copilot Health runs on one of these. No vendor source makes that link, so the model is recorded as undisclosed rather than inferred.",
  "stack": [
   {
    "l": "Model",
    "v": "Not named by Microsoft"
   },
   {
    "l": "Launch",
    "v": "Mar 12, 2026 - separate space within Copilot"
   },
   {
    "l": "Status",
    "v": "Temporarily unavailable (Oct 2026, Copilot transition)"
   },
   {
    "l": "Data sources",
    "v": "EHR via HealthEx, labs via Function, 50+ wearables"
   },
   {
    "l": "Grounding",
    "v": "NAM-vetted health organizations + Harvard Health"
   }
  ],
  "citations": [
   {
    "title": "Introducing Copilot Health | Microsoft AI",
    "url": "https://microsoft.ai/news/introducing-copilot-health/",
    "date": "2026-03-12",
    "kind": "vendor",
    "quote": "Copilot Health makes use of increasingly sophisticated AI to make sense of patterns in your health data, surfacing more proactive and actionable insights."
   },
   {
    "title": "About Copilot Health | Microsoft Support",
    "url": "https://support.microsoft.com/en-us/microsoft-copilot/copilot-health",
    "date": "2026-10",
    "kind": "vendor",
    "quote": "For health questions, Copilot Health prioritizes referencing credible health organizations - selected using principles that have been independently published by the National Academy of Medicine."
   },
   {
    "title": "About Copilot Health | Microsoft Support (privacy)",
    "url": "https://support.microsoft.com/en-us/microsoft-copilot/copilot-health",
    "date": "2026-10",
    "kind": "vendor",
    "quote": "the information and data you provide to Copilot Health is protected by Microsoft's security policies and practices and is not used to train AI models"
   },
   {
    "title": "The Path to Medical Superintelligence | Microsoft AI",
    "url": "https://microsoft.ai/news/the-path-to-medical-superintelligence/",
    "date": "2025-06-30",
    "kind": "vendor",
    "quote": "we show that the Microsoft AI Diagnostic Orchestrator (MAI-DxO) correctly diagnoses up to 85% of NEJM case proceedings"
   },
   {
    "title": "More Models, One Copilot | Microsoft Community Hub",
    "url": "https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/more-models-one-copilot/4559035",
    "date": "2026-09-22",
    "kind": "vendor",
    "quote": "Anthropic's Claude Opus 5.5 and OpenAI's GPT-6 Sol are rolling out to Microsoft Copilot today across Word, Excel, PowerPoint, Chat, Cowork, and Copilot Studio."
   },
   {
    "title": "Available today: OpenAI's GPT-6.1 Sol and Claude Sonnet 5.5 in Microsoft Copilot",
    "url": "https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-openais-gpt-6-1-sol-and-claude-sonnet-5-5-in-microsoft-copilot/4560801",
    "date": "2026-09-30",
    "kind": "vendor",
    "quote": "Earlier this month, Anthropic's Claude Opus 5.5 and OpenAI's GPT-6 Sol joined model choice in Microsoft Copilot. Now, we're continuing to expand that choice by bringing GPT-6.1 Sol and Claude Sonnet 5.5"
   }
  ],
  "alternatives": [
   {
    "model": "GPT-6 Sol / GPT-6.1 Sol (OpenAI)",
    "note": "parent Microsoft Copilot model choice as of 2026-09-30; not stated to power Copilot Health",
    "url": "https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-openais-gpt-6-1-sol-and-claude-sonnet-5-5-in-microsoft-copilot/4560801",
    "date": "2026-09-30"
   },
   {
    "model": "Claude Opus 5.5 / Claude Sonnet 5.5",
    "note": "parent Microsoft Copilot model choice as of 2026-09-30; not stated to power Copilot Health",
    "url": "https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/more-models-one-copilot/4559035",
    "date": "2026-09-22"
   },
   {
    "model": "Microsoft AI Diagnostic Orchestrator (MAI-DxO)",
    "note": "research orchestrator Microsoft cites as the direction for Copilot Health; not a disclosed shipping model",
    "url": "https://arxiv.org/abs/2506.22405",
    "date": "2025-06-30"
   }
  ]
 },
 {
  "tool": "Apple Intelligence in Health",
  "vendor": "Apple",
  "category": "Consumer health (Health app, Watch)",
  "model": "Apple Foundation Models (AFM) 3 family - on-device AFM 3 Core and AFM 3 Core Advanced; server-side AFM 3 Cloud / AFM 3 Cloud Pro in Private Cloud Compute (plus ADM 3 Cloud for images)",
  "modelFamily": "Apple Foundation Models, 3rd generation (built in collaboration with Google)",
  "confidence": "disclosed",
  "asOf": "2026-11-03",
  "userSelectable": false,
  "notes": "Apple's Health app is explicitly 'built with Apple Intelligence at its core'; Apple has not published a per-feature mapping from AFM 3 models to individual Health features, so the model stack is disclosed at family level. The current generation (June 2026) is AFM 3: two on-device models (AFM 3 Core, a ~3B-parameter dense model, and AFM 3 Core Advanced, a 20B-parameter sparse model activating 1-4B parameters) and three server models on Private Cloud Compute (AFM 3 Cloud workhorse, AFM 3 Cloud Pro for agentic tool use and complex reasoning, and ADM 3 Cloud for images). AFM 3 Cloud Pro runs on NVIDIA GPUs in Google Cloud while keeping Apple's privacy guarantees. Separate from the AFM text models, Apple's at-home movement evaluations (flexibility, strength, balance, VO2 max) run entirely on device using vision-based AI models, and newer Watch sensing uses purpose-built ML models. Server-side AFM 3 Cloud usage is subject to daily limits, and Apple says paid expansion of server-model access is planned.",
  "conflict": "No vendor page states which AFM 3 model (Core, Core Advanced, Cloud, or Cloud Pro) backs each Health app feature; the family-level mapping is an inference from Apple's statement that Health is 'built with Apple Intelligence at its core' plus AFM 3 being the current generation (2026-06-08). The 2025 generation (AFM On-Device 2025, AFM Server 2025) is now superseded.",
  "stack": [
   {
    "l": "Generation",
    "v": "AFM 3 (June 2026), built with Google"
   },
   {
    "l": "On-device",
    "v": "AFM 3 Core (~3B dense) · AFM 3 Core Advanced (20B sparse, 1-4B active)"
   },
   {
    "l": "Server",
    "v": "AFM 3 Cloud · AFM 3 Cloud Pro (Private Cloud Compute)"
   },
   {
    "l": "Movement evals",
    "v": "On-device vision-based AI models"
   },
   {
    "l": "Privacy",
    "v": "PCC on NVIDIA GPUs in Google Cloud"
   }
  ],
  "citations": [
   {
    "title": "Introducing the Third Generation of Apple's Foundation Models",
    "url": "https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models",
    "date": "2026-06-08",
    "kind": "vendor",
    "quote": "At the heart of this architecture is our third generation of Apple Foundation Models (AFM), a family of five foundation models custom-built in collaboration with Google."
   },
   {
    "title": "AFM 3 - on-device models",
    "url": "https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models",
    "date": "2026-06-08",
    "kind": "vendor",
    "quote": "AFM 3 Core Advanced, our most powerful on-device model. It's natively multimodal, enabling helpful features like expressive voices and higher-accuracy dictation."
   },
   {
    "title": "AFM 3 - server models",
    "url": "https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models",
    "date": "2026-06-08",
    "kind": "vendor",
    "quote": "Our latest Apple Foundation Models also include three server-based models running on Private Cloud Compute, which ensures that user data is never stored or shared with anyone"
   },
   {
    "title": "Redesigned Health app expands language support | Apple Newsroom",
    "url": "https://www.apple.com/newsroom/2026/11/redesigned-health-app-expands-language-support/",
    "date": "2026-11-03",
    "kind": "vendor",
    "quote": "Built with Apple Intelligence at its core, the Health app dynamically adapts to an individual's health metrics across iPhone and iPad"
   },
   {
    "title": "Redesigned Health app - movement evaluations",
    "url": "https://www.apple.com/newsroom/2026/11/redesigned-health-app-expands-language-support/",
    "date": "2026-11-03",
    "kind": "vendor",
    "quote": "Powered by on-device vision-based AI models and developed with clinical experts, the experience runs entirely on device; no video is ever recorded, stored, or shared."
   },
   {
    "title": "Apple advances health and fitness capabilities using Apple Intelligence | Apple Newsroom",
    "url": "https://www.apple.com/newsroom/2026/09/apple-advances-health-and-fitness-capabilities-using-apple-intelligence/",
    "date": "2026-09-09",
    "kind": "vendor",
    "quote": "with iOS 27 and iPadOS 27, Apple Intelligence extends to the Health app."
   },
   {
    "title": "Bring an LLM provider to the Foundation Models framework - WWDC26",
    "url": "https://developer.apple.com/videos/play/wwdc2026/339/",
    "date": "2026-06-08",
    "kind": "vendor",
    "quote": "Private Cloud Compute brings you the model behind many Apple Intelligence features: now with reasoning, a 32K token context window, and the privacy guarantees you'd expect."
   }
  ],
  "alternatives": [
   {
    "model": "AFM On-Device (2025) / AFM Server (2025)",
    "note": "second-generation Apple Foundation Models, superseded by AFM 3",
    "url": "https://machinelearning.apple.com/research/apple-foundation-models-2025-updates",
    "date": "2025-06-09"
   },
   {
    "model": "ADM 3 Cloud (Image)",
    "note": "diffusion model in the AFM 3 family, for image generation rather than Health text",
    "url": "https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models",
    "date": "2026-06-08"
   }
  ]
 },
 {
  "tool": "Google Health / Health Coach",
  "vendor": "Google",
  "category": "Consumer health assistant",
  "model": "Gemini (version not disclosed for the Health Coach); Google AI Mode in Search uses the latest Gemini models; Personal Health Agent research prototype built on Gemini 2.0 models",
  "modelFamily": "Gemini",
  "confidence": "disclosed",
  "asOf": "2026-10-13",
  "userSelectable": false,
  "notes": "Google says repeatedly and only that the coach is 'built with Gemini' / 'grounded in Gemini models' - it never names a Gemini version for the consumer Health product, so the family is disclosed but the specific model is not. Google's Gemini app release notes (2026-10-13) introduce 'Gemini 4 Argon' as the current frontier model, with Gemini 3.x Pro/Flash still in the lineup, but there is no statement tying a version to Health Coach. The Health Coach is a Gemini-powered multi-agent system in Google's research lineage (data-science, domain-expert and health-coach agents plus an orchestrator), grounded via Google Health research, the SHARP safety/quality evaluation framework, and a Consumer Health Advisory Panel. The research prototype Personal Health Agent was published in Nature (Oct 2026) and is described as built on Gemini 2.0 models. Google also ships open-weight health models separately (MedGemma 1.5, MedASR) and Health Connect, which is a pure on-device data store with no AI model. No user-facing model picker exists in Google Health.",
  "conflict": "Google's public material names different Gemini versions for different health surfaces (Gemini 2.0 for the Personal Health Agent research prototype, 'latest Gemini models' for AI Mode, unspecified for Health Coach), and Google does not state which one serves the shipping Google Health app. Recorded as family-level 'Gemini' with version undisclosed rather than picking one.",
  "stack": [
   {
    "l": "Model",
    "v": "Gemini - version not disclosed"
   },
   {
    "l": "Architecture",
    "v": "Multi-agent (data science, domain expert, health coach + orchestrator)"
   },
   {
    "l": "Grounding",
    "v": "Google Health research + SHARP eval framework"
   },
   {
    "l": "Current frontier Gemini",
    "v": "Gemini 4 Argon (Oct 2026) - not linked to Health"
   },
   {
    "l": "Health Connect",
    "v": "On-device data store, no model"
   }
  ],
  "citations": [
   {
    "title": "Get started with the Google Health Coach - Google Health Help Center",
    "url": "https://support.google.com/googlehealth/answer/16961408?hl=en",
    "date": "",
    "kind": "vendor",
    "quote": "The Google Health Coach is a Google Health Premium feature, built with Gemini that helps you reach your health and wellness goals."
   },
   {
    "title": "Google Health Coach is now available to Premium users | Google Blog",
    "url": "https://blog.google/products-and-platforms/products/google-health/google-health-coach/",
    "date": "2026-05-07",
    "kind": "vendor",
    "quote": "we grounded the coach in Gemini models, powered by novel health research and established health and wellness principles"
   },
   {
    "title": "Introducing the Google Health app | Google Blog",
    "url": "https://blog.google/products-and-platforms/products/google-health/google-health-app/",
    "date": "2026-05-07",
    "kind": "vendor",
    "quote": "The entire Google Health app is elevated with the Google Health Coach built with Gemini."
   },
   {
    "title": "How we are building the personal health coach | Google Research",
    "url": "https://research.google/blog/how-we-are-building-the-personal-health-coach/",
    "date": "2025-10-27",
    "kind": "vendor",
    "quote": "The personal health coach is built with Gemini models to deliver personalized and adaptive coaching, grounded in science and informed by expert oversight."
   },
   {
    "title": "The anatomy of a personal health agent | Google Research",
    "url": "https://research.google/blog/the-anatomy-of-a-personal-health-agent/",
    "date": "2026-10-23",
    "kind": "vendor",
    "quote": "The DS agent builds on top of a base model (e.g., Gemini) and is enhanced by a two-stage data science module"
   },
   {
    "title": "Google's health AI agent tops Gemini but carries safety gaps | Becker's Hospital Review",
    "url": "https://www.beckershospitalreview.com/healthcare-information-technology/innovation/googles-health-ai-agent-tops-gemini-but-carries-safety-gaps-7-things-to-know/",
    "date": "2026-10-23",
    "kind": "press",
    "quote": "The system, called Personal Health Agent, uses three specialized agents built on Google's Gemini 2.0 models."
   },
   {
    "title": "Gemini Apps' release updates & improvements",
    "url": "https://gemini.google/release-notes/",
    "date": "2026-10-13",
    "kind": "vendor",
    "quote": "Introducing Gemini 4 Argon: our frontier model for complex tasks"
   },
   {
    "title": "Google AI Mode - a new way to search",
    "url": "https://search.google/ways-to-search/ai-mode/",
    "date": "",
    "kind": "vendor",
    "quote": "AI Mode uses the latest Gemini models, with advanced reasoning, thinking, and multimodal understanding to help with even your toughest questions."
   }
  ],
  "alternatives": [
   {
    "model": "Gemini 2.0 models",
    "note": "base models behind Google's Personal Health Agent research prototype (Nature, Oct 2026)",
    "url": "https://www.beckershospitalreview.com/healthcare-information-technology/innovation/googles-health-ai-agent-tops-gemini-but-carries-safety-gaps-7-things-to-know/",
    "date": "2026-10-23"
   },
   {
    "model": "Gemini 4 Argon",
    "note": "current frontier Gemini in the Gemini app as of 2026-10-13; not linked to Health",
    "url": "https://gemini.google/release-notes/",
    "date": "2026-10-13"
   }
  ]
 },
 {
  "tool": "MedGemma",
  "vendor": "Google",
  "category": "Open-weight medical foundation models (developer line)",
  "model": "MedGemma 2 (Dec 2026); previous latest MedGemma 1.5 4B (Jan 2026)",
  "modelFamily": "MedGemma (Gemma 3 backbone + SigLIP medical vision encoder); family also includes MedGemma 1 4B multimodal, 27B text-only, 27B multimodal",
  "confidence": "disclosed",
  "asOf": "2026-12-03",
  "userSelectable": false,
  "notes": "MedGemma 2, announced 2026-12-03, is now the latest release in the line; Google describes it as its most capable open model for health AI developers (detailed specs were not yet published on the Health AI Developer Foundations model pages consulted at sweep time). Before it, the latest was MedGemma 1.5 4B, released 2026-01-13 as the only 1.5 variant (4B multimodal instruction-tuned, google/medgemma-1.5-4b-it). It is built on Gemma 3 (decoder-only transformer) with a SigLIP image encoder pre-trained on de-identified medical images, and adds CT/MRI volume interpretation, whole-slide histopathology, longitudinal chest X-ray comparison, bounding-box anatomical localization, lab-report extraction and text-EHR understanding over MedGemma 1 4B. Weights are open (Hugging Face + Vertex AI Model Garden) under the Health AI Developer Foundations licence, run on a single GPU via transformers/vLLM or a custom serving container, and are explicitly positioned as 'starting points for developers to evaluate and adapt' - so MedGemma is a developer foundation, not a shipped Google clinical product. Google's own health AI runs on Gemini (Personal Health LLM is 'a version of the Gemini model fine-tuned for health'; AMIE is a research system), while MedGemma/TxGemma are the open-weight developer line. Model choice is the developer's: pick 4B vs 27B, multimodal vs text-only, pre-trained vs instruction-tuned, then fine-tune; Google requires validation for any use case.",
  "conflict": "Documentation lags the release: the HAI-DEF MedGemma landing page lists MedGemma 1.5 as 4B multimodal only, while the Hugging Face collection and GitHub README still describe only the MedGemma 1 lineup - the 27B variants were never refreshed to 1.5. A claim carried in the previous revision of this entry - that 'there is no MedGemma 2' - is no longer valid: Google announced MedGemma 2 on 2026-12-03. What has not changed is that Google's own health products run on Gemini (Personal Health LLM is a health-tuned Gemini; AMIE is a research system) while MedGemma remains the open developer line.",
  "stack": [
   {
    "l": "Latest release",
    "v": "MedGemma 2 (announced 2026-12-03); previously MedGemma 1.5 4B (Jan 2026)"
   },
   {
    "l": "Backbone",
    "v": "Gemma 3 + SigLIP medical vision encoder"
   },
   {
    "l": "Other sizes",
    "v": "27B text-only, 27B multimodal (MedGemma 1 only)"
   },
   {
    "l": "Weights",
    "v": "Open - Hugging Face, Vertex AI Model Garden"
   },
   {
    "l": "Deploy",
    "v": "Single GPU via transformers / vLLM"
   },
   {
    "l": "Positioning",
    "v": "Developer foundation, not a shipped Google product"
   }
  ],
  "citations": [
   {
    "title": "Introducing MedGemma 2: our most capable open model for health AI developers | Google",
    "url": "https://blog.google/innovation-and-ai/technology/health/medgemma-2/",
    "date": "2026-12-03",
    "kind": "vendor",
    "quote": "Introducing MedGemma 2: our most capable open model for health AI developers."
   },
   {
    "title": "Gemma releases (release log)",
    "url": "https://ai.google.dev/gemma/docs/releases",
    "date": "2026-01-13",
    "kind": "vendor",
    "quote": "Release of MedGemma 1.5 in 4B parameter size."
   },
   {
    "title": "MedGemma 1.5 model card | Health AI Developer Foundations",
    "url": "https://developers.google.com/health-ai-developer-foundations/medgemma/model-card",
    "date": "undated (accessed 2026-11-07)",
    "kind": "vendor",
    "quote": "MedGemma 1.5 4B is an updated version of the MedGemma 1 4B model."
   },
   {
    "title": "MedGemma 1.5 model card - vision encoder",
    "url": "https://developers.google.com/health-ai-developer-foundations/medgemma/model-card",
    "date": "undated (accessed 2026-11-07)",
    "kind": "vendor",
    "quote": "MedGemma utilizes a SigLIP image encoder that has been specifically pre-trained on a variety of de-identified medical data"
   },
   {
    "title": "Next generation medical image interpretation with MedGemma 1.5 and MedASR | Google Research",
    "url": "https://research.google/blog/next-generation-medical-image-interpretation-with-medgemma-15-and-medical-speech-to-text-with-medasr/",
    "date": "2026-01-13",
    "kind": "vendor",
    "quote": "HAI-DEF models like MedGemma are intended as starting points for developers to evaluate and adapt to their medical use cases, and they can be easily scaled on Google Cloud through Vertex AI."
   },
   {
    "title": "MedGemma | Health AI Developer Foundations",
    "url": "https://developers.google.com/health-ai-developer-foundations/medgemma",
    "date": "undated (accessed 2026-11-07)",
    "kind": "vendor",
    "quote": "MedGemma 1.5: 4B multimodal - MedGemma 1: 4B multimodal version and 27B text-only and multimodal versions."
   },
   {
    "title": "Health AI Developer Foundations - Shortcuts",
    "url": "https://developers.google.com/health-ai-developer-foundations/shortcuts",
    "date": "undated (accessed 2026-11-07)",
    "kind": "vendor",
    "quote": "MedGemma | Gemma 3 with MedSigLIP vision encoder | Yes (Hugging Face, Model Garden)"
   },
   {
    "title": "Health AI | Google AI (open weights vs Gemini products)",
    "url": "https://ai.google/health/",
    "date": "undated (accessed 2026-11-07)",
    "kind": "vendor",
    "quote": "Personal Health LLM (PH-LLM), a version of the Gemini model fine-tuned for health, aims to empower people to understand their health and wellness data"
   },
   {
    "title": "MedGemma is helping health providers deliver better care | Google",
    "url": "https://blog.google/innovation-and-ai/technology/health/medgemma-global-healthcare/",
    "date": "2026-09-23",
    "kind": "vendor",
    "quote": "MedGemma is a collection of AI models designed to help doctors and health workers around the world."
   }
  ],
  "alternatives": [
   {
    "model": "MedGemma 1 27B multimodal",
    "note": "largest variant (Jul 2025); only one trained on FHIR-based EHR data",
    "url": "https://research.google/blog/medgemma-our-most-capable-open-models-for-health-ai-development/",
    "date": "2025-07-09"
   },
   {
    "model": "MedGemma 1 27B text-only",
    "note": "medical text only, inference-compute optimised",
    "url": "https://huggingface.co/google/medgemma-27b-text-it",
    "date": "2025-09-16"
   },
   {
    "model": "MedGemma 1 4B multimodal",
    "note": "the model 1.5 updates",
    "url": "https://huggingface.co/google/medgemma-4b-it",
    "date": "2025-10-28"
   },
   {
    "model": "Gemini fine-tunes (PH-LLM, Med-Gemini)",
    "note": "what Google's own health products actually run; MedGemma is not disclosed as inside them",
    "url": "https://ai.google/health/",
    "date": "undated (accessed 2026-11-07)"
   }
  ]
 },
 {
  "tool": "Claude for Healthcare",
  "vendor": "Anthropic",
  "category": "General-purpose LLM with healthcare layer",
  "model": "Claude Opus 5.5 (Claude 5.5 family); Claude Fable 5.1 additionally available to HIPAA-ready BAA customers",
  "modelFamily": "Claude 5.5 (Opus 5.5, Sonnet 5.5, Haiku 5.5) and Mythos-class Claude Fable 5.1 / Claude Mythos 5.1",
  "confidence": "disclosed",
  "asOf": "2026-09-22",
  "userSelectable": true,
  "notes": "Claude for Healthcare (announced 2026-01-11) is not a separately trained medical model - Anthropic says the feature set 'build[s] on top of major recent improvements we've made to Claude's general intelligence' and named Claude Opus 4.5 as the model backing it at launch; today's live lineup is Claude Opus 5.5 (2026-09-22), Sonnet 5.5 and Haiku 5.5, with Claude Fable 5.1 (2026-08-31) as a 'Covered Model' reachable by HIPAA-ready Enterprise and API customers, and Mythos/Opus/Sonnet under the Life Sciences Verification Program for biology-heavy work (2026-09-17). The clinical capability comes from connectors (CMS Coverage Database, ICD-10, NPI Registry, PubMed; HealthEx, Function, Apple Health, Android Health Connect for patients; Medidata, ClinicalTrials.gov, ToolUniverse, bioRxiv/medRxiv, Open Targets, ChEMBL, Owkin, Benchling, 10x Genomics, BioRender, Synapse, Wiley) plus Agent Skills (FHIR development, sample prior-authorization review, clinical-trial protocol drafting) and the anthropics/healthcare plugin with hosted MCP servers (clinical-note-extract, fhir, fraud-detection, icd10-cm, procedure-coding, prior-auth) - i.e. RAG/grounded retrieval over payer and literature databases with citations. Model choice is user-selectable through the Claude model picker and API model IDs; patient health data is explicitly not used for training, but Covered Models (Fable 5/5.1) require 30-day retention so zero-data-retention orgs cannot use them. The most recent healthcare-specific step is athenahealth's athenaPatient MCP (2026-11-02) letting patients query their own records through Claude.",
  "conflict": "Anthropic's launch post (2026-01-11) states Claude Opus 4.5 powered the offering; Anthropic's current model docs say to start with Claude Opus 5.5 for most workloads, so the healthcare product almost certainly moved forward, but no Anthropic page pins the healthcare SKU to a specific model ID - 'Claude Opus 5.5' reflects the current default lineup, not a stated healthcare-specific model. Press at launch described 'models trained specifically for healthcare and life sciences tasks', but Anthropic's own wording is that it extends general-intelligence improvements, so any dedicated medical fine-tune is undisclosed.",
  "stack": [
   {
    "l": "Current default",
    "v": "Claude Opus 5.5 (Sep 2026)"
   },
   {
    "l": "HIPAA-eligible",
    "v": "Claude Fable 5.1 - Covered Model, 30-day retention"
   },
   {
    "l": "Other tiers",
    "v": "Sonnet 5.5, Haiku 5.5"
   },
   {
    "l": "Connectors",
    "v": "CMS Coverage, ICD-10, NPI, PubMed, Apple Health, MIMS"
   },
   {
    "l": "MCP servers",
    "v": "clinical-note-extract, fhir, icd10-cm, prior-auth"
   },
   {
    "l": "Privacy",
    "v": "Health data not used for training"
   }
  ],
  "citations": [
   {
    "title": "Advancing Claude in healthcare and the life sciences | Anthropic",
    "url": "https://www.anthropic.com/news/healthcare-life-sciences",
    "date": "2026-01-11",
    "kind": "vendor",
    "quote": "Here, Claude Opus 4.5, our latest model, represents a major forward step"
   },
   {
    "title": "Advancing Claude in healthcare - no medical-specific base model",
    "url": "https://www.anthropic.com/news/healthcare-life-sciences",
    "date": "2026-01-11",
    "kind": "vendor",
    "quote": "These features build on top of major recent improvements we've made to Claude's general intelligence."
   },
   {
    "title": "Advancing Claude in healthcare - patient data policy",
    "url": "https://www.anthropic.com/news/healthcare-life-sciences",
    "date": "2026-01-11",
    "kind": "vendor",
    "quote": "We do not use users' health data to train models."
   },
   {
    "title": "Models overview | Claude Platform docs",
    "url": "https://platform.claude.com/docs/en/models/overview",
    "date": "undated (accessed 2026-11-07)",
    "kind": "vendor",
    "quote": "If you're unsure which model to use, start with Claude Opus 5.5 for most workloads. Use Claude Fable 5.1 for demanding reasoning and long-horizon agentic work"
   },
   {
    "title": "Introducing Claude Opus 5.5 | Anthropic",
    "url": "https://www.anthropic.com/claude-opus-5-5",
    "date": "2026-09-22",
    "kind": "vendor",
    "quote": "We're introducing Claude Opus 5.5, the first model in our new Claude 5.5 family. It performs at the level of Claude Fable 5.1 on most work and costs 40% less to run than Opus 5."
   },
   {
    "title": "Covered Models | Claude Help Center",
    "url": "https://support.claude.com/en/articles/15425695-covered-models",
    "date": "undated (accessed 2026-11-07)",
    "kind": "vendor",
    "quote": "Covered Models, like Claude Fable 5, require 30-day data retention on every platform where they're offered, as part of our safety work"
   },
   {
    "title": "Covered Models under a BAA | Claude Help Center",
    "url": "https://support.claude.com/en/articles/15455031-covered-models-under-a-business-associate-agreement-baa",
    "date": "undated (accessed 2026-11-07)",
    "kind": "vendor",
    "quote": "For API workloads: use a HIPAA-ready API organization. This configuration operates with standard retention, so your applications can access Covered Models, including Claude Fable 5."
   },
   {
    "title": "Introducing the Life Sciences Verification Program | Anthropic",
    "url": "https://www.anthropic.com/news/life-sciences-verification-program",
    "date": "2026-09-17",
    "kind": "vendor",
    "quote": "gives life science professionals access to our Mythos, Opus, and Sonnet models with a refined set of safeguards more permissive for biology-related work"
   },
   {
    "title": "anthropics/healthcare - plugin, skills and hosted MCP servers",
    "url": "https://github.com/anthropics/healthcare/",
    "date": "2026-08-27",
    "kind": "vendor",
    "quote": "One plugin for healthcare work: skills for payer, provider, pharma, and general engineering, with hosted MCP servers connected."
   },
   {
    "title": "Healthcare | Claude by Anthropic (solution page)",
    "url": "https://claude.com/solutions/healthcare",
    "date": "undated (accessed 2026-11-07)",
    "kind": "vendor",
    "quote": "Claude is built on HIPAA-ready infrastructure with safety guardrails designed for healthcare. Answers can be traced back to the source, so you can verify before you act."
   },
   {
    "title": "Athenahealth launches server to connect patient records to Anthropic's Claude",
    "url": "https://www.healthcareitnews.com/news/athenahealth-launches-server-connect-patient-records-anthropics-claude",
    "date": "2026-11-03",
    "kind": "press",
    "quote": "The electronic health record vendor's server connects to the Claude LLM using the open standard Model Context Protocol."
   }
  ],
  "alternatives": [
   {
    "model": "Claude Opus 4.5",
    "note": "model named in Anthropic's Claude for Healthcare launch post",
    "url": "https://www.anthropic.com/news/healthcare-life-sciences",
    "date": "2026-01-11"
   },
   {
    "model": "Claude Opus 5",
    "note": "interim flagship before the 5.5 family",
    "url": "https://www.anthropic.com/news/claude-opus-5",
    "date": "2026-07-24"
   },
   {
    "model": "Claude Fable 5.1 / Fable 5",
    "note": "highest-capability models for healthcare BAA customers; 30-day retention, no ZDR",
    "url": "https://support.claude.com/en/articles/15425695-covered-models",
    "date": "2026-08-31"
   },
   {
    "model": "Claude Sonnet 5.5 / Haiku 5.5",
    "note": "speed and high-volume tiers for extraction, routing, latency-sensitive workloads",
    "url": "https://platform.claude.com/docs/en/models/overview",
    "date": "2026-09-22"
   }
  ]
 },
 {
  "tool": "Epic AI",
  "vendor": "Epic Systems",
  "category": "EHR vendor AI (Art, AI Charting, Emmie, Agent Factory)",
  "model": null,
  "modelFamily": "Multi-model via Microsoft Azure OpenAI + Epic's proprietary Cosmos foundation models",
  "confidence": "undisclosed",
  "asOf": "2026-06-23",
  "userSelectable": false,
  "notes": "Epic does not name the LLM behind Art, AI Charting, Emmie, Penny or Agent Factory. Its own public AI page still describes a HIPAA-compliant pipeline that 'incorporates state-of-the-art language models, like GPT-4', and its product timeline records 'Epic supports GPT-4' in 2025. By February 2026 an Epic spokesperson said Epic 'continue[s] to work with Microsoft on AI Charting and use[s] a variety of different models through the Microsoft Azure platform', and Epic's VP of R&D Corey Miller said Epic 'generally uses different models for different specialties and tasks, and accesses those through Microsoft's Azure platform' - so Epic routes across frontier models rather than committing to one, and AI Charting is a separate product from Microsoft's DAX/Dragon. Health systems do get some model selection in Agent Factory: builders pick the model inside the agent portion of a flow, with per-million-token costs passed through. One concrete datapoint from a health-system build-a-thon (WVU Medicine, June 2026): the build environment ran on a single model, OpenAI's ChatGPT 5.1, with others expected to follow. Epic's own foundation model line is Cosmos Curiosity (formerly CoMET), a family of generative medical models trained on 300M+ de-identified Cosmos records that predict future medical events - a medical-event model, not a general-purpose LLM. Epic's AI Charting uses Microsoft Dragon for transcription (on Haiku/Canto devices) but generates notes with its own models.",
  "conflict": "Epic's public AI marketing page still cites GPT-4, which is likely stale relative to a 2026 multi-model Azure stack (GPT-5.1 in the Agent Factory build environment as of June 2026; GPT-6.x available on Azure by late 2026). No Epic source names the model behind any specific shipped feature, so the current model per feature is recorded as undisclosed.",
  "stack": [
   {
    "l": "Models",
    "v": "Not named per feature - routed via Microsoft Azure"
   },
   {
    "l": "Architecture",
    "v": "'a variety of different models', different per specialty/task"
   },
   {
    "l": "Own models",
    "v": "Cosmos Curiosity (CoMET) - medical-event prediction"
   },
   {
    "l": "Transcription",
    "v": "Microsoft Dragon on Haiku/Canto devices"
   },
   {
    "l": "Agent Factory",
    "v": "Builder picks the model per agent; token cost passed through"
   }
  ],
  "citations": [
   {
    "title": "Artificial Intelligence | Epic",
    "url": "https://www.epic.com/software/ai/",
    "date": "",
    "kind": "vendor",
    "quote": "Our HIPAA-compliant pipeline effortlessly incorporates state-of-the-art language models, like GPT-4"
   },
   {
    "title": "Epic touts strong growth of AI features for docs, patients | Fierce Healthcare",
    "url": "https://www.fiercehealthcare.com/ai-and-machine-learning/epic-rolls-out-ai-charting-and-more-built-automation-clinicians-and",
    "date": "2026-02-05",
    "kind": "press",
    "quote": "AI models are advancing at a rapid pace; we continue to work with Microsoft on AI Charting and use a variety of different models through the Microsoft Azure platform"
   },
   {
    "title": "The Scribe That Launched a Thousand Takes | Health API Guy (quoting Epic VP of R&D Corey Miller)",
    "url": "https://healthapiguy.substack.com/p/the-scribe-that-launched-a-thousand",
    "date": "2026-02-05",
    "kind": "press",
    "quote": "Epic generally uses different models for different specialties and tasks, and accesses those through Microsoft's Azure platform"
   },
   {
    "title": "Epic Agent Factory token governance | healthsystemCIO",
    "url": "https://healthsystemcio.com/2026/06/23/epic-agent-factory-token-governance/",
    "date": "2026-06-23",
    "kind": "press",
    "quote": "the build environment ran on a single model, OpenAI's ChatGPT 5.1, with others expected to follow"
   },
   {
    "title": "The rise of AI-powered health prediction, featuring Epic's Curiosity | Epic",
    "url": "https://www.epic.com/epic/post/the-rise-of-ai-powered-health-prediction-featuring-epics-curiosity/",
    "date": "2026-03-06",
    "kind": "vendor",
    "quote": "Curiosity - a family of new generative AI models trained on deidentified records from more than 300 million patients in Cosmos - is designed to simulate future patient health outcomes"
   },
   {
    "title": "Microsoft and Epic Expand Strategic Collaboration with Integration of Azure OpenAI Service | Epic",
    "url": "https://www.epic.com/epic/post/microsoft-and-epic-expand-strategic-collaboration-with-integration-of-azure-openai-service/",
    "date": "2023-04-17",
    "kind": "vendor",
    "quote": "Microsoft and Epic announced they are developing and integrating generative AI into healthcare by combining the scale and power of Azure OpenAI Service"
   },
   {
    "title": "Developing and Deploying AI in Healthcare (Epic product timeline)",
    "url": "https://vendorservices.epic.com/Resources/OEC10",
    "date": "",
    "kind": "vendor",
    "quote": "Jan May 2025 Epic supports GPT-4"
   }
  ],
  "alternatives": [
   {
    "model": "OpenAI GPT-5.1 (ChatGPT 5.1)",
    "note": "single model used in an Epic Agent Factory build environment (WVU Medicine); developers pick the model per agent",
    "url": "https://healthsystemcio.com/2026/06/23/epic-agent-factory-token-governance/",
    "date": "2026-06-23"
   },
   {
    "model": "GPT-4",
    "note": "model named on Epic's public AI page and 2025 timeline (Azure OpenAI Service); likely superseded",
    "url": "https://www.epic.com/software/ai/",
    "date": "2025-05"
   },
   {
    "model": "Cosmos Curiosity (CoMET)",
    "note": "Epic's own generative medical-event foundation models trained on 300M+ de-identified Cosmos records",
    "url": "https://www.epic.com/epic/post/the-rise-of-ai-powered-health-prediction-featuring-epics-curiosity/",
    "date": "2026-03-06"
   },
   {
    "model": "Microsoft Dragon (DAX/Dragon Copilot)",
    "note": "used by Epic for ambient transcription; AI Charting is a separate product from DAX",
    "url": "https://healthapiguy.substack.com/p/the-scribe-that-launched-a-thousand",
    "date": "2026-02-05"
   }
  ]
 },
 {
  "tool": "Glass Health",
  "vendor": "Glass Health",
  "category": "Differential diagnosis + ambient scribe",
  "model": null,
  "modelFamily": "Proprietary - grounded in a physician-authored clinical guideline database rather than general model memory",
  "confidence": "undisclosed",
  "asOf": "2026-07-26",
  "userSelectable": null,
  "notes": "Glass Health's model is not named publicly, but the company is active: its ambient scribe plus real-time clinical decision support product ships from glass.health, with Glass 5.0 launched December 2025 and an evolving differential, suggested history questions and next steps surfaced live during the encounter. What is public is the architecture choice: rather than rely on a general-purpose model's memory, Glass wired its system to a database of clinical guidelines written and maintained by roughly 20 to 30 academic physicians working part time, in the manner of a medical journal. Its investor describes the company as using LLMs to generate differential diagnoses, clinical plans and documentation from patient data, but no model is named. The independent read is mixed: on four NEJM clinicopathologic conference cases Glass AI got 1 of 4, ChatGPT-4 got 0 of 4, and a rule-based diagnostic generator got 4 of 4, while the company's own scorecard claims far stronger numbers on a newer model and an undisclosed method.",
  "conflict": "Two things are in tension here. Glass Health's own scorecard reports much stronger results than the independent comparison, on what it describes as a newer model and an undisclosed method, so the performance claims cannot be checked against a known configuration. Separately, the old glasshealth.ai domain now resolves to Glass Medical AI, an unrelated University of Amsterdam oncology spin-out - a name collision that made Glass Health look defunct when it is not.",
  "stack": [
   {
    "l": "Model",
    "v": "Not disclosed - confirmed to use LLMs"
   },
   {
    "l": "Approach",
    "v": "Guideline database over general-model memory"
   },
   {
    "l": "Content",
    "v": "Clinical guidelines written by ~20-30 academic physicians"
   },
   {
    "l": "Product",
    "v": "Ambient scribe + live CDS + ranked differential diagnosis"
   },
   {
    "l": "Current",
    "v": "Glass 5.0 (Dec 2025); site is glass.health"
   },
   {
    "l": "Regulatory",
    "v": "No FDA clearance; founders say it does not need one"
   }
  ],
  "citations": [
   {
    "title": "Glass Health Documentation - Ambient Scribing & Clinical Decision Support",
    "url": "https://glass.health/documentation",
    "date": "undated (accessed 2026-11-07)",
    "kind": "vendor",
    "quote": "Glass is an AI ambient scribing and clinical decision support platform that enhances diagnostic accuracy, streamlines clinical workflows, and provides evidence-based medical guidance."
   },
   {
    "title": "Glass Health - Orange Collective portfolio",
    "url": "https://www.orangecollective.vc/portfolio/glass-health",
    "date": "undated (accessed 2026-11-07)",
    "kind": "press",
    "quote": "they use LLMs to generate differential diagnoses, clinical plans, and documentation from patient data."
   },
   {
    "title": "Glass Health: AI differential diagnosis, weighed - architecture",
    "url": "https://healthcarediscovery.ai/companies/glass-health/",
    "date": "2026-07-26",
    "kind": "press",
    "quote": "Rather than trust a general model's memory, Glass wired it to a database of clinical guidelines written and maintained by academic physicians, about 20 to 30 of them, working part time the way they would for a medical journal."
   },
   {
    "title": "Glass Health: AI differential diagnosis, weighed - benchmark caveat",
    "url": "https://healthcarediscovery.ai/companies/glass-health/",
    "date": "2026-07-26",
    "kind": "press",
    "quote": "The company's own scorecard reports far stronger numbers, on a newer model and an undisclosed method."
   },
   {
    "title": "Glass Health: AI differential diagnosis, weighed - NEJM case comparison",
    "url": "https://healthcarediscovery.ai/companies/glass-health/",
    "date": "2026-07-26",
    "kind": "press",
    "quote": "On four NEJM clinicopathologic conference cases, GLASS AI got 1 of 4, ChatGPT-4 got 0 of 4, a rule based diagnostic generator got 4 of 4."
   },
   {
    "title": "Glass Health Review 2026: AI Scribe + Diagnosis Support",
    "url": "https://medaidirectory.com/blog/glass-health-review-2026",
    "date": "2026-09-23",
    "kind": "press",
    "quote": "Glass Health Review 2026: AI Scribe + Diagnosis Support"
   },
   {
    "title": "Glass 5.0 is a real triumph - Dereck Paul, MD",
    "url": "https://www.linkedin.com/posts/dereckwpaul_glass-50-is-a-real-triumph-i-couldnt-be-activity-7407118429574549504-PbAC",
    "date": "2025-12-17",
    "kind": "vendor",
    "quote": "Glass will prechart, scribe, and document for you, all while providing state-of-the-art decision support."
   }
  ],
  "alternatives": [
   {
    "model": "ChatGPT-4",
    "note": "comparison point on four NEJM clinicopathologic cases (0 of 4)",
    "url": "https://healthcarediscovery.ai/companies/glass-health/",
    "date": "2026-07-26"
   }
  ]
 },
 {
  "tool": "UpDoc",
  "vendor": "UpDoc",
  "category": "FDA-cleared patient-facing clinical AI",
  "model": null,
  "modelFamily": "Patient-facing large language models - vendor does not name them",
  "confidence": "undisclosed",
  "asOf": "2026-06-25",
  "userSelectable": null,
  "notes": "UpDoc announced FDA 510(k) clearance (K253281) on June 25, 2026, describing it as the first FDA-cleared clinical AI platform built on patient-facing large language models - the LLM acts as a data-collection interface for a clinician-directed care plan covering insulin dosing instructions, safety protocols and non-emergency hypo/hyperglycemia handling, rather than making the clinical decision. The 510(k) summary names no foundation model. Independent analysis of the FDA submission notes the large language model 'does not appear to drive clinical decision-making but instead functions as an interface for collecting patient data', and that UpDoc's CEO has declined to disclose further detail on how the model operates within the platform, citing competitive reasons. UpDoc raised $18M in seed financing and is advised by former FDA commissioner Robert Califf.",
  "conflict": "UpDoc's own announcement calls the platform 'agentic AI' that 'acts where only physicians could', while a closer read of the 510(k) documents concludes the LLM is a data-collection interface rather than a decision maker. The clearance is the authoritative artefact; the marketing framing and the regulatory record do not match, and no model is named in either.",
  "stack": [
   {
    "l": "Model",
    "v": "Not disclosed - 'patient-facing large language models'"
   },
   {
    "l": "FDA",
    "v": "510(k) K253281, cleared Jun 25, 2026"
   },
   {
    "l": "LLM role",
    "v": "Patient data-collection interface, not decision maker"
   },
   {
    "l": "Indication",
    "v": "Type 2 diabetes care between visits"
   },
   {
    "l": "Funding",
    "v": "$18M seed"
   }
  ],
  "citations": [
   {
    "title": "UpDoc Debuts First FDA-Cleared Clinical AI Platform",
    "url": "https://www.prnewswire.com/news-releases/updoc-debuts-first-fda-cleared-clinical-ai-platform-built-for-real-time-patient-care-delivery-and-intelligent-care-coordination-302810065.html",
    "date": "2026-06-25",
    "kind": "vendor",
    "quote": "UpDoc Debuts First FDA-Cleared Clinical AI Platform Built for Real-Time Patient Care Delivery and Intelligent Care Coordination"
   },
   {
    "title": "510(k) Substantial Equivalence Determination Decision Summary - K253281 (UpDoc, Inc.)",
    "url": "https://www.accessdata.fda.gov/cdrh_docs/reviews/K253281.pdf",
    "date": "undated (FDA decision summary)",
    "kind": "vendor",
    "quote": "This includes insulin dosing instructions (type, starting and maximum doses, adjustment algorithm, and blood glucose targets) and safety protocols to address non-emergency hypoglycemia, hyperglycemia, and related symptoms."
   },
   {
    "title": "FDA-Cleared Clinical AI Platform Raises Questions About the Nature of the Decision Maker | ASCO AI",
    "url": "https://ascoai.org/articles/2026/07/fda-cleared-clinical-ai-platform-raises-questions-about-the-nature-of-the-decision-maker/",
    "date": "2026-07-09",
    "kind": "press",
    "quote": "Based on the FDA submission, the large language model does not appear to drive clinical decision-making but instead functions as an interface for collecting patient data."
   },
   {
    "title": "FDA-Cleared Clinical AI Platform Raises Questions - vendor declined to say more",
    "url": "https://ascoai.org/articles/2026/07/fda-cleared-clinical-ai-platform-raises-questions-about-the-nature-of-the-decision-maker/",
    "date": "2026-07-09",
    "kind": "press",
    "quote": "Health tech reporters have noted that the CEO has declined to disclose additional details about how the large language model operates within the platform, citing competitive reasons."
   },
   {
    "title": "What's UpDoc? The SaMD developer says it's the first FDA-cleared clinical AI platform",
    "url": "https://www.medicaldesignandoutsourcing.com/updoc-samd-agentic-ai-type-2-diabetes/",
    "date": "2026-06-26",
    "kind": "press",
    "quote": "UpDoc's prescription-only SaMD has FDA clearance for type 2 diabetes patients."
   },
   {
    "title": "UpDoc | A New Era of Clinical AI",
    "url": "https://updoc.ai/",
    "date": "undated (accessed 2026-11-07)",
    "kind": "vendor",
    "quote": "For the first time, agentic AI that acts where only physicians could"
   }
  ],
  "alternatives": []
 },
 {
 "tool": "ClinicalKey AI",
 "vendor": "Elsevier (RELX)",
 "category": "Clinical decision support / medical search",
 "model": "Not disclosed by Elsevier. Elsevier's own support documentation states ClinicalKey AI uses a retrieval-augmented generation system pairing multiple LLMs with search engines; third-party reporting names OpenAI and Anthropic among the model providers, hosted on AWS and Microsoft Azure under zero-retention contracts. No single model is named, and no per-answer model attribution is published.",
 "modelFamily": "Multi-LLM retrieval-augmented generation over Elsevier's licensed content corpus - multiple LLMs, none named by the vendor",
 "confidence": "reported",
 "asOf": "2026-12-04",
 "userSelectable": false,
 "notes": "ClinicalKey AI launched in March 2024 in partnership with OpenEvidence, built on OpenEvidence's own engine - OpenEvidence still hosts an announcement titled 'OpenEvidence powers Elsevier's ClinicalKey AI', and FierceHealthcare reported the launch 'in partnership with AI company OpenEvidence'. Elsevier ended that three-year partnership in November 2026 and shipped its own implementation. On 2026-11-16 Elsevier announced ClinicalKey AI can access a patient's entire medical record inside the EHR and evaluate treatment plans against its evidence corpus, with full-text from approximately 1,000 journals; Elsevier states it is used at more than 1,200 hospital sites worldwide. The patient-context capability is limited to US deployments. Elsevier's own support centre, last updated 2026-09-06, describes the architecture as 'a complex RAG (Retrieval Augmented Generation) system that pairs multiple LLMs with search engines' - confirming multiple models while naming none. Elsevier's CTO of Health Markets, Rhett Alden, said in December 2024 that the product is not 'a trained large language model with our data'. A third-party vendor profile states Elsevier names OpenAI and Anthropic among its model providers, hosted on AWS and Microsoft Azure under zero retention contracts. Content position: JAMA Network full-text and visuals (2026-10-07), American Diabetes Association guidelines and Diabetes Care (2026-12-03), ClinicalKey Nursing AI launched globally (2026-09-29), 'Ask AI' reaching more than 1,500 US hospital sites (2026-08-27). Commercially this is the clinical-grade AI workspace of RELX's Decision Support business, which RELX described on 2026-11-03 as performing strongly; Elsevier's STM segment was 28% of RELX revenue in H1 2026. For OpenEvidence the structural point is geographic: OpenEvidence withdrew from the EU and UK on 2026-04-28 over EU AI Act uncertainty, and ClinicalKey AI did not.",
 "conflict": "Elsevier never names a model, so 'OpenAI and Anthropic' is third-party reporting rather than a vendor statement, and the 'multiple LLMs' description is consistent with a rotating provider set rather than a fixed pair. Two further ambiguities: Elsevier's 2024-12 remark that ClinicalKey AI is not a fine-tuned LLM describes the retrieval architecture, not the foundation model, so it does not contradict the reported provider claim; and the widely repeated claim that ClinicalKey AI was built on OpenEvidence's engine describes the 2024 launch - after the November 2026 partnership ended, which model serves the current product is not disclosed. Third-party 'ClinicalKey AI vs OpenEvidence' comparison pages are not authoritative and are not used here.",
 "stack": [
  {
   "l": "Architecture",
   "v": "RAG - retrieval then multi-LLM synthesis"
  },
  {
   "l": "Models",
   "v": "Multiple LLMs, none named by vendor"
  },
  {
   "l": "Reported providers",
   "v": "OpenAI + Anthropic (third-party report)"
  },
  {
   "l": "Hosting",
   "v": "AWS + Microsoft Azure, zero-retention contracts"
  },
  {
   "l": "Content corpus",
   "v": "~1,000 journals full-text + books, guidelines"
  },
  {
   "l": "Point of care",
   "v": "EHR + API enabled (patient context, US only)"
  },
  {
   "l": "Originally built on",
   "v": "OpenEvidence engine (2024 launch)"
  }
 ],
 "citations": [
  {
   "title": "Which large language models (LLMs) does ClinicalKey use? | ClinicalKey AI Support Center",
   "url": "https://www.elsevier.support/clinicalkeyai/answer/which-large-language-models-does-clinicalkey-use",
   "date": "2026-09-06",
   "kind": "vendor",
   "quote": "ClinicalKey AI uses a complex RAG (Retrieval Augmented Generation) system that pairs multiple LLMs with search engines that first retrieve content and documents relevant to the user's question."
  },
  {
   "title": "Elsevier's ClinicalKey AI combines world-leading content and patient-specific information to set a new standard in clinical decision support",
   "url": "https://www.prnewswire.com/news-releases/elseviers-clinicalkey-ai-combines-world-leading-content-and-patient-specific-information-to-set-a-new-standard-in-clinical-decision-support-302940255.html",
   "date": "2026-11-16",
   "kind": "vendor",
   "quote": "Used in more than 1,200 hospital sites across the world"
  },
  {
   "title": "Elsevier's ClinicalKey AI combines world-leading content and patient-specific information to set a new standard in clinical decision support",
   "url": "https://www.prnewswire.com/news-releases/elseviers-clinicalkey-ai-combines-world-leading-content-and-patient-specific-information-to-set-a-new-standard-in-clinical-decision-support-302940255.html",
   "date": "2026-11-16",
   "kind": "vendor",
   "quote": "ClinicalKey AI offers integration of point-of-care AI, market-leading content and the patient's medical record across different EHR platforms"
  },
  {
   "title": "Elsevier Brings Patient Record Context Into ClinicalKey AI",
   "url": "https://www.unite.ai/elsevier-brings-patient-record-context-into-clinicalkey-ai/",
   "date": "2026-11-16",
   "kind": "press",
   "quote": "The patient-context feature is currently limited to United States deployments."
  },
  {
   "title": "ClinicalKey AI: capabilities and pricing | AI Health Index",
   "url": "https://aihealthindex.io/vendors/clinicalkey-ai",
   "date": "undated (accessed 2026-12-04)",
   "kind": "third-party",
   "quote": "Elsevier names OpenAI and Anthropic among its model providers, hosted on AWS and Microsoft Azure under zero retention contracts."
  },
  {
   "title": "Elsevier Health unveils conversational clinical decision support",
   "url": "https://www.fiercehealthcare.com/ai-and-machine-learning/elsevier-health-unveils-ai-driven-clinical-decision-support-too",
   "date": "2024-03-01",
   "kind": "press",
   "quote": "Elsevier Health has launched an generative AI-driven version of its flagship clinical decision support tool, ClinicalKey, in partnership with AI company OpenEvidence."
  },
  {
   "title": "Elsevier and the American Diabetes Association team up to deliver latest guidelines for ClinicalKey AI",
   "url": "https://www.prnewswire.com/news-releases/elsevier-and-the-american-diabetes-association-team-up-to-deliver-latest-guidelines-for-clinicalkey-ai-302953884.html",
   "date": "2026-12-03",
   "kind": "vendor",
   "quote": "The content agreement brings information from prestigious journals such as Diabetes Care, standards of care, handbooks and algorithms"
  },
  {
   "title": "Elsevier and JAMA Network sign strategic content agreement for ClinicalKey AI",
   "url": "https://www.prnewswire.com/news-releases/elsevier-and-jama-network-sign-strategic-content-agreement-for-clinicalkey-ai-302899585.html",
   "date": "2026-10-07",
   "kind": "vendor",
   "quote": "Full-text content and visuals from the JAMA Network will inform answers delivered through ClinicalKey AI"
  }
 ],
 "alternatives": []
}
];
