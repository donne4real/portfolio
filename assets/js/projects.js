/* ============================================================
   Portfolio data — single source of truth for leyeajibola.com
   Every link is verified live; every metric is measured.
   Supports dual reading modes:
     - Technical (default, optimized for AI/ML hiring managers)
     - Plain English (accessible non-technical descriptions)

   VERIFIED 7 Dec 2026 against live Cloudflare, Streamlit, App Store & Play apps.
   ============================================================ */

const CATEGORIES = [
  { id: "all",          label: "All projects" },
  { id: "ai",           label: "AI & ML" },
  { id: "faith",        label: "African Languages & Faith" },
  { id: "finance",      label: "Finance & Markets" },
  { id: "learning",     label: "Education & Media" },
  { id: "productivity", label: "Productivity & Tools" },
  { id: "health",       label: "Healthcare" }
];

const FLAGSHIP = {
  title: "Aso Oke",
  status: "Ships 13 Dec 2026",
  subtitleTech: "Yorùbá ASR & NMT · Solo, built in public on a $400 budget",
  subtitlePlain: "Yorùbá speech-to-text & translation · Solo, built in public on a $400 budget",
  summaryTech: [
    "Built end-to-end against pre-registered evaluation gates: a Unicode NFD diacritic normalizer (preserving tonal orthography like <code>ẹ</code> vs <code>e</code>, validated on 200 sentences), a licence-audited dataset pipeline, and documented kill criteria written <em>before</em> training began.",
    "The decisive engineering result was a disciplined reversal. An 8-epoch LoRA fine-tune of Whisper large-v3 reached <strong>61.4% WER</strong> — improving over Whisper's <strong>92.6%</strong> zero-shot baseline, yet still missing the pre-registered pass gate. Meta's Apache-2.0 <code>omniASR_LLM_1B</code> hit <strong>32.0% WER</strong> zero-shot on FLEURS test (817 clips) and <strong>27.7% WER</strong> on unseen community speakers, so I shipped it over my own fine-tune and logged the full tradeoff.",
    "For translation, I trained my own MAFAND LoRA adapter, then measured it against two off-the-shelf models and <strong>retired it</strong> — it added almost nothing measurable. The translator became Meta's NLLB-200 3.3B, used as released: <strong>41.6 mean chrF</strong> (tone marks ignored) on the project's own 100 sentences, <strong>0.84s / 1.35s p95</strong> on Hugging Face ZeroGPU (inside the 3-second gate), with a 52-entry proper-noun glossary. Google Translate is still stronger on the same sentences, so the app says so on its face rather than hiding the gap."
  ],
  summaryPlain: [
    "I measured the starting point first, then built against it: a text-cleaning tool that keeps Yorùbá tone marks intact (where <code>ẹ</code> and <code>e</code> are different letters, checked on 200 real sentences), a data pipeline where every source was checked for commercial licence rights before use, and a pass mark written down <em>before</em> any result existed.",
    "The most important outcome is the one that didn't go to plan. I trained the industry-standard speech model myself across eight rounds, and it still got <strong>61.4% of words wrong</strong> — missing the pass mark I'd set. A different open-licence model, used out of the box, reached <strong>32.0%</strong> (and <strong>27.7%</strong> on voices it had never heard). I shipped it instead of my own fine-tuned model and documented why.",
    "For translation, I trained my own adapter, measured it against the off-the-shelf models, and threw it away because it barely improved on them. The model that ships answers 95% of requests in <strong>0.84–1.35 seconds</strong> — inside the bar I set — and a blind reader judged <strong>68 of 100 sentences</strong> fine, against Google's 89 on the same sentences. So the translator launches with an honest, visible disclaimer instead of pretending to be finished."
  ],
  factsTech: [
    ["32.0% WER", "FLEURS Yorùbá test (817 clips) vs 92.6% Whisper large-v3 baseline (−60.6 pts)"],
    ["27.7% WER", "Unseen holdout speakers on 20-speaker community eval set"],
    ["32.8% WER", "Women's voices (measured separately after finding FLEURS val/test are 100% male)"],
    ["0.84s / 1.35s", "p95 ZeroGPU inference latency (yo→en / en→yo) — inside the 3s gate"],
    ["41.6 chrF", "Mean chrF, tone marks ignored, on the project's own 100 sentences — Google Translate is still ahead, and the app says so"]
  ],
  factsPlain: [
    ["32.0%", "Words wrong on an 817-clip test set — down 60.6 points from 92.6% for the best prior tool"],
    ["27.7%", "Words wrong on speakers the model had never heard before"],
    ["32.8%", "Words wrong on women's voices — measured separately because the standard benchmark is 100% male"],
    ["0.84s / 1.35s", "Response time for 95% of translation requests (Yorùbá→English / English→Yorùbá) — inside the bar I set"],
    ["68 of 100", "Sentences a blind reader judged fine — Google Translate scores 89 on the same sentences, so the app says so"]
  ],
  benchmarks: [
    { label: "Whisper large-v3 (zero-shot baseline)", value: 92.6, tone: "bad",  note: "Baseline" },
    { label: "Whisper large-v3 + 8-epoch LoRA",       value: 61.4, tone: "warn", note: "Missed gate" },
    { label: "omniASR_LLM_1B (women's voices)",       value: 32.8, tone: "good", note: "Community eval" },
    { label: "omniASR_LLM_1B (FLEURS test, 817)",     value: 32.0, tone: "ship", note: "Shipped" },
    { label: "omniASR_LLM_1B (unseen speakers)",      value: 27.7, tone: "ship", note: "Holdout" }
  ],
  stack: [
    "Python", "PyTorch", "LoRA / PEFT", "omniASR_LLM_1B", "NLLB-200 3.3B",
    "Whisper large-v3", "Gradio 5", "HF ZeroGPU", "W&B", "Unicode NFD"
  ],
  discipline: [
    "Pre-registered pass gates & kill criteria written before training",
    "Commercial licence audit on every model & dataset in Week 1",
    "Gender-balanced & unseen-speaker community validation",
    "Public decision log & honest model cards"
  ],
  proofTabs: [
    {
      id: "wer",
      label: "Speech WER Gate",
      kicker: "FLEURS Yorùbá test split · n = 817 clips",
      summary: "An 8-epoch Whisper LoRA cut errors by 31.2 pts yet still missed the pre-registered ship gate — so zero-shot omniASR_LLM_1B (Apache 2.0) shipped instead.",
      cards: [
        { tag: "Baseline",    tone: "bad",  title: "Whisper large-v3",        metric: "92.6% WER", note: "Zero-shot off-the-shelf — functionally unusable on Yorùbá." },
        { tag: "Rejected",    tone: "warn", title: "Whisper v3 + 8-ep LoRA",  metric: "61.4% WER", note: "−31.2 pts gain, still failed pre-registered pass mark." },
        { tag: "Shipped",     tone: "ship", title: "omniASR_LLM_1B",          metric: "32.0% WER", note: "Zero-shot Apache 2.0 (−60.6 pts vs baseline)." }
      ]
    },
    {
      id: "tonal",
      label: "Subgroup & Tonal Audit",
      kicker: "Why public benchmarks + naive text normalization mislead",
      summary: "Auditing FLEURS revealed val/test splits are 100% male. A 20-speaker community eval verified generalization (27.7% unseen speakers, 32.8% women's voices), paired with Unicode NFD normalization.",
      sample: {
        source: "Real MAFAND corpus sample (corpus/v1.0-text-final.jsonl)",
        yoruba: "Mò ń fagi lé ètò náà.",
        english: "\"I'm cancelling the show.\"",
        stripped: "Mo n fagi le eto naa.",
        why: "Stripping tone & subdot marks collapses distinct Yorùbá words (e.g. ọ/o, ẹ/e, ṣ/s). Aso Oke enforces Unicode NFD normalization validated on 200 real sentences."
      }
    },
    {
      id: "latency",
      label: "Translation: Speed Passed, Quality Didn't",
      kicker: "NLLB-200 3.3B · ZeroGPU beam 5 · one blind reader, 100 sentences",
      summary: "A fair head-to-head retired my own MAFAND LoRA adapter — it added almost nothing measurable. The shipped model passes the 3-second speed gate (0.84s / 1.35s p95) and scores 41.6 mean chrF (tone marks ignored), but Google Translate is still ahead on the same 100 sentences, so the app ships with an explicit disclaimer.",
      cards: [
        { tag: "Speed gate",  tone: "ship", title: "Inside the 3s gate",    metric: "0.84s / 1.35s p95", note: "ZeroGPU, beam 5, both directions." },
        { tag: "Quality",      tone: "warn", title: "Blind human read",     metric: "41.6 mean chrF",    note: "Own 100 sentences, tone marks ignored, vs a native speaker's translations." },
        { tag: "Honest gap",   tone: "bad",  title: "Google is ahead",      metric: "68 vs 89 of 100",  note: "Same sentences, same reader — the app's disclaimer says so." }
      ]
    }
  ],
  links: [
    { label: "View repository", href: "https://github.com/donne4real/aso-oke", primary: true },
    { label: "Read decision log", href: "notes/aso-oke-decision-log.html" },
    { label: "Project documents", href: "https://github.com/donne4real/aso-oke/blob/main/docs/README.md", external: true },
    { label: "Retired LoRA adapter", href: "https://huggingface.co/donne4real/aso-oke-madlad-lora", external: true }
  ]
};

const PROJECTS = [
  /* ---------- AI & ML ---------- */
  {
    id: "naija-news",
    category: "ai",
    title: "Naija News Digest",
    kind: "Automated multi-LLM RSS pipeline",
    status: "live",
    featured: true,
    preview: "assets/previews/naija-news.webp",
    descTech: "Daily automated Nigerian news aggregator: ingests multi-outlet RSS feeds, deduplicates and ranks stories, summarizes via Claude Haiku with Gemini + 8-provider fallback, and deploys static HTML, JSON, search index, archive and RSS via GitHub Actions to Cloudflare Pages.",
    descPlain: "An automated daily Nigerian news briefing. It gathers stories from major outlets, removes duplicates, writes concise AI summaries with automatic backup models, and publishes a fast searchable archive every morning.",
    architecture: {
      problem: "Manual news scanning across fragmented Nigerian outlets produces noisy duplicates and inconsistent coverage.",
      constraints: "Zero always-on server budget; must survive individual LLM provider outages or rate limits.",
      tradeoff: "Pre-generates static HTML/JSON/RSS daily in GitHub Actions with an 8-provider LLM fallback chain + RSS-snippet degradation instead of running a live backend.",
      outcome: "Sub-100ms global Cloudflare Pages loads, live FX ticker, searchable archive and automated pytest CI."
    },
    tags: ["Python", "Claude API", "Gemini", "GitHub Actions", "Cloudflare Pages", "pytest"],
    metrics: [
      ["LLM pipeline", "Claude + Gemini fallback"],
      ["Outputs", "HTML, JSON, search & RSS"],
      ["Publishing", "Automated daily CI"]
    ],
    links: [
      { label: "Live", href: "https://news.leyesapps.com", external: true },
      { label: "Repository", href: "https://github.com/donne4real/naija-news" }
    ]
  },
  {
    id: "sermon-listener",
    category: "ai",
    title: "Sermon Listener",
    kind: "Real-time browser ASR + Claude synthesis",
    status: "live",
    featured: true,
    preview: "assets/previews/sermons.webp",
    descTech: "Streams live browser Web Speech API transcription with real-time regex scripture extraction, then sends text to Claude via Cloudflare Workers to generate structured summaries, main points and passage indices. Raw audio never leaves the device.",
    descPlain: "Press start and it transcribes a live sermon right in your browser, spots Bible verses as they are spoken, and uses AI to generate a clean summary and passage list — without ever uploading your audio.",
    architecture: {
      problem: "Streaming hour-long church audio to cloud speech APIs is expensive, fragile on church Wi-Fi, and raises privacy concerns.",
      constraints: "Must run on mobile browsers with zero audio upload and survive tab backgrounding.",
      tradeoff: "Runs Web Speech API transcription + regex verse detection entirely on-device, sending only compact text to Claude via a stateless Cloudflare Worker.",
      outcome: "Zero audio egress, instant live verse tagging, accent selector + mic boost, and local sermon history."
    },
    tags: ["React", "Vite", "SpeechRecognition", "Claude API", "Cloudflare Workers"],
    metrics: [
      ["Audio upload", "Zero (in-browser ASR)"],
      ["Verse detection", "Live regex extraction"],
      ["Backend", "Cloudflare Workers"]
    ],
    links: [
      { label: "Live", href: "https://sermons.leyesapps.com", external: true },
      { label: "Repository", href: "https://github.com/donne4real/sermon-listener" }
    ]
  },
  {
    id: "datainsight",
    category: "ai",
    title: "DataInsight (ExcelAI)",
    kind: "100% local-LLM spreadsheet analyst",
    status: "built",
    statusLabel: "Local app",
    descTech: "On-device Streamlit/Plotly + local-LLM workbench for multi-sheet Excel & CSV analysis: automated profiling, interactive charts, and natural-language Q&A with zero external API calls or cloud data egress.",
    descPlain: "Ask questions about your spreadsheets in plain English. The AI runs entirely on your own computer, so your files never leave your machine — no API key, no subscription, no cloud bill.",
    tags: ["Python", "Streamlit", "Plotly", "Local LLM", "Offline"],
    metrics: [
      ["Execution", "100% on-device"],
      ["Cloud egress", "None"],
      ["Inputs", "Multi-sheet Excel & CSV"]
    ],
    links: [
      { label: "Repository", href: "https://github.com/donne4real/datainsight" }
    ]
  },
  {
    id: "databricks-workshops",
    category: "ai",
    title: "Databricks Agentic & GenAI Labs",
    kind: "RAG, Mosaic AI & MLflow evaluation",
    status: "built",
    statusLabel: "4 workshops",
    descTech: "Four reproducible Databricks notebooks covering RAG with Agent Bricks, Mosaic AI Agent Framework orchestration, quantitative GenAI evaluation harnesses, and MLflow production monitoring.",
    descPlain: "Four hands-on workspaces covering how to build, test and monitor AI agents end to end — written so an engineer can follow them step by step and leave with a working system.",
    tags: ["Databricks", "Mosaic AI", "RAG", "MLflow", "Evaluation"],
    metrics: [
      ["Lab modules", "4 end-to-end"],
      ["Lifecycle", "Build, evaluate, monitor"]
    ],
    links: []
  },

  /* ---------- AFRICAN LANGUAGES & FAITH ---------- */
  {
    id: "bible-app",
    category: "faith",
    title: "Bible in African Languages",
    kind: "Offline-first iOS, Android & web app",
    status: "live",
    featured: true,
    preview: "assets/previews/bible.webp",
    descTech: "React 19 + TypeScript + Capacitor v2.4.3 app live on iOS App Store, Google Play & Web — bundling 19 of 22 translations offline (Yorùbá, Igbo, Hausa, Twi, Pidgin, Swahili, Amharic, Arabic RTL & more), 4-way interlinear view, Cloudflare Workers + D1 sync, and 45 automated Jest tests.",
    descPlain: "Read the Bible in 22 African and world languages — 19 of them with no internet connection at all. Live on iOS App Store, Google Play and Web with side-by-side comparison, 4 reading plans, WhatsApp share cards, and zero user tracking.",
    architecture: {
      problem: "African-language Bible apps frequently require constant connectivity, bloat device storage, or monetize via invasive trackers.",
      constraints: "Must run offline across iOS, low-end Android phones and Web while supporting 22 translations (including Arabic RTL) and optional cross-device sync.",
      tradeoff: "Bundles 19 public-domain JSON corpora with an LRU chapter cache on-device via Capacitor; keeps licensed APIs + Cloudflare D1 JWT/PBKDF2 sync strictly opt-in.",
      outcome: "Shipped v2.4.3 live on Apple App Store, Google Play (50+ downloads) & Web — zero data collection, 45 passing Jest tests and instant offline chapter switching."
    },
    tags: ["React", "TypeScript", "Tailwind", "Cloudflare Workers", "Cloudflare D1", "Capacitor", "iOS", "Jest"],
    metrics: [
      ["Platforms", "iOS, Android & Web"],
      ["Translations", "22 (19 offline)"],
      ["Automated tests", "45 passing"]
    ],
    links: [
      { label: "Web app", href: "https://bible.leyesapps.com", external: true },
      { label: "App Store (iOS)", href: "https://apps.apple.com/us/app/bible-in-african-languages/id6837424423", external: true },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.wordupafrica.biblereader", external: true },
      { label: "Store page", href: "https://wordup.leyesapps.com", external: true },
      { label: "Repository", href: "https://github.com/donne4real/bible-app" }
    ]
  },
  {
    id: "bible-verse-detector",
    category: "faith",
    title: "Bible Verse Detector",
    kind: "OCR & text scripture recognizer",
    status: "live",
    descTech: "React + TypeScript web app (Cloudflare Pages CI) with Android companion that extracts and resolves book, chapter and verse references from pasted text or photographed pages.",
    descPlain: "Paste a passage or photograph a page and it identifies the exact Bible verse — book, chapter and verse. Runs on the web and as an Android companion app.",
    tags: ["React", "TypeScript", "Vite", "OCR", "Cloudflare Pages"],
    metrics: [
      ["Inputs", "Text & images"],
      ["Platforms", "Web & Android"]
    ],
    links: [
      { label: "Live", href: "https://verses.leyesapps.com", external: true },
      { label: "Repository", href: "https://github.com/donne4real/bible-verse-detector-web" }
    ]
  },
  {
    id: "sermon-gate",
    category: "faith",
    title: "Sermon Gate",
    kind: "Edge-authenticated private podcast feed",
    status: "built",
    statusLabel: "Private · 48 tests",
    descTech: "Zero-dependency Cloudflare Workers + KV + R2 access gate turning a church sermon archive into a Pocket Casts-compatible members-only RSS podcast feed with URL-key auth and 48 automated Node & Playwright CI tests.",
    descPlain: "Turns a church sermon archive into a private, members-only podcast feed that works in Pocket Casts — with no external database and 48 automated checks protecting every release.",
    tags: ["Cloudflare Workers", "KV", "R2", "Playwright", "CI/CD"],
    metrics: [
      ["Automated tests", "48 (Node + Playwright)"],
      ["External DB deps", "Zero (KV + R2)"]
    ],
    links: []
  },

  /* ---------- FINANCE & MARKETS ---------- */
  {
    id: "marketsage-unified",
    category: "finance",
    title: "MarketSage Unified",
    kind: "Consolidated quant finance & AI platform",
    status: "live",
    featured: true,
    descTech: "Consolidated 11 legacy finance tools into one modular Python/Streamlit platform: 45 scoring models across stocks, ETFs, mutual funds & 100-baggers, multi-source API fallback with 24h SQLite cache, SEC EDGAR 10-K/10-Q parsing, DCF/DRIP, VaR/CVaR risk analytics, multi-LLM synthesis (with offline quant fallback) and 33 pytest tests.",
    descPlain: "One unified investing workbench replacing 11 older prototypes. Combines 45 scoring models, interactive technical charts, valuation calculators, portfolio risk stress tests, SEC filings and AI research briefs — backed by 33 automated tests.",
    architecture: {
      problem: "11 overlapping finance prototypes duplicated API clients, caching and scoring logic across 8 repos.",
      constraints: "Free market APIs rate-limit rapidly; users may run without paid LLM keys.",
      tradeoff: "Decoupled pure-Python core/ from Streamlit UI, backed by a 4-source fallback chain + 24h SQLite TTL cache and deterministic offline quant brief fallback.",
      outcome: "11 tools consolidated into 1 tested codebase (45 models, 33 pytest tests in CI) with custom domain redirect."
    },
    tags: ["Python", "Streamlit", "Plotly", "SQLite", "SEC EDGAR", "Multi-LLM", "pytest"],
    metrics: [
      ["Investment models", "45 across 4 asset classes"],
      ["Consolidation", "11 legacy apps → 1"],
      ["Automated tests", "33 pytest passing"]
    ],
    links: [
      { label: "Live", href: "https://marketsage.leyesapps.com", external: true },
      { label: "Repository", href: "https://github.com/donne4real/MarketSage-Unified" }
    ]
  },
  {
    id: "catalyst-radar",
    category: "finance",
    title: "Catalyst Radar",
    kind: "US equities catalyst scanner, trading cockpit & walk-forward backtester",
    status: "live",
    featured: true,
    descTech: "Event-first US equities catalyst scanner covering all ~6,000+ listed US stocks via an SEC EDGAR EFTS firehose (8-K/Exhibit 99.1 earnings press releases, Form 4 open-market insider buys with issuer-CIK guard, Schedule 13D activists, S-3/424B5/424B3/S-1 dilution alerts), GlobeNewswire & FDA primary wires, S&P 100 core + S&P 400 MidCap news, and a custom personal watchlist. Applies deterministic upstream pre-LLM noise triage before Gemini + Qwen 2.5 7B (HF ZeroGPU ablation) extraction behind two guards, enforces a small-cap/biotech liquidity floor ($3 / $2M avg dollar vol / $150M cap) and hard offering veto, joins OHLCV structure and ATR-relative live pre-market/after-hours gap guards, runs Stage-2 Gemini Deep Catalyst Briefs (Grade A/B/C) on shortlisted setups, and renders Plain-English Buy/Wait/Avoid verdicts inside a browser-private Personal Trading Cockpit (localStorage Position Sizer, My Holdings Risk Alerts, Cap-Tier/Signal filters, Sector Concentration Warnings, and ntfy/Discord/Telegram push alerts). Simulated Paper-Trade Ledger tracks 76 trades (56 closed, +57.3 bps avg net excess vs SPY, segmented by cap tier & signal source); 22-year held-out backtest publishes both the 1-day null (+6.0 bps, p = 0.214) and 5-day SYS-SELECTIVE GBDT abstention result (+30.0 bps net of 10 bps slippage, block-permutation p = 0.031). 349 pytest tests including synthetic power checks.",
    descPlain: "Every trading morning it scans the entire US stock market — official SEC filings, insider buys, activist stakes, share-dilution alerts, press-release wires, and S&P 100/400 news — strips out clickbait and recaps, checks each stock's price trend, liquidity, and live pre-market move, and gives every card a plain-English Buy, Wait, or Stay Away verdict with a private browser-only position sizer and holdings risk alerts. It also tracks its own calls in a simulated paper-trade ledger and tests itself over seven held-out years against five simpler strategies — publishing both the one-day null and the modest five-day selective edge transparently.",
    architecture: {
      problem: "News dumps flood traders with mega-cap recaps and small-cap dilution traps without price structure, liquidity checks, clear Buy/Wait/Avoid verdicts, or honest measurement against baselines and trading costs.",
      constraints: "Zero server budget and free-only keyless sources (SEC EFTS firehose, GlobeNewswire/FDA RSS, Google News RSS, Yahoo chart/live quotes); upstream pre-LLM triage + on-demand OHLCV fetches keep full US market coverage under 12 minutes in CI on free-tier Gemini; private position sizing & holdings stay 100% in browser localStorage.",
      tradeoff: "Strict zero-lookahead separation: the 22-year backtest fits and tunes abstention thresholds on 2004–2019 (chronological 75/25 inner split) and reports on 2020–2026 net of 10 bps slippage; live setups enforce a $3/$2M/$150M floor, auto-halve sizing (0.5×) in Defensive SPY regimes or >10% ATR biotechs, and log every fill in a committed Paper-Trade Ledger segmented by cap tier and signal source.",
      outcome: "169+ active tickers across Mega/Mid/Small-Cap Discovery, 35,982+ 8-K filings, live Form 4 insider buys & 184+ dilution alerts, 8/8 Stage-2 Deep Catalyst Briefs, 56 closed paper trades (+57.3 bps avg net excess vs SPY), and a 5-day selective backtest edge (+30.0 bps net, block p = 0.031) beside the 1-day null (+6.0 bps, p = 0.214). Mon–Fri CI deploys 7 JSON feeds + on-site user guide to radar.leyesapps.com."
    },
    tags: ["Python", "LLM Extraction", "SEC EDGAR", "GBDT / NumPy", "Backtesting", "Cloudflare Pages", "GitHub Actions", "pytest"],
    metrics: [
      ["Market coverage", "US-wide SEC firehose + S&P 100/400 + wires"],
      ["5-day selective test", "+30.0 bps net (block p = 0.031, 27% days)"],
      ["1-day test", "+6.0 bps (p = 0.214 — still a null)"],
      ["Paper-trade ledger", "56 closed · +57.3 bps avg vs SPY"],
      ["Automated tests", "349 pytest tests (incl. power checks)"]
    ],
    links: [
      { label: "Live", href: "https://radar.leyesapps.com", external: true },
      { label: "User Guide", href: "https://github.com/donne4real/catalyst-radar/blob/main/USER-GUIDE.md" },
      { label: "Repository", href: "https://github.com/donne4real/catalyst-radar" }
    ]
  },
  {
    id: "ngx-tracker",
    category: "finance",
    title: "NGX Tracker",
    kind: "Automated Nigerian Exchange data pipeline",
    status: "private",
    statusLabel: "Live · Access-gated",
    descTech: "Tracks ~146 Nigerian Exchange (NGX) equities via scheduled weekday/weekend GitHub Actions pipelines (Kobo Terminal + EODHD APIs), computing trailing-12m dividend yields, movers and historical series — deployed TDD-first to Cloudflare Pages behind Cloudflare Access.",
    descPlain: "Automatically tracks daily prices and dividend yields for ~146 stocks on the Nigerian Exchange, updating on a schedule and running automated checks before every deploy.",
    tags: ["TypeScript", "React", "GitHub Actions", "Cloudflare Pages", "Cloudflare Access", "TDD"],
    metrics: [
      ["Equities tracked", "~146 NGX stocks"],
      ["Pipeline", "Weekday + weekend CI"],
      ["Security", "Cloudflare Access"]
    ],
    links: [
      { label: "Live (Access)", href: "https://ngx.leyesapps.com", external: true },
      { label: "Repository", href: "https://github.com/donne4real/ngx-tracker" }
    ]
  },
  {
    id: "powerball-predictor",
    category: "finance",
    title: "Powerball Predictor",
    kind: "Parity-verified statistical engine",
    status: "live",
    preview: "assets/previews/powerball.webp",
    descTech: "Weighted frequency, hot/cold, due-number and pair analysis over 296 historical draws. Shipped as Python/Flask and a browser JS port validated for 100% numerical parity against the Python engine.",
    descPlain: "Analyses 296 past Powerball draws for hot, cold, due and pair patterns across four strategies. The browser version was tested line-by-line against the original Python engine so every output matches.",
    tags: ["Python", "Flask", "JavaScript", "Chart.js", "Statistics"],
    metrics: [
      ["Historical draws", "296"],
      ["Strategies", "4 weighted modes"],
      ["Py↔JS parity", "100% verified"]
    ],
    links: [
      { label: "Live", href: "https://powerball.leyesapps.com", external: true },
      { label: "Repository", href: "https://github.com/donne4real/powerball-predictor" }
    ]
  },
  {
    id: "mega-millions",
    category: "finance",
    title: "Mega Millions Analyzer",
    kind: "Desktop statistical analyzer",
    status: "built",
    statusLabel: "Desktop app",
    descTech: "Python/Tkinter desktop application fetching live draw histories from the NY Government Open Data API, computing frequency/pair distributions and exporting CSV/JSON/TXT analytical reports.",
    descPlain: "A desktop app that pulls live Mega Millions draw history from New York Open Data and generates frequency reports and balanced ticket exports.",
    tags: ["Python", "Pandas", "scikit-learn", "Tkinter", "Open Data API"],
    metrics: [
      ["Data source", "NY Open Data API"],
      ["Exports", "CSV, JSON & TXT"]
    ],
    links: []
  },

  /* ---------- EDUCATION & MEDIA ---------- */
  {
    id: "netflix-explorer",
    category: "learning",
    title: "Netflix Explorer",
    kind: "Global 70-country catalog & NLP discovery app",
    status: "live",
    featured: true,
    preview: "assets/previews/netflix-explorer.webp",
    descTech: "Streamlit + Plotly app exploring Netflix across 70 countries via Streaming Availability v4 & TMDB APIs: deterministic zero-key NLP Mood Search, interactive choropleth global availability map, two-country catalog diff, Nollywood/origin-country discovery, lazy YouTube trailers, 15-min cache bucketing, cloud-safe watchlist JSON backup, and 27 pytest + AppTest CI checks.",
    descPlain: "Explore what's streaming on Netflix across 70 countries. Search by plain-English mood (like 'cozy Nigerian comedy under 2 hours'), view interactive world availability maps, compare two countries' catalogs side-by-side, discover Nollywood & K-drama hits, watch trailers, and export a private watchlist.",
    architecture: {
      problem: "Netflix has no public API, free catalog APIs enforce tight daily quotas, and standard filters can't discover regional cinema like Nollywood or compare catalogs across countries.",
      constraints: "Must protect free-tier API quotas across concurrent visitors, isolate watchlists on shared Streamlit Cloud hosting, and deliver fast parallel lookups.",
      tradeoff: "Paired 15-minute cache-bucketed timestamps and thread-local HTTP sessions with a zero-key deterministic NLP parser, TMDB cross-referencing, and session-scoped JSON watchlists.",
      outcome: "70/70 country world map coverage, 7 discovery tools live on Streamlit Community Cloud, and 27 automated pytest + headless AppTest UI checks in GitHub Actions CI."
    },
    tags: ["Python", "Streamlit", "Plotly", "TMDB API", "NLP", "pytest", "GitHub Actions"],
    metrics: [
      ["Coverage", "70 Netflix countries"],
      ["Discovery tools", "7 (NLP, Map, Diff)"],
      ["CI test suite", "27 pytest + AppTest"]
    ],
    links: [
      { label: "Live", href: "https://netflix-explorer-donne4real.streamlit.app/", external: true },
      { label: "Repository", href: "https://github.com/donne4real/netflix-explorer" }
    ]
  },
  {
    id: "exam-prep-ng",
    category: "learning",
    title: "Exam Prep NG",
    kind: "CI-gated curriculum pipeline & PWA",
    status: "live",
    featured: true,
    preview: "assets/previews/examprep.webp",
    descTech: "Offline-first React + TypeScript + Workbox PWA for WAEC, BECE, NECO & JAMB across 12 subjects. 12,675 questions generated by repeatable Python pipelines with a pre-deploy validation gate in GitHub Actions so malformed items never ship.",
    descPlain: "Helps Nigerian students practise WAEC, NECO and JAMB past questions across 12 subjects on low-end phones with no internet. All 12,675 questions pass automated quality checks before publishing.",
    architecture: {
      problem: "Nigerian secondary students need reliable past-question banks across 12 subjects without paying recurring mobile data fees.",
      constraints: "Low-RAM Android devices, offline execution, zero tolerance for malformed answer keys.",
      tradeoff: "Moved question generation to repeatable Python build pipelines gated by automated schema & answer validation in GitHub Actions before Workbox PWA bundling.",
      outcome: "12,675 verified questions across 4 exam boards shipped statically with zero runtime API costs."
    },
    tags: ["React", "TypeScript", "Python", "Workbox PWA", "GitHub Actions"],
    metrics: [
      ["Exam questions", "12,675 validated"],
      ["Coverage", "12 subjects · 4 boards"],
      ["Quality gate", "Automated pre-deploy"]
    ],
    links: [
      { label: "Live", href: "https://donne4real.github.io/exam-prep-ng/", external: true },
      { label: "Repository", href: "https://github.com/donne4real/exam-prep-ng" }
    ]
  },
  {
    id: "cert-mastery",
    category: "learning",
    title: "Cert Mastery",
    kind: "Offline certification exam PWA",
    status: "live",
    preview: "assets/previews/certs.webp",
    descTech: "Offline-first installable PWA hosting 1,800 practice questions (300 each with rationales and timed exam modes) across AWS Cloud Practitioner, Security+, CISSP, PMP, NCE and NCMHCE.",
    descPlain: "Practise for six professional certifications on your phone — 300 questions each with explanations, study notes and timed tests. Installs to your home screen and works offline.",
    tags: ["JavaScript", "PWA", "Offline", "AWS", "CISSP"],
    metrics: [
      ["Certifications", "6 tracks"],
      ["Question bank", "1,800 (300 each)"],
      ["Offline mode", "Full PWA"]
    ],
    links: [
      { label: "Live", href: "https://certs.leyesapps.com", external: true },
      { label: "Repository", href: "https://github.com/donne4real/cert-mastery" }
    ]
  },
  {
    id: "lingoloom",
    category: "learning",
    title: "LingoLoom (Vocabulary App)",
    kind: "SM-2 spaced repetition trainer",
    status: "live",
    descTech: "React 19 + TypeScript + Vite 6 + Tailwind v4 vocabulary trainer implementing the SM-2 spaced repetition algorithm over 600+ GRE, SAT, Common and Business terms, deployed via Cloudflare Pages CI.",
    descPlain: "A mobile-friendly vocabulary builder with 600+ words that schedules reviews right before you're about to forget them — with flashcards, streak tracking and 10-question quizzes.",
    tags: ["React", "TypeScript", "Vite", "Tailwind", "SM-2", "Cloudflare Pages"],
    metrics: [
      ["Curated words", "600+ (4 decks)"],
      ["Algorithm", "SM-2 spaced repetition"]
    ],
    links: [
      { label: "Live", href: "https://vocab.leyesapps.com", external: true },
      { label: "Repository", href: "https://github.com/donne4real/vocabulary_app" }
    ]
  },
  {
    id: "nia-investigator",
    category: "learning",
    title: "Nia The Investigator",
    kind: "Interactive kids' web experience",
    status: "live",
    descTech: "Zero-dependency HTML5/CSS3/JS interactive detective site featuring 4 solved case files, 6 interactive detective tools, a 10-question quiz and a Junior Detective Oath modal on Cloudflare Pages.",
    descPlain: "An animated kids' detective website with interactive case files, detective gadgets, a 10-question quiz and an official Junior Detective Oath.",
    tags: ["HTML5", "CSS3", "JavaScript", "Cloudflare Pages"],
    metrics: [
      ["Interactive tools", "6 gadgets + 4 cases"],
      ["Dependencies", "Zero frameworks"]
    ],
    links: [
      { label: "Live", href: "https://nia.leyesapps.com", external: true }
    ]
  },
  {
    id: "nigeria-documentary",
    category: "learning",
    title: "Nigeria: Giant of Africa",
    kind: "Code-driven documentary pipeline",
    status: "built",
    statusLabel: "Video pipeline",
    descTech: "Declarative Python + MoviePy + Pillow video assembler turning a 2,100-word timed script and 66-shot JSON storyboard into a 15-minute narrated documentary with Ken Burns motion, lower-thirds and crossfades.",
    descPlain: "An automated video pipeline that builds a full 15-minute narrated history documentary straight from a script and 66-shot storyboard — no manual video editing required.",
    tags: ["Python", "MoviePy", "Pillow", "Automation"],
    metrics: [
      ["Runtime", "15 minutes"],
      ["Storyboard", "66 shots · 2,100 words"]
    ],
    links: []
  },

  /* ---------- PRODUCTIVITY & TOOLS ---------- */
  {
    id: "pocketoffice",
    category: "productivity",
    title: "PocketOffice",
    kind: "Zero-dependency offline browser office suite",
    status: "live",
    featured: true,
    preview: "assets/previews/pocketoffice.webp",
    descTech: "Complete offline PWA + 6.2 MB single-file standalone HTML office suite (v2.1) for locked-down PCs: Writer (.docx/.pdf), Calc (1000×100 grid, 96 Excel functions, .xlsx), Impress (16:9 .pptx), Text, PDF tools and GFM Markdown — hardened with CSP/DOMPurify and backed by 145 CI checks (68 Node unit + 77 raw CDP browser checks).",
    descPlain: "Six office apps — Writer, Spreadsheets (96 Excel functions), Slides, Text, PDF tools and Markdown — running completely offline in a single browser tab with nothing to install, no admin rights needed, and 145 automated quality checks.",
    architecture: {
      problem: "Locked-down enterprise and school PCs block installers and portable .exe files via AppLocker while restricting internet access.",
      constraints: "Zero admin rights, zero npm/bundler dependencies, must even run from file:// USB drives without ES-module CORS failures.",
      tradeoff: "Built classic-script vanilla JS with locally vendored libraries, a pure 96-function Calc parser, lazy module loading, CSP/DOMPurify hardening, and a custom raw Chrome DevTools Protocol (CDP) test runner.",
      outcome: "6 full multi-tabbed office apps in a 6.2 MB standalone HTML build with 145 automated CI checks (68 Node unit + 77 headless Chromium CDP checks)."
    },
    tags: ["JavaScript", "PWA", "Offline", "PDF", "XLSX/DOCX", "CDP", "GitHub Actions"],
    metrics: [
      ["Tools & formulas", "6 apps · 96 functions"],
      ["CI test suite", "145 (68 unit + 77 CDP)"],
      ["Standalone file", "6.2 MB offline HTML"]
    ],
    links: [
      { label: "Live", href: "https://donne4real.github.io/PocketOffice/", external: true },
      { label: "Case study", href: "notes/pocketoffice-zero-dep.html" },
      { label: "Repository", href: "https://github.com/donne4real/PocketOffice" }
    ]
  },
  {
    id: "daily-plan",
    category: "productivity",
    title: "Daily Plan Cockpit",
    kind: "Schema-validated static task cockpit",
    status: "live",
    descTech: "Zero-framework Today & Week execution cockpit driven by a single JSON data file, guarded by a Node build-time schema validator in GitHub Actions and deployed to Cloudflare Pages with localStorage persistence.",
    descPlain: "A clean daily and weekly cockpit for deadlines, standing routines and priorities — driven by one file with checkmarks saved locally on your device.",
    tags: ["JavaScript", "JSON Schema", "GitHub Actions", "Cloudflare Pages"],
    metrics: [
      ["Validation", "CI JSON schema gate"],
      ["Persistence", "On-device localStorage"]
    ],
    links: [
      { label: "Live", href: "https://plan.leyesapps.com", external: true },
      { label: "Repository", href: "https://github.com/donne4real/daily-plan" }
    ]
  },
  {
    id: "custody-calendar",
    category: "productivity",
    title: "Custody Calendar",
    kind: "Deterministic schedule engine + Zero Trust",
    status: "private",
    statusLabel: "Live · Access-gated",
    descTech: "Vite + Vanilla JS deterministic co-parenting calendar (2024–2030) encoding weekday, alternating Saturday, birthday and holiday split rules with local override persistence, protected via Cloudflare Access One-time PIN.",
    descPlain: "Calculates a multi-year co-parenting schedule across 2024–2030 with custom holiday, birthday and override rules — kept private behind email One-time PIN login.",
    tags: ["JavaScript", "Vite", "Cloudflare Pages", "Cloudflare Access"],
    metrics: [
      ["Schedule span", "2024–2030"],
      ["Access control", "Cloudflare Zero Trust OTP"]
    ],
    links: [
      { label: "Live (Access)", href: "https://calendar.leyesapps.com", external: true }
    ]
  },
  {
    id: "junk-sweep",
    category: "productivity",
    title: "Junk Sweep",
    kind: "Offline IMAP classifier & Thunderbird add-on",
    status: "built",
    statusLabel: "Add-on v1.1.1",
    descTech: "Offline Python IMAP analyzer paired with a Thunderbird WebExtension (v1.1.1) that sweeps newsletters, marketing blasts and bot alerts across 6 email accounts into recoverable Junk-Review folders on startup.",
    descPlain: "Automatically tidies newsletters and marketing mail across 6 email accounts into recoverable review folders inside Thunderbird without permanently deleting anything.",
    tags: ["Python", "IMAP", "WebExtension", "Automation"],
    metrics: [
      ["Accounts managed", "6 mailboxes"],
      ["Safety", "Recoverable folders only"]
    ],
    links: []
  },

  /* ---------- HEALTHCARE ---------- */
  {
    id: "teletriage",
    category: "health",
    title: "TeleTriage",
    kind: "Low-bandwidth clinical triage (WhatsApp & USSD)",
    status: "built",
    statusLabel: "Social impact",
    descTech: "FastAPI + SQLite telemedicine triage backend accepting symptoms via WhatsApp Cloud API and Africa's Talking USSD, applying deterministic emergency red-flag rules (Red/Yellow/Green) and routing cases to a live clinician web dashboard.",
    descPlain: "A low-bandwidth clinical triage assistant built for WhatsApp and basic USSD mobile menus — flagging emergency symptoms deterministically and routing cases to a live clinician dashboard.",
    tags: ["Python", "FastAPI", "SQLite", "WhatsApp API", "USSD"],
    metrics: [
      ["Channels", "WhatsApp & USSD"],
      ["Safety logic", "Deterministic red-flag rules"],
      ["Clinician view", "Live /clinic dashboard"]
    ],
    links: []
  }
];

/* ---------- LIVE APPS LAUNCHPAD ---------- */
const DEMOS = [
  {
    name: "MarketSage Unified",
    url: "https://marketsage.leyesapps.com",
    desc: "45 investing models across stocks, ETFs, mutual funds & 100-baggers, DCF/DRIP valuation, VaR/CVaR risk & SEC 10-K AI briefs.",
    state: "up"
  },
  {
    name: "Bible in African Languages",
    desc: "22 translations (19 offline), 4-way interlinear comparison, reading plans — live on iOS App Store, Google Play & Web (v2.4.3, zero tracking).",
    links: [
      { label: "Web app", href: "https://bible.leyesapps.com" },
      { label: "App Store (iOS)", href: "https://apps.apple.com/us/app/bible-in-african-languages/id6837424423" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.wordupafrica.biblereader" },
      { label: "Store page", href: "https://wordup.leyesapps.com" }
    ],
    state: "up"
  },
  {
    name: "Netflix Explorer",
    url: "https://netflix-explorer-donne4real.streamlit.app/",
    desc: "70-country Netflix discovery with zero-key NLP mood search, Plotly world availability map, two-country catalog diff, Nollywood origin finder & trailers.",
    state: "up"
  },
  {
    name: "Sermon Listener",
    url: "https://sermons.leyesapps.com",
    desc: "Live in-browser sermon transcription, automatic Bible verse detection and Claude API summaries.",
    state: "up"
  },
  {
    name: "Naija News Digest",
    url: "https://news.leyesapps.com",
    desc: "Automated daily Nigerian news digest with deduplication, multi-LLM summaries, search and RSS.",
    state: "up"
  },
  {
    name: "Bible Verse Detector",
    url: "https://verses.leyesapps.com",
    desc: "Identifies Bible verses from pasted text or photographed pages.",
    state: "up"
  },
  {
    name: "Cert Mastery",
    url: "https://certs.leyesapps.com",
    desc: "1,800 offline practice questions across AWS, Security+, CISSP, PMP, NCE & NCMHCE.",
    state: "up"
  },
  {
    name: "Exam Prep NG",
    url: "https://donne4real.github.io/exam-prep-ng/",
    desc: "12,675 CI-validated WAEC, NECO & JAMB practice questions across 12 subjects.",
    state: "up"
  },
  {
    name: "PocketOffice",
    url: "https://donne4real.github.io/PocketOffice/",
    desc: "Zero-dependency offline browser office suite v2.1: Writer, Calc (96 Excel functions), Impress, Text, PDF tools & Markdown — 145 CI checks.",
    state: "up"
  },
  {
    name: "Powerball Predictor",
    url: "https://powerball.leyesapps.com",
    desc: "Statistical frequency, hot/cold, due-number and pair analysis over 296 draws (Python↔JS parity).",
    state: "up"
  },
  {
    name: "LingoLoom (Vocab)",
    url: "https://vocab.leyesapps.com",
    desc: "600+ GRE, SAT & Business words powered by SM-2 spaced repetition.",
    state: "up"
  },
  {
    name: "Daily Plan Cockpit",
    url: "https://plan.leyesapps.com",
    desc: "Schema-validated daily & weekly execution cockpit with on-device persistence.",
    state: "up"
  },
  {
    name: "Nia The Investigator",
    url: "https://nia.leyesapps.com",
    desc: "Interactive kids' detective site with solved case files, tools and quiz.",
    state: "up"
  },
  {
    name: "Catalyst Radar",
    url: "https://radar.leyesapps.com",
    desc: "US market-wide catalyst scanner (SEC firehose, Form 4 insider buys, wires, S&P 100/400), plain-English Buy/Wait/Avoid verdicts, browser-private Position Sizer, Stage-2 Deep Briefs, paper-trade ledger, and 22-year walk-forward backtest.",
    state: "up"
  },
  {
    name: "NGX Tracker",
    url: "https://ngx.leyesapps.com",
    desc: "~146 Nigerian Exchange stocks updated daily via GitHub Actions. Private — behind Cloudflare Access.",
    state: "private"
  },
  {
    name: "Custody Calendar",
    url: "https://calendar.leyesapps.com",
    desc: "2024–2030 co-parenting schedule calculator with holiday/birthday splits. Private — behind Cloudflare Access OTP.",
    state: "private"
  }
];

/* ---------- HEADLINE STATS (all verified) ---------- */
const STATS = [
  { value: "−60.6 pts", label: "Yorùbá WER reduction",        note: "32.0% omniASR vs 92.6% Whisper v3 baseline" },
  { value: "16",        label: "Live web & mobile apps",      note: "14 public (Web, iOS, Play) + 2 Zero Trust" },
  { value: "14,475",    label: "CI-gated exam questions",     note: "1,800 pro certs + 12,675 WAEC/NECO/JAMB" },
  { value: "24",        label: "Active shipped systems",      note: "Plus 11 legacy finance tools consolidated into 1" }
];

/* ---------- WRITING & CASE STUDIES (hosted on leyeajibola.com) ---------- */
const WRITING = [
  {
    title: "Why I Threw Away My 8-Epoch Whisper LoRA Fine-Tune",
    kind: "Case study · 4 min read",
    desc: "How pre-registered evaluation gates, discovering FLEURS Yorùbá is 100% male, Week-1 licence audits, and retiring my own translation adapter shaped Aso Oke.",
    links: [
      { label: "Read case study", href: "notes/aso-oke-decision-log.html" },
      { label: "Repo", href: "https://github.com/donne4real/aso-oke", external: true }
    ]
  },
  {
    title: "Consolidating 11 Finance Prototypes into MarketSage Unified",
    kind: "Architecture note · 3 min read",
    desc: "Decoupling pure-Python domain engines from Streamlit UI, building a 4-source SQLite-cached fallback chain, and shipping 33 pytest tests.",
    links: [
      { label: "Read case study", href: "notes/marketsage-consolidation.html" },
      { label: "Repo", href: "https://github.com/donne4real/MarketSage-Unified", external: true }
    ]
  },
  {
    title: "Designing Offline-First AI & Apps for Low-Bandwidth Realities",
    kind: "Systems note · 3 min read",
    desc: "Architectural patterns across 19-language offline Bible JSON bundles, 14,475 CI-validated exam questions, on-device ASR, and USSD clinical triage.",
    links: [
      { label: "Read case study", href: "notes/offline-first-africa.html" },
      { label: "Live apps", href: "#demos" }
    ]
  },
  {
    title: "Building a Zero-Dependency Offline Office Suite for Locked-Down PCs",
    kind: "Systems engineering · 4 min read",
    desc: "How AppLocker and air-gapped constraints shaped PocketOffice v2.1: 6 multi-tabbed apps, a pure 96-function Excel engine, CSP/DOMPurify hardening and 145 Node + raw CDP CI checks.",
    links: [
      { label: "Read case study", href: "notes/pocketoffice-zero-dep.html" },
      { label: "Repo", href: "https://github.com/donne4real/PocketOffice", external: true }
    ]
  }
];

/* ---------- PLAIN-ENGLISH GLOSSARY (shown cleanly on demand) ---------- */
const GLOSSARY = [
  ["Word error rate (WER)", "How many words a speech-to-text model gets wrong. 0% is a perfect transcript."],
  ["Fine-tuning / LoRA", "Teaching an existing AI model extra lessons on targeted data instead of training from scratch."],
  ["Pre-registered gate", "A pass mark written down before experiments start, so the result — not opinion — decides what ships."],
  ["Latency (p95)", "How long the slowest 1-in-20 requests take. Lower is faster; 95% of requests beat this time."],
  ["chrF score", "Character overlap with a correct human translation, 0–100. Higher is better — the translation-quality score used here."],
  ["Local / on-device AI", "Running a model directly on your computer so private files never leave your machine."],
  ["Offline-first (PWA)", "Web apps that install like native apps and keep working with zero internet connection."],
  ["CI/CD & TDD", "Automated test suites that run on every code change so broken releases cannot go live."],
  ["Retrieval (RAG)", "Searching your own documents first, then grounding the AI's answer in what it found."],
  ["Licence audit", "Verifying commercial usage rights on models and datasets before building — not after launch."]
];

/* ---------- TOOLKIT (clicking filters projects) ---------- */
const TOOLKIT = [
  { group: "AI / ML", items: ["Python", "PyTorch", "LoRA / PEFT", "Hugging Face", "Claude API", "Gemini", "Local LLM", "RAG", "Databricks", "W&B"] },
  { group: "Web & Edge", items: ["React", "TypeScript", "JavaScript", "Tailwind", "Vite", "Cloudflare Workers", "Cloudflare Pages", "Cloudflare D1", "Cloudflare Access", "PWA", "Capacitor"] },
  { group: "Data & Backend", items: ["FastAPI", "Flask", "Streamlit", "SQLite", "Plotly", "Pandas", "SEC EDGAR", "GitHub Actions", "pytest", "Playwright"] }
];
