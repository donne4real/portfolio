# Project Index — Everything We've Built Together

*Reconstructed 23 Oct 2026 from session history, the filesystem, git remotes, and project docs. Updated 5 Dec 2026.*
*All paths are absolute on this machine (Windows).*
*Author location: **Virginia, USA** — working remotely. (Corrected 10 Nov 2026; earlier drafts said Nigeria.)*

---

## TL;DR — the big eight

| # | Project | Domain | Where it lives | Status |
|---|---|---|---|---|
| 1 | **Portfolio hub** | Public presence | `leyeajibola.com` | Live — 12 demos, auto-deploy |
| 2 | **Project Aso Oke** | ML/AI (flagship) | `OneDrive\Documents\aso-oke-project\` | Active — target ship **13 Dec 2026** |
| 3 | **Master Development Plan** | Career governance | `OneDrive\Documents\Development PLan\` | Live: `Q4-2026-MASTER-PLAN.md` (v9) |
| 4 | **Powerball Predictor** | Lottery / Python+Flask+JS | `Vibe Coding\Gemini\powerball-predictor\` (`donne4real/powerball-predictor`) | Live: powerball-predictor.netlify.app |
| 5 | **MarketSage** | Finance / Streamlit | `Documents\VibeCoding\MiniMax\MarketSage\` | Complete |
| 6 | **NGX Tracker** | Finance / web | `ZCodeProject\gx-tracker\` | Live: ngx-tracker.pages.dev |
| 7 | **Exam Prep NG** | EdTech | `Vibe Coding\Minimax\exam-prep-ng\` | Built, large data pipeline |
| 8 | **Bible App** | Consumer / React | `Vibe Coding\Claude\bible-app\` | Live: bible-app.leyesapps.workers.dev |

---

## 0. Portfolio & public presence (built 23 Oct 2026)

**Hub:** https://leyeajibola.com · **Repo:** `donne4real/portfolio` (public)
**Profile:** `donne4real/donne4real` (public, profile README) · **Plan:** `DEPLOYMENT-PLAN.md`

Static HTML/CSS/JS, no build step, no framework. Content lives in one file (`assets/js/projects.js`); edit it, push, live in ~45s via GitHub Actions → Netlify.

**Live demos featured (13 public + 1 private):** MarketSage Unified · Bible in African Languages (Workers web app · Google Play listing · Cloudflare Pages store landing page) · Netflix Explorer · Sermon Listener · Naija News Digest · Bible Verse Detector · Cert Mastery · Exam Prep NG · PocketOffice · Powerball Predictor · LingoLoom (Vocab) · Nia The Investigator · **Catalyst Radar** (US market-wide catalyst scanner, Personal Trading Cockpit, Stage-2 Deep Briefs, paper-trade ledger & 22-year walk-forward backtest) — plus 1 private app behind Cloudflare Access (NGX Tracker). *(Dropped from portfolio hub 9 Dec 2026: Databricks Agentic Labs, Custody Calendar, Daily Plan Cockpit, Nigeria: Giant of Africa, TeleTriage.)*

**Deliberately excluded:** Palmwine Tappers, **DocSummarization** (dropped by request 9 Nov 2026 — repo stays public, just not featured), custody schedule, household budget, religious/personal material.

**Daily Plan Cockpit — resolved 7 Dec 2026, kept.** It was dropped by request on 23 Oct and then re-added to the hub by the cosmetic "full portfolio upgrade" of 25 Nov, a commit that does not mention it. The index and the profile README both still said "dropped" while the site listed it in the projects grid and in the live-apps launchpad, where today's own "13 public apps" count includes it. The decision asked and answered: **it stays on the hub**, so the index records it as featured and the profile README now names it.

**New in this build:** `cert-mastery.netlify.app` and `powerball-predictor.netlify.app` both deployed; `DocSummarization`, `ngx-tracker`, `daily-plan` made public; 27 repos given descriptions, topics and homepage URLs.

**Updated 9 Nov 2026:** the Bible app was renamed from "Word Up" to **"Bible in African Languages"** across the hub, the profile README and the repo descriptions, and the Google Play listing was added as a first-class link. The Play listing's "website" field points at `https://wordupbibleapp.netlify.app/` — that URL was returning **404** until a static store landing page was deployed on 9 Nov 2026. Two further live sites were added to the hub: `bible-verse-detector.netlify.app` and the `certification-mastery.netlify.app` mirror of Cert Mastery.

**The 4.6★ claim was removed.** An earlier draft asserted the Play listing was rated 4.6. It is not: the listing shows **50+ downloads**, content rating **Everyone**, and **no star rating at all** — the app has no reviews, so Play omits the widget. The "4.6" was mis-parsed out of Play's *similar-apps carousel* (that 4.6 belongs to LANDR Audio). Corrected on the hub, the profile README, the store page and this index on 9 Nov 2026.

**Plain-language pass (10 Nov 2026).** The hub and the profile README were rewritten so they read sensibly to someone with no AI-engineering background. Mechanism: **the technical detail moves down a layer, it does not disappear.** Project descriptions and metric labels on the hub became plain-English; the existing `tags` array carries the technical vocabulary for engineers; a new section 00 ("In plain English") holds a 10-term glossary (WER, fine-tuning/LoRA, pre-registered gate, p95 latency, local/on-device AI, chrF, offline-first PWA, CI/CD & TDD, retrieval/RAG, licence audit); the flagship prose gained inline definitions for diacritic normalizer, chrF and p95. The profile README gained a "New to AI? Start here" block. Asset version bumped `20261109d` → `20261110a` so browsers pick up the new CSS/JS. *(8 Dec 2026: the glossary's BLEU entry became chrF when the shipped translator changed, and the term count was 10 all along — 12 in the original note was a miscount.)*

**Location corrected (10 Nov 2026).** Virginia, USA — not Nigeria. Fixed on the hub hero, the hub footer, the profile README ("Based in — Virginia, USA, working remotely") and this index header.

**Certifications in progress (added 10 Nov 2026).** The user is preparing for **CISSP, Security+ and AWS** over the next year. Surfaced as a "Certifying" line on the hub's Currently panel and the profile README's Currently block, and tied to the **Cert Mastery** app, which already ships 300 practice questions each for AWS, Security+ and CISSP — the first three of its six certifications. The AWS AI & ML Scholars Nanodegree stays as a separate "Learning" line; the two are complementary (Nanodegree = structured AI/ML track, certs = the industry credentials).

**Netlify → Cloudflare migration (in progress):** "Word Up Bible Reader" and "Bible in African Languages" are the *same app*, deployed twice — the Cloudflare Worker at `bible-app.leyesapps.workers.dev` and a Netlify mirror at `bibleinafricanlanguages.netlify.app`. Cloudflare is the destination. The store landing page was therefore also published to Cloudflare Pages at `https://wordupbibleapp.pages.dev` (project `wordupbibleapp`), and the Netlify copy at `wordupbibleapp.netlify.app` was left live so the Play listing's website link never breaks while the listing is repointed. The Netlify mirror of the app itself is no longer featured in the portfolio.

**Powerball Predictor** — the Python Flask app at `C:\Users\leyea\OneDrive\Documents\Vibe Coding\Gemini\powerball-predictor\` (moved from `C:\Users\Public\powerball-predictor\` on 16 Nov 2026) is now published as `donne4real/powerball-predictor` with two implementations: `python/` (original Flask + CLI) and `web/` (a faithful JavaScript port of the same engine, browser-only, no backend). The port was **verified by running both engines against the same 296-draw dataset and diffing every output** — frequency maps, hot/cold rankings, due-number ordering, pair counts, averages and the date span all match exactly.

**Caching note:** assets are hand-edited with no content hashing, so `index.html` references them with a `?v=` version string that must be bumped on CSS/JS edits. `netlify.toml` also sets `max-age=0, must-revalidate` as a second line of defence.

---

## 1. Project Aso Oke — Yoruba AI tool (flagship)

**Path:** `C:\Users\leyea\OneDrive\Documents\aso-oke-project\`
**GitHub:** `github.com/donne4real/aso-oke` · **Shipped translator:** Meta NLLB-200 3.3B (used as released) · **Retired adapter (kept as the record):** `huggingface.co/donne4real/aso-oke-madlad-lora`
**Goal:** production Yoruba AI tool (translation + speech-to-text). Ship by **13 Dec 2026**
(*moved from 22 Nov on 1 Oct 2026 — 3-week extension for a pre-registered model comparison*).
**Plan window:** 9 Aug 2026 → 13 Dec 2026 (19 weeks), compressed schedule approved 9 Nov 2026.

### Where it actually stands (8 Dec 2026)

- **Translation — the shipped model is Meta's NLLB-200 3.3B, used as released.** The Week-1 swap to
  `madlad400-3b-mt` + a MAFAND LoRA adapter (Apache-2.0 models) was **reversed on 16 Nov 2026**
  after a fair three-way head-to-head on the project's own 100 sentences: mean chrF **41.55**
  (tone marks ignored, NFC) for NLLB vs **27.98** for the untuned MADLAD base and **27.81** for the
  adapter. The adapter was retired — it added almost nothing — and stays on the Hub as the record.
- **Speed gate — PASSED.** Beam 5 on HF ZeroGPU: p95 **0.84s** (`yo→en`) / **1.35s** (`en→yo`)
  against a 3s gate; user-observed median 0.68s, slowest 3.44s. The superseded MADLAD candidate
  had failed this gate at 7.43s p95.
- **Quality — a human read, and Google is ahead.** A blind read of the same 100 sentences (one
  reader, order shuffled, scored against Ayodele's translations, 19 Nov 2026) judged **68 of 100**
  fine for NLLB and **89 of 100** for Google Translate. chrF agrees: Google 44.5 vs NLLB 36.4
  (`yo→en`, tone marks counted) and Google 43.3 vs NLLB 41.4 (`en→yo`). **The app states that
  Google Translate is currently stronger for `yo→en`.**
- **Licence consequence — the app ships free and non-commercial.** NLLB-200's model weights are
  **CC-BY-NC 4.0** (the code is MIT), so the translation tool is free and non-commercial and the
  licence is stated on the app. That matches the 9 Nov decision to pause the commercial line: the
  Week-1 swap to Apache-2.0 models was later reversed on *quality* grounds, not licence grounds.
- **NLLB was never BLEU-scored.** FLORES is contaminated for NLLB (its makers used FLORES in
  development), so the project's own 100-sentence set is the fair test. The BLEU figures in the
  block below (11.74 / 7.98) belong to the retired MADLAD candidate only.
- **Still on the human critical path.** The 9 recruited validators were never sent the form, and
  Ayodele's Yorùbá check of `USER-GUIDE.md` and the 3 app items is due **Wed 9 Dec**. The sprint
  log's fallback: launch 13 Dec and say the human check is in progress — with no numbers.

### Where it stood on 9 Nov 2026 (superseded by the block above)
- **STT — done and selected.** Meta Omnilingual ASR LLM 1B, Apache 2.0, used as-is (no fine-tune).
  **32.0%** WER on the FLEURS Yoruba test set (817 scored clips of 831 raw), **27.7%** on an
  own-speaker holdout (6 clips, 2 speakers), **32.8%** on women's voices, p95 **4.12s** (gate <10s),
  median 2.55s. Selected over CTC (35.0% vs 36.5% on validation). No fine-tune because
  ~2.28B params × ~16 bytes ≈ 36 GB > a 15 GB T4 — scoping by memory arithmetic.
- **Translation — ships with a disclaimer.** MADLAD-400-3B + LoRA on MAFAND (CC-BY-NC → non-commercial).
  Phase 4 gate **BLEU ≥25 both directions: FAILED** — yo→en 11.74 BLEU / 33.79 chrF, en→yo 7.98 / 34.39.
  Gate formally run 23 Oct; decision: ship with a prominent accuracy disclaimer.
- **Translation latency gate — FAILED.** p95 **7.43s** vs a 3s gate (median 4.17s, slowest 11.48s;
  28 Oct, Colab T4). Nov 9 beam-width test on Kaggle T4: yo→en p95 7.15s (beam 5) / 6.13s (beam 2) /
  5.61s (beam 1) — greedy decoding also fails. ms per token only moved 134 → 116, so the bottleneck
  is a fixed per-step cost, most likely 4-bit dequantisation, not beam search. en→yo p95 9.62s at
  beam 5. **Unfixed — the no-compression test is 12 Nov** and must also check fp16 output sanity
  (T5 models are fp16-unstable). Diagnosis, not a fix.
- **Commercial line: PAUSED 9 Nov 2026, no restart date.** The Feb 2027 commercial gate no longer
  applies. Current goal is a workable free launch on 13 Dec.
- **My own LoRA fine-tune failed, and that verdict was published.** Epoch 1 scored 121.9% WER —
  worse than not fine-tuning. Manual transcript inspection traced it to language auto-detection
  guessing wrong for whole sentences; forcing the language gave a true 83.6% with no retraining.
  8 epochs levelled off at 61.4%, 11.4 points short of the 50% ship bar, so the gate ruled it out
  on 1 Oct and the un-tuned model was selected instead.
- **Budget:** **$149.95 spent** (real billing records, not estimates), $157.30 after Deoti's fee,
  ≈$229–242 expected by launch before hosting. Alert line $300, hard ceiling $400. Hosting choice
  is due 12 Nov: ZeroGPU + HF PRO ≈$18 → total ≈$235–260 (under alert); T4 with sleep-timer saving
  ≈$161 → ≈$378–403 (over alert); T4 always-on ≈$269 → ≈$486–511 (**over ceiling**).
- **Recovery from the Lightning AI incident.** Lightning's 15 Oct security outage meant the trained
  adapter existed in only one place. It was retrained from the identical recipe on Colab on 28 Oct,
  reproduced the original scores (yo→en 11.95 BLEU), and is now live on the HF Hub with a second
  copy on Google Drive.
- **People:** translator 1 Ayodele Dedeke (100 sentences, done and checked). Translator 2 Deoti
  Ogunleye's sheet went out 9 Nov, due 15 Nov. 8–12 native-speaker validators recruiting.
- **Schedule (compressed, approved 9 Nov):** models freeze 13 Nov · app freezes as `v1.0-rc1`
  29 Nov · go/no-go 12 Dec · **deploy 13 Dec**. Three spare days left (28 Nov, 5 Dec, 10 Dec).

### Key documents
| File | Size | Purpose |
|---|---|---|
| `ASO-OKE-EXECUTION-PLAN.md` | 100 KB | Day-by-day delivery plan (Weeks 0–15) |
| `ASO-OKE-REFERENCE.md` | 222 KB | Technical reference + Decision Log |
| `CAREER-ASSETS.md` | 69 KB | Résumé bullets, claim→evidence map, talk outline, social playbook |
| `SCHEDULE-TO-DEC-13-DRAFT.md` | 10 KB | The compressed schedule, its cuts, risks and hosting budget (9 Nov) |
| `COST-TRACKER.md` | 5.7 KB | Every dollar, with confirmed/estimated/user-reported status (9 Nov) |
| `EXPLAIN-LIKE-IM-NEW.md` | 36 KB | Plain-language snapshot + running story |
| `MODEL-CARD-SPEECH.md` / `MODEL-CARD-TRANSLATION.md` | 7 KB / 11 KB | Model cards — the shipped models and their licences |
| `LICENCE-POLICY.md` | 5 KB | What may enter the commercial product |
| `PRODUCT-SPEC.md` | 2.9 KB | Target users, quality bar, gates, success metrics |
| `COMMERCIAL-QUALITY-ROADMAP.md` | 9 KB | Two-track plan (launch + commercial line) |
| `ASO-OKE-WHITEPAPER.html` | 148 KB | The whitepaper — **published 7 Dec 2026** as `docs/whitepaper.html` |
| `STT-EPOCH1-FIELD-REPORT.html` | 62 KB | The 121.9% → 83.6% investigation, in full — **published 7 Dec 2026** as `docs/stt-epoch1-field-report.html` |
| `LORA-PILOT-FIELD-REPORT.html` | 65 KB | The translation LoRA pilot, in full — **published 7 Dec 2026** as `docs/lora-pilot-field-report.html` |
| `WEEKLY-SPRINT.md` | 145 KB | Single home for sprint planning + Weekly Review Log |
| `AI-ENGINEER-CURRICULUM.md` | 62 KB | Learning plan mapped to real Aso Oke tasks |
| `ML-AI-ENGINEER-ROADMAP.md` | — | **Retired** → `superseded/` (Sep 17; merged into curriculum) |

### Directories
- `deck/` — `ASO-OKE-Deck.pptx`, `ASO-OKE-Deck-Dark.pptx`, `ASO-OKE-Overview.pptx`, `build_deck.py` (32 KB), `build_slide.py`, `png/`, `preview.png` *(all 16 Oct 2026)*
- `day57-test-set/` — `sheet-1-ayodele.csv`, `build_sheet1.py`, `TRANSLATOR-BRIEF.md` *(3 Oct 2026)*
- `superseded/` — retired docs, incl. `ASO-OKE-MASTER-INDEX.md`, `YORUBA-AI-MASTER-INDEX-v9.md`
- `.claude/`, `.mimocode/` — agent config

### Audio-data pipeline (Day 28 → Day 57)
- **FLEURS license audit** — `google/fleurs` (config `yo_ng`) confirmed **CC-BY-4.0**, cleared for use (checkpoint **PASS, 10 Sep 2026**)
- **20 recorded own speakers** (11 → 20 by 18 Sep 2026), each logged with metadata (name, age, gender, region, date, file durations) and converted to **16 kHz mono WAV**. 13 women, 7 men.
- **Consent status — read this before claiming anything about consent.** As of 30 Oct 2026 the user confirmed **all 20 speakers gave informal/verbal consent only; none were ever asked to sign anything**, by design at the free/volunteer stage. First *written* consent is a Track B task in `COMMERCIAL-QUALITY-ROADMAP.md` — and Track B is now paused. Do not describe these recordings as having consent forms.
- **Transcripts** — corrected by Ayodele Dedeke: `corrected_transcripts_full.txt` holds 60 clips from 20 speakers, including all 39 women's-voice clips (13 speakers × 3). Scoring copy only; her original is untouched.
- **LoRA fine-tuning** prepared — `final_lora_cell.txt`, `insert_lora_cell.py`, `cells_dump.txt` (in `Downloads\`); target modules `q/k/v/o_proj`, `gate/up/down_proj`, r=16, alpha=32
- **Gender split of the evaluation** — Omnilingual scores 32.8% on the 39 women's clips vs 29.0% on the 21 men's, a 3.2-point gap, and 31.5% across all 20 speakers (60 clips / 2,856 reference words). The hardest script for everyone is the greetings one (55.1% women / 56.0% men) — a script-difficulty effect, not a gender effect.

### Notebooks
- `Downloads\aso-oke-baselines.ipynb`
- `Downloads\aso-oke-baselines-cleaned.ipynb`

### ✅ Resolved: the "50 users" criterion is signed

The **superseded** copy (`superseded/50-USERS-DEFINITION.md`, 30 Aug 2026) has a blank sign-off line and an unresolved flag — but that file is stale. The **live** definition lives in `OPERATIONS-REFERENCE.md` and **was signed**:

> **Signed:** Leye Ajibola, **Date:** September 5, 2026

Definition: "50 users" = **≥50 unique users who completed at least one translation or speech-to-text request in the first 4 weeks post-launch** (Weeks 15–18, **13 Dec 2026 – 10 Jan 2027**). "25 users" is the sunset bar.

*(The post-launch window shifted with the ship date — it was originally 22 Nov – 19 Dec 2026 before the date moved to 13 Dec on 1 Oct. The observation window ends ~10 Jan 2027.)*

### Data-licence status (per-dataset, audited)

| Dataset | Licence | Consequence |
|---|---|---|
| FLEURS (`google/fleurs`, `yo_ng`) | **CC-BY-4.0** | Cleared for commercial use — checkpoint PASS, 10 Sep 2026 |
| MAFAND | **CC-BY-NC-4.0** | Non-commercial only — safe for a free launch, blocks monetising on this corpus |
| Tatoeba | **CC-BY 4.0** (Sentence Pairs) | Attribution required; Yo↔En subset only |
| FLORES-200 | **CC-BY-SA-4.0** | Evaluation only, not training — share-alike on the evaluation set |
| NLLB-200 | MIT (code) / non-commercial (CC-BY-NC 4.0, models) | **Shipped translator since 16 Nov 2026** — blocked in Week 1 on licence grounds, then reversed on quality grounds (41.6 vs 28.0 mean chrF). Consequence: the translation tool is free and non-commercial |
| MADLAD-400-3B | Apache-2.0 (models) | **Retired 16 Nov 2026** — replaced by NLLB-200 3.3B on quality. The MAFAND LoRA adapter for it is retired too and stays on the Hub as the record |

---

## 2. Master Development Plan — career governance (the operating system)

**Path:** `C:\Users\leyea\OneDrive\Documents\Development PLan\`

### Current
| File | Size | Date |
|---|---|---|
| `Q4-2026-MASTER-PLAN.md` | 23.5 KB | 1 Oct 2026 — **v9, live** |
| `CRITICAL_REVIEW_2026-09-09.md` | 10.4 KB | 9 Sep 2026 |
| `CRITICAL_REVIEW_2026-08-30.md` | 10.3 KB | 30 Aug 2026 |

### Superseded lineage (in `superseded\`)
- `Master_Development_Plan_2026_REVISED_Aug19_v2-SUPERSEDED-OCT01.md` (71.6 KB) — **v8, the whole-life plan**
- `Master_Development_Plan_2026_REVISED_Aug19.md` / `.pdf` / `.html`
- `SEPTEMBER_2026_PLAN-SUPERSEDED-OCT01.md` (12.9 KB)
- `Q4-2026-LEARNING-PLAN-SUPERSEDED-OCT01.md` (6.4 KB)
- `CRITICAL_REVIEW_Development_Plan_2026.md` / `.pdf` / `.html`
- `WEEKLY_TASKS_2026-08-23_Aug23-29.md`, `WEEKLY_TASKS_2026-08-30_Aug30-Sep5.md`

### Original (June)
`C:\Users\leyea\OneDrive\Documents\Vibe Coding\Gemini\powerball-predictor\Master_Development_Plan_2026.md` (5.5 KB) + `.html` (620.9 KB) — **6 Jun 2026, the original 7-month Jun–Dec edition** that the whole plan lineage descends from.

### Priority hierarchy (user-confirmed 9 Sep 2026, unchanged since)
1. **Project Aso Oke** — ships first, always
2. **AWS AI/ML Scholars Nanodegree** — sole technical-learning priority through ~22 Nov
3. **Everything else** — subscriptions as servants, ≤3 leftover hrs/wk, zero in high-intensity weeks

### Hard rules
- Sunday = FREE DAY, no exceptions
- Sleep 10 PM–4 AM; evening activity ends 9:30 PM
- **Cut rule** — a module that misses its window slides; never crammed, never displaces priorities 1–2
- High-intensity weeks (Nov 15–21): Saturday block moves to 3–6 PM, home projects suspended, zero curriculum
- Curriculum hours yield to any project gate, always

### 5 pillars (from the June original)
1. **Technical Mastery** (project-led) — Python track for Audit, R track for Analysis
2. **Career Impact** — the 10-App Sprint (5 public R/Shiny apps + 5 audit Python apps, May→Dec)
3. **Growth & Lifestyle** — weight 192→178 lbs, $1,600/mo savings by Dec, $2,400 bonus by Dec
4. **Spiritual Life** — WOFBEC 2026, Derek Prince series, 2 Timothy 2
5. **Home & Family** — Wayfair sales, room declutter, daughter, kitchen flooring

### Position as of 1 Oct 2026
Project Day 54 / Week 7. STT gate outcome: Whisper model = do-not-ship; re-gate **22 Oct** on the Omnilingual ASR comparison.

---

## 3. Powerball Predictor — lottery prediction engine (Python + Flask)

**Path:** `C:\Users\leyea\OneDrive\Documents\Vibe Coding\Gemini\powerball-predictor\` *(moved from `C:\Users\Public\powerball-predictor\` on 16 Nov 2026)*
**Built:** 6 Jun 2026 · **Status: complete, still on disk and runnable**

### Structure
```
powerball-predictor/
├── data/
│   └── powerball_history.csv    # 296 draws, 15 Mar 2025 → 3 Jun 2026
├── powerball/
│   ├── __init__.py
│   ├── data_loader.py           # CSV loading, adding draws, starter data
│   ├── engine.py                # frequency analysis, predictions, stats
│   ├── fetcher.py               # live draw fetching
│   ├── cli.py                   # command-line interface
│   └── web.py                   # Flask web server with REST API
├── templates/
│   └── index.html               # web dashboard with Chart.js
├── requirements.txt             # numpy>=1.24, flask>=3.0, requests>=2.31
├── run.py                       # entry point
├── GEMINI.md                    # architecture + strategy spec
├── test_core.py
├── my_predictions.json
├── Master_Development_Plan_2026.md / .html
├── append_fetcher.py, debug_fetch.py, debug_fetch2.py
├── fix_cli.py, fix_cli2.py, fix_cli3.py
└── debug.html
```

### Prediction strategies (weight = `(count + 0.1) ** exponent`)
| Strategy | Exponent | Behaviour |
|---|---|---|
| `balanced` (default) | 1.2 | weighted random — favours hot slightly, keeps variety |
| `hot` | 2.5 | heavily favours most-frequent numbers |
| `cold` | −1.5 | favours least-frequent / due numbers |
| `random` | — | pure random, no historical bias |

### CLI commands
```bash
python run.py predict              # 5 balanced predictions
python run.py predict -s hot -n 10 # 10 hot-strategy predictions
python run.py analyze               # frequency analysis
python run.py stats                 # summary statistics
python run.py history -n 10         # recent draws
python run.py add 2025-06-04 5 12 28 44 69 10 -m 2
python run.py web                   # dashboard at http://127.0.0.1:5000
```

### Web dashboard features
Overview stats · Hot/Cold numbers · Predictions panel (balanced/hot/cold/random) · Frequency chart (Chart.js, switchable white balls ↔ powerballs) · Recent history table (last 20 draws)

### API conventions (from `GEMINI.md`)
- Backend returns `white` → frontend expects `white_balls`
- `api/history` returns `{ "draws": [...] }`
- UI labels "Frequency"/"Due" map to backend `hot`/`cold`

### Spec document
`C:\Users\leyea\OneDrive\Documents\Power Predictor App.docx` — 3 pages, authored **Leye Ajibola**, 7 Jun 2026. Body text is 3 embedded PNG screenshots of the CLI output, strategy table, and web-dashboard usage.

---

## 4. Mega Millions Predictions — lottery analysis notebook (Tkinter GUI)

**Path:** `C:\Users\leyea\OneDrive\Documents\Vibe Coding\MegaMillionsPredictions.ipynb` (48.2 KB, 11 Apr 2026)
**This is the earlier sibling** to the Powerball Predictor — built ~2 months before it.

Single-cell notebook (37.6 KB of code) implementing a **Mega Millions** analysis + prediction tool:
- **Data source:** NY Government open API — `https://data.ny.gov/api/views/5xaw-6ayf/rows.csv?accessType=DOWNLOAD`, with defensive column-name detection
- **Config:** main balls 1–70, mega ball 1–25
- **Optional ML:** `sklearn` RandomForestClassifier + StandardScaler (graceful fallback if unavailable)
- **Analysis:** `MegaMillionsAnalyzer` → `analyze_frequencies()`, `analyze_number_pairs()`
- **Prediction:** `PredictionEngine` → `predict_by_frequency`, `predict_by_cold_numbers`, `predict_by_pair_patterns`, `predict_by_balanced_distribution`
- **GUI:** `MegaMillionsGUI` (tkinter/ttk) — menu, main layout, status bar, threaded data fetch, statistics/history/analysis tabs, predictions panel, CSV/JSON/TXT export, analysis report export
- Fallback `generate_sample_data()` when the network is unavailable

---

## 5. MarketSage — investment-philosophy screener (Streamlit)

**Path:** `C:\Users\leyea\Documents\VibeCoding\MiniMax\MarketSage\`
**GitHub:** `donne4real/MarketSage-Analyzer`

| File | Size |
|---|---|
| `app.py` | 20.8 KB |
| `strategies.py` | 14.1 KB |
| `data_fetcher.py` | 9.9 KB |
| `requirements.txt` | — |

**10 investment philosophies** implemented as strategy classes:
Benjamin Graham · Warren Buffett · Peter Lynch · Joel Greenblatt · William O'Neil · Joseph Piotroski · James O'Shaughnessy · David Dreman · Philip Fisher · Dividend Aristocrats

Also: `Documents\VibeCoding\Untitled.ipynb` (48.8 KB, 17 Apr 2026)

---

## 6. NGX Tracker — Nigerian Exchange stock tracker

**Live:** https://ngx-tracker.pages.dev  ·  **GitHub:** `donne4real/ngx-tracker`
Tracks ~146 NGX stocks. Cloudflare Pages + GitHub Actions, TDD, Kobo Terminal API + EODHD data.
**Path:** `ZCodeProject\gx-tracker\` (also `gx-dashboard\`, `gx-screener\`) — *local copies are OneDrive cloud placeholders, not downloaded.*

---

## 7. ZCodeProject — daily-plan + PocketOffice

**Path:** `C:\Users\leyea\OneDrive\Documents\ZCodeProject\`
**GitHub:** `donne4real/daily-plan`, `donne4real/PocketOffice`

- `daily-plan/` — Vite app, **Cloudflare Pages-deployed** (`https://plan.leyesapps.com`, project `leyes-daily-plan`)
- `PocketOffice/` + `PocketOffice-archive/`
- `2nd Grade LLL Weekly Planner/` — xlsx planner
- `build_teaching_slides.py` — teaching slide generator
- `SESSION_SUMMARY_20260712.md`, `SESSION_SUMMARY_20260924.md`, `SESSION_SUMMARY_20260925.md` — session logs

---

## 8. Custody Calendar — co-parenting schedule

**Path:** `C:\Users\leyea\OneDrive\Documents\Vibe Coding\Minimax\custody-calendar\`
Vite + vanilla JS, Netlify Identity widget, Netlify + Cloudflare Workers configs.

**Schedule rules** (`src/schedule.js`):
- Sun–Tue → **Leye** (Dad) · Wed–Fri → **Shermaine** (Mum)
- Saturdays **alternate** by week parity; anchor **4 Jan 2024** (Thursday)
- Shift of one week after 15 Aug 2026 due to a one-off swap
- Birthdays → that parent gets the full day
- Daughter's birthday → **split**: Mum AM / Dad PM
- Range: **Jan 2024 → Dec 2030**; user overrides persist in `localStorage`
- Git: single commit `fa6cd19 "Initial commit: custody calendar"`

---

## 9. Exam Prep NG — Nigerian exam prep app

**Path:** `Vibe Coding\Minimax\exam-prep-ng\` (+ `Claude\exam-prep-ng\`)  ·  **GitHub:** `donne4real/exam-prep-ng`

**Curriculum build pipeline** (`data/raw/`): `build_massive_curriculum.py` (89 KB), `build_more_curriculum.py` (37 KB), `build_curriculum_qs.py` (29 KB), `build_mega_curriculum.py` (19 KB), `build_extra_curriculum.py` (15 KB)

**Extracted curricula** (`data/extracted/`) — WAEC, NECO and JAMB subject sets:
Mathematics · English Language · Physics · Chemistry · Biology · Economics · Government · Civic Education · Computer Studies · History · Social Studies · Basic Science

Also has an Android/Capacitor build.

### CI/CD
`.github/workflows/deploy.yml` (6 Sep 2026) — push to `main` / manual dispatch → GitHub Pages via `peaceiris/actions-gh-pages@v3`:
1. Checkout (`lfs: false`) → Node 20 setup with npm cache
2. **`python3 scripts/validate_questions.py`** — question bank validation gate *before* build
3. `npm install` → `npm run build` → publish `./dist` to GitHub Pages

---

## 10. Bible App — offline African-languages Bible reader

**Path:** `Vibe Coding\Claude\bible-app\`  ·  **GitHub:** `donne4real/bible-app`
**Public name:** **Bible in African Languages** (renamed from "Word Up" on 9 Nov 2026)

### Two deployments of one app
| Host | URL | Role |
|---|---|---|
| **Cloudflare Workers** | https://bible-app.leyesapps.workers.dev | **Primary** — Worker + static assets + D1 + the bible-proxy edge function |
| Netlify | https://bibleinafricanlanguages.netlify.app | Legacy mirror — being retired in the Netlify → Cloudflare migration |
| Cloudflare Pages | https://wordupbibleapp.pages.dev | Store landing page (migrated from `wordupbibleapp.netlify.app`) |
| Google Play | https://play.google.com/store/apps/details?id=com.wordupafrica.biblereader | Android app via Capacitor |

Both web deployments serve the identical build. The portfolio features the Cloudflare one only.

### Cloudflare infrastructure (`wrangler.jsonc`)
- Worker name `bible-app`, account `694ad92510731bd181993059e6ef9385` (leyeajibola@gmail.com)
- Static assets from `./dist`, SPA fallback, `run_worker_first` on `/api/*`
- **D1 database** `bible-app-db` (`7c7e15bb-b35a-415e-b3fa-d10b13e461b9`) — backs the cross-device sync added in commit `2cec1df` (9 Nov 2026); `/api/sync/*` is deployed and auth-gated (returns 401 unauthenticated)
- Edge function `bible-proxy` serves `/api/bible/*`
- 20 worker deployments; the newest on 9 Nov 2026 23:48 UTC

### Google Play (live)
- **Listing:** https://play.google.com/store/apps/details?id=com.wordupafrica.biblereader — v2.1.4, updated 10 Sep 2026, **50+ downloads**, content rating **Everyone**. *No rating is displayed because the app has no reviews yet — Play omits the star widget entirely.* (An earlier draft of this index claimed "4.6★"; that number was mis-parsed from Play's **similar-apps carousel** — the 4.6 belonged to LANDR Audio. Corrected 9 Nov 2026.)
- **Package:** `com.wordupafrica.biblereader` (unchanged by the rename) · **Developer:** Leye Ajibola
- **Privacy:** no data collected, nothing shared with third parties
- **Listing website field:** `https://wordupbibleapp.netlify.app/` — was a 404 until the static store landing page was deployed 9 Nov 2026; the Cloudflare Pages copy at `https://wordupbibleapp.pages.dev/` is the migration target for this field

React + TypeScript + Tailwind. **22 translations** (Yoruba, Igbo, Hausa, Twi, Pidgin, Swahili, Amharic, Afrikaans, Shona, Ndebele, Ewe, Haitian Creole, Arabic RTL, French, KJV, WEB, ASV, BBE, YLT, NLT, AMP, NIV) · 19 bundled offline as static JSON · 6 reading fonts · 4 themes (Sepia/Light/Dark/OLED) · Zen mode · verse highlights, notes, bookmarks, cross-references · JSON export/import · 4 reading plans (NT-30, Psalms-30, Proverbs-30, Chronological-365) · whole-Bible + reference search with fuzzy suggestions · side-by-side/interlinear comparison · WhatsApp + Web Share API.

**Related:** `bible-verse-detector-web\` · `donne4real/bible-verse-detector-web` · `donne4real/bible-verse-detector` (live: bible-verse-detector.netlify.app)

### Bible App engineering (`ROADMAP.md`, 4.9 KB, 9 Oct 2026)
- **Architecture (25 Sep 2026):** `App.tsx` refactored into custom hooks — `useBibleNavigation`, `useStudyData`, `useSearch`, `usePersistedState`; components extracted — `BookPicker`, `VerseLine`, `ReadingPlanPanel`, `ErrorBoundary`; centralised constants, translations, storage keys
- **Refactor (9 Nov 2026, commits `d68690a` → `20fd51f` → `9f33504`):** further hook extraction (`useComparison`, `useSettings`), code splitting, service-worker optimisation, and a fix that moves the `activeTrans` definition ahead of the `useEffect` that consumes it. A further local commit `4b06329` (highlight list view, colour filter, dates, underline style) was pushed on 9 Nov, followed by `e302ac5` (highlight colour in dark mode) and `2cec1df` (Cloudflare D1 cross-device sync).
- **Branding:** the rename reached `capacitor.config.ts` (`appName: 'Bible in African Languages'`), `package.json` (`bible-in-african-languages`) and `public/manifest.json`. The last stale names — `public/privacy.html` ("Word Up Africa Bible Reader") and `public/sw.js` (`CACHE_NAME = 'wordup-africa-bible-v11'`) — were corrected on 9 Nov 2026 to "Bible in African Languages" and `bible-in-african-languages-v12` (the cache-name bump also invalidates the stale offline cache).
- **Testing:** Jest + Testing Library — **45 tests, 3 suites** (re-verified green on 9 Nov 2026: `bibleLoader`, `readingPlans`, `usePersistedState`)
- **A11y:** aria-labels on all interactive buttons; 15 s fetch timeout on remote Bible loads; JSDoc on all source files
- **Engagement:** Verse of the Day (52 curated KJV verses, rotating), reading streaks (current/longest/total), verse card generator (`ShareCardModal`)
- **Cross-references:** ~150 popular verses, 3–6 connections each

---

## 11. ExcelAI — local LLM for Excel

**Path:** `Vibe Coding\Claude\ExcelAI\`
`app.py` (15.6 KB) · `download_model.py` · `launcher.py` · `run.bat` · `setup_home.bat` · `models/` · `vendor/` (openpyxl, PIL) · `src/`

---

## 12. Vocab App

**Live:** https://vocab.leyesapps.com  ·  **GitHub:** `donne4real/vocabulary_app`

---

## 13. Sermon Listener

**Path:** `Vibe Coding\Claude\sermon-listener\`  ·  **GitHub:** `donne4real/sermon-listener`

---

## 14. Nigeria History Documentary

**Path:** `Vibe Coding\Claude\nigeria-history-documentary\`

---

## 15. Qwen financial-analysis suite (6 repos)

**Path:** `Vibe Coding\Qwen\`

| Folder | GitHub |
|---|---|
| `ETFAnalyzer` | `donne4real/ETFAnalyzer` |
| `MutualFundAnalyzer` | `donne4real/MutualFundAnalyzer` |
| `QwenStockMarketAnalysis` | `donne4real/stock-market-analyzer` |
| `CombinedMarketAnalyzer` | `donne4real/CombinedMarketAnalyzer` |
| `100BaggerScreener` | `donne4real/100BaggerScreener` |
| `UnifiedInvestmentPlatform` | — (no remote yet) |

### Deployment guides (all Streamlit-based)
| File | Date | Targets |
|---|---|---|
| `UnifiedInvestmentPlatform/docs/DEPLOYMENT.md` | **2 Oct 2026** (most recent work in the suite) | local (`:8501`), Streamlit Cloud *(recommended)*, + others |
| `CombinedMarketAnalyzer/DEPLOYMENT.md` | 15 Mar 2026 | GitHub → Streamlit Cloud |
| `QwenStockMarketAnalysis/DEPLOYMENT.md` | 7 Mar 2026 | Streamlit Cloud, HuggingFace Spaces, Railway, Render |

> These guides still contain `YOUR_USERNAME` placeholders and an unfilled `streamlit.app` URL — **none of the Qwen suite is deployed yet.**

---

## 16. Nia The Investigator

**Path:** `Vibe Coding\Qwen\NiaTheInvestigator\`
**Live:** https://nia.leyesapps.com  ·  `SESSION_LOG.md`

---

## 17. StockMarketAnalysis (notebooks + reports)

**Path:** `Vibe Coding\StockMarketAnalysis\`
Screener notebooks + xlsx report exports (incl. `Master_Quantitative_Screener.xlsx`).

---

## 18. POSIT Conf 2024 learning repos (the R / Python "Analysis Track")

**Path:** `C:\Users\leyea\OneDrive\Documents\GitHub\` — 29 repos, mostly `posit-conf-2024/*`

R / Shiny / Quarto / ML: `arrow` · `causal` · `dashboard-snippets-py` · `databases` · `databricks` · `dev-ops` · `ds-workflows-python` · `ds-workflows-r` · `ds4a` · `intro-ds-r` · `intro-to-shiny-for-python` · `level-up-shiny` · `ml-python` · `olympicdash` · `pharmaverse` · `pkg-dev` · `programming-r` · `programming-r-exercises` · `quarto-dashboards` · `quarto-intro` · `quarto-websites` · `r-in-production` · `shiny-r-intro` · `tables` · `tidymodels-intro` · `vetiver` · `workshops` · `wtf` · plus `hglanz/rworkshop` + `rworkshop_Jan2021`

These map directly onto the Master Development Plan's 4-phase R/Quarto track (Tidyverse → Tidymodels → Shiny → Executive Report).

---

## 19. Household Budget — financial review

**Path:** `C:\Users\leyea\Downloads\`
- `budget_review_session_summary.md`
- `financial-analysis-2026-07.md`
- `household_budget_dashboard.html` — dark-theme "Household Budget — Ledger" dashboard (IBM Plex Sans/Mono, amber/teal/rose palette, category breakdown)
- Transaction CSVs

---

## 20. AI Engineer Curriculum & learning system (meta-project)

**Path:** `OneDrive\Documents\aso-oke-project\AI-ENGINEER-CURRICULUM.md` (62 KB)
Also: `Development PLan\Q4-2026-MASTER-PLAN.md`, `POSIT\`, `Financial Planning\`

**Priority hierarchy (decided 9 Sep 2026):**
1. **Project Aso Oke** — the vehicle, ships first
2. **AWS AI & ML Scholars Nanodegree** (Udacity) — primary structured track, ~4 hrs/week lunch slots through ~22 Nov
3. Everything else (DataCamp paused as a track; Coursera/EdX/O'Reilly = gap-fill only, ~3 hrs/week leftover)

**Hard rules:** never delay a deliverable or Nanodegree deadline · "the cut rule" — unstarted modules move to Phase C, never cram · one primary resource per module.

**Also tracked:** Databricks training days · POSIT conference · COSO work deadline · WOFBEC.

---

## 21. Vocareum / Databricks + Lightning AI study

**Path:** `Vibe Coding\vocareum-training\` (Databricks agent courses) · `Downloads\lightning-ai-labs\` (nvidia/DLitOpen, LLM101n, etc.)
Sessions: Databricks Customer Academy passkey (14 Oct), restart VS Code kernel in Lightning AI Studio (9 Oct).

---

## 22. Creative writing

- Story of Lee and Kemi's visit (23 Oct 2026)

---

## 23. Catalyst Radar — US equities catalyst scanner, trading cockpit & walk-forward backtester (**Phases 1–4 live**)

**Path:** `OneDrive\Documents\Vibe Coding\Minimax\catalyst-radar\` · **GitHub:** `donne4real/catalyst-radar` (public)
**Design & Guide:** `catalyst-radar\DESIGN.md` · `catalyst-radar\USER-GUIDE.md`
**Status:** **Phases 1–4 + Extractor B ablation shipped 5–9 Dec 2026** (`e77d778`) — **349 pytest tests** (347 offline/sandbox + 2 home-dir key tests) · Mon–Fri market-aligned GitHub Actions crons (`13:05`, `14:45`, `21:15 UTC`) run an event-first **market-wide SEC EDGAR EFTS firehose** (8-Ks/Ex-99.1, Form 4 open-market buys, 13D activists, dilution alerts across ~6,000+ US stocks), **GlobeNewswire & FDA primary wires**, S&P 100 core + **S&P 400 MidCap** news, upstream pre-LLM noise triage, `$3 / $2M / $150M` liquidity & ATR-relative gap guards, **Stage-2 Gemini Deep Catalyst Briefs** (Grade A/B/C), and optional morning push alerts (`ntfy.sh` / Discord / Telegram), deploying 7 JSON feeds + an on-site quick guide directly to **`radar.leyesapps.com`** · **Browser-private Personal Trading Cockpit**: `localStorage` Position Sizer, My Holdings Risk Alerts, Cap-Tier/Signal filters, Sector Concentration Warnings, and plain-English Buy/Wait/Avoid verdicts · **Evaluation published in full**: 1-day filings remain a null (`+6.0 bps`, p = 0.214), while 5-day `SYS-SELECTIVE` returns **`+30.0 bps` net of 10 bps slippage** (`+40.0 bps` gross, weekly block-permutation **p = 0.031**) · **Live Paper-Trade Ledger**: 76 trades (56 closed, 20 open), **`+57.3 bps` avg net excess vs SPY**, segmented by cap tier & signal source.

Reads financial news, SEC 8-K / Exhibit 99.1 filings, Form 4 insider buys, Schedule 13D activist stakes, and dilution alerts; extracts structured catalysts; joins daily OHLCV structure and live pre-market quotes into a tight Morning Action Board; tracks fills in a simulated Paper-Trade Ledger; and measures four ranking systems against five baselines (`B0`–`B4`) on a 22-year walk-forward backtest.

### What is built right now
| Piece | State |
|---|---|
| Watchlists | S&P 100 default (`101`), plus S&P 400 MidCap (`400`) and combined S&P 900 (`903`) via `CATALYST_UNIVERSE_FILE` |
| SEC filings & signals | **35,982** 8-K filings (1994 → present) with automatic **Exhibit 99.1** press-release parsing, plus **Form 4** open-market buys (issuer-CIK guarded), **Schedule 13D** activist stakes, and **S-3/424B5/F-3** dilution alerts (`corpus/sec_signals.jsonl`) |
| News headlines | **11,726+** distinct headlines (daily + November backfill), quote pages filtered, SEO/retail-churn outlets demoted to `0.2` |
| Extraction & ablation | Extended schema (`is_recap`, `materiality`, `surprise`, `time_horizon`), two deterministic guards, incremental JSONL replay; **Extractor A** (Gemini, 90.9% P/R on 50 hand labels) & **Extractor B** (`Qwen/Qwen2.5-7B-Instruct` on private ZeroGPU Space, 44.4% P / 36.4% R, direction κ = 0.949) |
| Market context & pre-market | `market.py` (`SMA20/50/200`, `ATR-14`, `RVOL` w/ partial-bar fallback, `RSI-14`, 52w proximity, 5d RS, SPY regime) + `premarket.py` keyless Yahoo live quotes & gap guards (`sell_the_news` blocks longs on `<= −2.5%` drops) |
| Morning Action Board | `setups.py` / `catalyst-radar board` — 1 dossier/ticker, noise filters, 0–100 conviction, 4 buckets (`actionable_long` 0–5 max with `1.5× ATR` stop & `2:1` target, `watchlist`, `avoid`, `filtered_noise`) |
| Paper-Trade Ledger | `paper.py` / `catalyst-radar paper` — zero-lookahead forward audit (next-open +5 bps, intraday `1.5× ATR` stop, `2:1` target, 5d exit -5 bps); 68 trades (55 closed, **+55.4 bps** avg net excess vs SPY) |
| Ranking & evaluation | `SYS-FIXED`, `SYS-LEARNED`, `SYS-BOOSTED` (34 Catalyst×Market features, Histogram Depth-2 GBDT), `SYS-SELECTIVE` (inner-train abstention, net of 10 bps slippage) vs `B0`–`B4`, clustered bootstrap, weekly block permutation, out-of-sample archetype breakdown, and synthetic power checks |
| Tests | **340 tests** (338 offline/sandbox + 2 home-dir key tests) + Space contract mutation check |
| Dashboard | **Live** at `radar.leyesapps.com` — static Cloudflare Pages reading **7 JSON feeds** (`board.json`, `paper.json`, `events.json`, `summary.json`, `evaluation.json`, `extraction.json`, `features.json`), deployed directly by `daily-collect.yml` and `eval.yml` |

### The evaluation — what was measured, and what it means
- **1-day filings (2020–2026, 5,691 events) remain a null:** `SYS-LEARNED` `+6.0 bps` (`[−3.0, +15.4]`, p = 0.214), `SYS-BOOSTED` `−3.4 bps`, `SYS-SELECTIVE` `−11.4 bps` net of 10 bps slippage.
- **5-day filings (2020–2026, 5,688 events) respond to market context + abstention:** `SYS-SELECTIVE` (trading the highest-conviction 27.2% of days → 490 picks) returns **`+30.0 bps` net of 10 bps slippage** (`+40.0 bps` gross, 95% CI `[−5.0, +64.6]`, whole-window p = 0.084, **weekly block-permutation p = 0.031** vs `+8.1 bps` null mean) — ahead of `SYS-LEARNED` (`+24.3 bps` gross, block p = 0.058), `B1` (`+14.2 bps`), `B0` (`+13.7 bps`), and watchlist control `B4` (`+9.7 bps`). Every uptrend archetype beat its downtrend counterpart (`regulatory · uptrend` `+117.8 bps`, `mna · uptrend` `+38.2 bps` vs pullback `−4.2 bps`).
- **News channel (December 2026, 5 trading days) is still too short to judge:** `SYS-LEARNED` `−18.7 bps` on all headlines (34 picks, p = 0.762) vs `+40.2 bps` on backfilled-only (26 picks, p = 0.460); the 5-day news horizon is still accumulating trading days.
- **The harness can see an edge when there is one.** That check is in the test suite, not a promise: on synthetic data with a planted edge the same code recovers it (hit rate > 55%, p < 0.05), and on synthetic data without one it reports a null. A null is a finding, not a broken measurement.
- **The extractor's own direction calls are slightly worse than a coin flip so far** — right 40% of the time on 70 measurable news events. The sample is far too small to mean anything; it is published now rather than later, when it would look like cherry-picking.

### Locked decisions
| # | Decision | Value |
|---|---|---|
| D1 | Goal | Public portfolio project (job-facing) |
| D2 | Channels | SEC EDGAR filings + **Google News RSS** (GDELT as backup) — amended 5 Dec 2026 |
| D3 | Evaluation | Backtest harness with a train/report split |
| D4 | Universe | S&P 100 |
| D5 | History | Free sources only — news ~3 months and growing, filings 2+ years |
| D6 | Extraction | Two LLMs, one schema, compared head-to-head |
| D7–D10 | Repo / path / effort / hosting | `donne4real/catalyst-radar` · `OneDrive\Documents\Vibe Coding\Minimax\catalyst-radar\` · ≤3 hrs/wk · **Cloudflare only** |

### Key design points
- **The SEC already classifies the event.** 8-K item codes (1.01 material agreement, 2.02 results, 5.02 management change) mean the filings channel needs **no LLM for classification** — only for interpretation. Roughly halves LLM spend on that channel.
- **Two deterministic guards** stop hallucination without trusting the model's own confidence: a ticker must exist in the S&P 100 whitelist, and any quoted sentence must appear **verbatim** in the source text.
- **The evaluation harness is the deliverable, not the dashboard.** Baselines B0–B3 (random / all-mentioned / VADER headline sentiment / buy-and-hold SPY), a noise band so 0.3% moves count as misses, and a train/report split so weights are never tuned on the months they are measured on.
- **Honest reporting is committed** — if the system does not beat naive sentiment, that gets published too, matching the Aso Oke precedent.

### Two findings from the first real collection (5 Dec 2026)
- **GDELT throttles harder than it documents.** Every query — every syntax, at 5.5 s and 12 s spacing, after a 60 s cooldown — returned HTTP 429. Google News RSS was added as the primary source; the GDELT client now **fails fast** on 429 rather than retrying every remaining query.
- **The duplicate detector needed a genre filter, not a better threshold.** All 36 flagged pairs were reviewed; *every* false positive was a generated quote page (options chains, bond profiles, chart widgets) that shares one template. False positives scored as high as 0.833 while true positives went as low as 0.600, so no threshold separates them. Filtering the genre took flagged pairs 36 → 20 and near-duplicate precision from ~47% to ~95%.
- **The raw headline feed is noisy by design** — local crime reports, consumer pieces and retail stories that merely mention a watched company. Only the relevance filter in the extraction stage can separate those from "this company just agreed to be acquired", which is direct evidence that the LLM stage is load-bearing rather than optional.

### Build order — 12–14 sessions at ≤3 hrs/wk
M0 repo skeleton ✅ → M1 EDGAR ingestion ✅ → M2 price join ✅ → M3 news + dedupe ✅ → M4 extraction contract + extractor A ✅ → M5 extractor B + A/B ablation ◐ (written, never run live — **next**) → M6 scoring + backtest ✅ → M7 baselines + metrics + train/report split ✅ → M8 dashboard + cron ◐ (cron done) → M9 README/results/hub card ◐ (`results.md` and the README are done; the hub card waits for the dashboard).

### Data sources — all free, no API key
**Google News RSS** (headlines, publisher prefix stripped, `news.google.com` redirect links) · GDELT DOC 2.0 (headlines, no body, ~3-month window — **currently 429-throttled from this address**) · GDELT Context 2.0 (matched sentence, 72 h) · `data.sec.gov` submissions (needs a `User-Agent` with a contact, <10 req/s) · `efts.sec.gov` full-text search (2001+) · `company_tickers.json` · yfinance daily bars.
*Both APIs one would naturally reach for are premium-gated: Finnhub `/news-sentiment` and Alpha Vantage `NEWS_SENTIMENT`.*

### Not yet public
No hub card, no live URL, no dashboard. The hub card (`status: "soon"`) goes live only when the dashboard is deployed, per `portfolio-ops\README.md` §3. The repo is public and shows real work, but the project produces no output a visitor can see yet.

---

## 24. One-off household / utility tasks (not projects)

- Wayfair review (12 Oct 2026)
- ecobee thermostat recommended settings (5 Oct 2026)
- Casual check-in message to neighbour (18 Sep 2026)
- Use MiniMax desktop without coding plan (16 Oct 2026)
- Use Qwen tokens in Qwen Chat (16 Oct 2026)
- Identify computer type (16 Sep 2026)
- Minimax Code context window (17 Sep 2026)
- Edit images (31 Jul 2026)

---

## Session ledger (Jun → Oct 2026)

| Date | Topic |
|---|---|
| 6 Jun | **Powerball Predictor** built; **Master Development Plan 2026** original written |
| 11 Apr | **Mega Millions Predictions** notebook (Tkinter GUI) |
| 17 Apr | `Untitled.ipynb` in VibeCoding |
| 3 Jul | Create project; MarketSage + MarketSage-Analyzer repo begins |
| 31 Jul | Edit images |
| 9 Sep | Aso Oke sprint 3 opens; curriculum priority hierarchy set |
| 16 Sep | Identify computer type |
| 17 Sep | Context window; curriculum consolidation; Day 57 test set |
| 18 Sep | Neighbour check-in message |
| 5 Oct | ecobee thermostat settings |
| 9 Oct | Lightning AI Studio kernel restart |
| 12 Oct | Wayfair review |
| 14 Oct | Databricks Customer Academy passkey |
| 15–16 Oct | Custody calendar folder; Aso Oke decks; Qwen tokens; desktop plan |
| 1 Oct | `Q4-2026-MASTER-PLAN.md` v9 becomes the live plan |
| 23 Oct | Story of Lee & Kemi; this index |
| 9 Nov | Bible app renamed "Bible in African Languages"; Google Play listing verified (50+ downloads, Everyone, no reviews yet — the earlier "4.6★" was a mis-parse of Play's similar-apps carousel and was removed); store landing page deployed to Netlify `wordupbibleapp` **and** Cloudflare Pages `wordupbibleapp`; hub + profile README updated; **DocSummarization dropped** from the portfolio |
| 5 Dec | **Catalyst Radar designed and registered** — news + SEC filings event system for the S&P 100, with a backtest harness and a two-LLM extraction ablation. Design locked in `OneDrive\Documents\Vibe Coding\Minimax\catalyst-radar\DESIGN.md`; public repo `donne4real/catalyst-radar` created with the design as its first commit (`5f111af`). **Nothing built** — build starts after Aso Oke ships 13 Dec 2026 |
| 5 Dec | **Catalyst Radar first working increment shipped** (`50c008e`) — the collector is built and running: **35,982** SEC 8-K filings (1994 → 2026-12-04, 100 companies) and **868** daily headlines, 55 tests passing. Two findings recorded: GDELT throttles this address with HTTP 429 (so Google News RSS became the primary news source), and near-duplicate detection needed a genre filter for generated quote pages rather than a tuned threshold (flagged pairs 36 → 20, precision ~47% → ~95%). Extraction, scoring and backtest still to build — that stage needs an LLM key. Also: project moved to `Vibe Coding\Minimax\`, and the **hosting policy set to Cloudflare only** (Netlify legacy; two personal teaching sites stay on Netlify as an accepted exception) |
| 5 Dec | **Catalyst Radar extraction stage shipped** (`5c75556`) — one Pydantic schema shared by both extractors, a watchlist matcher with an alias table, **two deterministic guards** (ticker on the watchlist; quotation verbatim in the source), a Gemini free-tier client and an HF local/ZeroGPU client, one row per source per extractor so the head-to-head ablation compares like with like. **119 tests passing.** The headline record is now committed (`corpus/headlines.jsonl`) and a **GitHub Actions job runs daily at 06:17 UTC** — restore corpus, collect, export, commit — so the news history stops decaying. Measured on the real corpus before any model ran on it: **92.4% of headlines name a watched company and most are mentions, not events** ("Amazon Listed a 2-story Tiny Home…", "Lamoni residents want answers after Amazon packages go undelivered") — the measured evidence that the model stage is load-bearing. Extractor A = **Google AI Studio free tier** (owner-supplied key still outstanding); extractor B's model and endpoint still open |
| 5 Dec | **Catalyst Radar: first live extraction, then made incremental** (`96c00ab`, `f0e2e85`) — the Gemini key arrived (saved outside the repo, set as the `GEMINI_API_KEY` repo secret via stdin, never in argv). **First live run: 50 headlines, 0 errors, 0 unparseable replies, 10 events flagged, 0 guard rejections, 0 fabricated quotations**; it exposed three real bugs, all fixed with tests — the model's *thinking* tokens count against `maxOutputTokens` (a 500-token cap truncated answers mid-JSON), `null` for a text field failed validation because the validators ran after type checking, and the anti-echo rule wrongly rejected the model's whole-headline quotations (22 of 30 replies), which are honest and are now counted instead. Then the extraction was made **incremental**: each row is keyed by `title_hash` + extractor, `corpus/extractions.jsonl` holds the record, and the daily job reads only what is new — verified live on a store rebuilt from the files alone (933 headlines, 50 rows, 0 orphans; a full rerun **0 requests**; one new headline **1 request**; the file grew by exactly 1 row). Without it the daily job would ask for ~900 requests × every day of history against a 10,000-request daily ceiling. 125 tests passing |
| 7 Dec | **Catalyst Radar: the price join, and the project's first measurement** (`b1b36bc`) — prices from the Yahoo chart API (keyless, no account, one request per ticker returns the whole history): **103 tickers, 1,026,850 daily bars, 1970 → 2026-12-07**, no failures. The entry is chosen from the publication timestamp, not the date — news before 16:00 ET is tradable at that day's close, later news and all filings at the next trading day's close — and the unfinished session is excluded from every measurement. **The first result is null and is published as such**: across **17,838** material SEC filings (the SEC's item codes start in **2004**, so a 22-year window) **no event type beats the index** — earnings +2.8 bps mean / −1.3 bps excess / 48.2% beat SPY, management +7.2 / +4.6 / 49.7%, mna +5.9 / +0.3 / 49.2%, regulatory −4.3 / −7.0 / 48.0%; yet **82%** were followed by a move beyond the 0.3% noise band, so the market moves a lot and the direction is not predictable from the event type (close to mechanical — good and bad news of the same type cancel). The news channel has 121 measurable events and a **46.6%** directional hit rate — reported, not buried. The daily job now also measures and commits `corpus/returns.jsonl`. 143 tests passing |
| 7 Dec | **Catalyst Radar: the ranking and the evaluation harness, and a published null** (`02c3e5b`) — the design's fixed priority score and a **fitted ranker** (an L2-regularised logistic regression over the same features) now sit side by side, measured against **B0** (a random name mentioned that day, 200 draws), **B1** (every name mentioned, equally weighted), **B2** (VADER sentiment, top decile) and **B3** (the index over the same window). The split is **2004–2019 to tune on, 2020–2026 to report on** for filings — the report window deliberately covers the pandemic, the 2022 drawdown and the rate shock — and Nov → Dec 2026 for news. Three decisions the data forced: the harness **refuses to fit below 200 measurable train events** (the news channel has 32 — a regression with eighteen features on thirty rows is a memory, not a ranker); the **permutation test shuffles across the whole window**, not among the picks (the first version could not change the picks' mean and returned p = 0.998 on a 6.0 bps result whose null mean was also 6.0); and the fixed scorer treats an unclear direction as **no call**, not a bullish one. A **power check** is in the test suite — the same code recovers a planted edge in synthetic data (hit rate > 55%, p < 0.05) and reports a null when there is not one. **The result is a null, published as such**: learned ranking **+6.0 bps** over one day (interval [−3.0, +15.4], permutation p = 0.21) vs the basket's +2.1 bps and random's +1.1 bps; +24.3 bps over five days vs the basket's +14.2 bps (interval [2.9, 45.2], p = 0.13) — ahead of every baseline, and none of it established. **What the null is about matters:** the filings channel's events come from the SEC's item codes, so the model measured is a statistical model over event types and **the language model is not in that loop** — the model sits in the news channel, whose corpus is six weeks old and whose report window produced **3 top-decile picks**, a placeholder rather than a measurement. The extractor's own direction calls were right **40%** of the time on 70 measurable news events — below a coin flip on a sample too small to mean anything, published now rather than later. The daily job now also publishes `digest.md`. **200 tests passing** |
| 7 Dec | **Catalyst Radar: the dashboard is live, and three quiet bugs in it are fixed** (`1e3bdb0`) — a static Cloudflare Pages site at **`radar.leyesapps.com`**: no server, no database, no build step, reading three JSON files the pipeline writes. The daily job publishes the day's events and the counts, the weekly job writes the measurement, and **the page computes nothing itself, so it cannot disagree with the repository.** Three things the build forced — all of them the kind of bug that ships a quiet lie: **the measurement file was invalid JSON**, because Python writes `NaN` for an empty window's hit rate and a browser's `JSON.parse` refuses the *whole file*, so the measurement section would have been blank on the live page (fixed at the writer, with a test that parses the committed files the way a browser does); **the page's verdict was hardcoded**, so it would have gone on claiming "the interval crosses zero" on the five-day result, whose interval does not — it now reads the interval and the p-value and names which of the two tests failed; and **the local store was 793 headlines behind the committed corpus**, so the published counts under-reported the project — `publish` now checks the store against the corpus file and reports a store that has fallen behind rather than publishing a count that is too low. A deploy workflow puts the site up. **229 tests passing** · hub card added to the portfolio |
| 7 Dec | **Catalyst Radar: the second extractor is written, checked against the Space, and still not run** (`17a7ea7`, `afde721`, `46069db`) — extractor B is a **Hugging Face ZeroGPU Space** (`space/`), a Gradio app answering the same prompt as extractor A with the same JSON contract. The model is a Space variable defaulting to **`Qwen/Qwen2.5-7B-Instruct`** — a 7B model rather than a 1.5B one, because comparing a frontier model with a very small one would confound model family with model capability — and the Space is created **private**, because an evaluation endpoint should not be open to callers. The **system prompt is its own argument**, so the small model gets a real system role exactly as extractor A gets. Two live-call bugs were found by reading the client library rather than by running it: `gradio_client` renamed `hf_token` to `token` in 2.x, and Gradio stores `api_name` verbatim while the client asks for `"/" + name`, so the Space must declare the bare name `predict`. Both are now covered by a **contract test that reads the Space's own source**, and that contract test is itself **mutation-checked** (`scripts/mutation_check.py` breaks the Space four ways on purpose and confirms the suite notices each one). A **no-quota dry run** resolves the shared sample against the real store: the 300 sample keys resolve to **300 real headlines** and all **50** hand labels are inside them, so the ablation's precision and recall will be computable on the same 50. **270 tests passing.** The Space has **never run** — creating it needs a Hugging Face **write** token, and none is on this machine |
| 7 Dec | **Aso Oke: the whitepaper and both field reports are published** (`adafd23`) — the biggest remaining gap on the portfolio, closed. `donne4real/aso-oke` now carries the project's working record in full: the **whitepaper** (Nov 23 edition) and the two field reports behind the decisions that define it — *"A Score That Broke Its Own Scale"* (why the Whisper fine-tune was thrown away: epoch 1 scored worse than not fine-tuning) and *"A Result Too Flat to Trust"* (why the translation LoRA adapter was thrown away: it added almost nothing). They were **redacted before publication**, because the repo's own `NOTICE.md` promises that personal data is not published there: the two people who did the reviewing and translating work are named by role, and the two recruited community speakers held out for the unseen-speaker check appear by code without their ages or home states, with the codes kept because they are what makes the per-speaker numbers auditable. **Every measured number was verified unchanged** — 166, 60 and 68 distinct numbers in the three documents, all present, HTML structure identical — and `docs/README.md` states plainly what changed after each document was written, so the Nov 23 whitepaper cannot be read as today's state. The repo also gained its `README.md`, `LICENSE` and `NOTICE.md` earlier today, so the flagship card's "Repository" link now resolves to a real project |
| 7 Dec | **Daily Plan Cockpit: kept on the hub, and the record corrected** — the index and the profile README had said "dropped by request, 23 Oct" while the hub listed it in the projects grid and in the live-apps launchpad (today's own "13 public apps" count includes it). Asked and answered: **it stays**. `PROJECT-INDEX.md` now records it as featured, the featured count is corrected from 12 to 13 public + 2 private to match the launchpad, and the profile README now names it. Two other carry-over items checked and closed on evidence: the plaintext `Vibe Coding\keys*.txt` credential files are **gone**, and both private apps (NGX Tracker, Custody Calendar) resolve to their Cloudflare Access gates with the hub labelling them private, so nothing is a broken link |
| 8 Dec | **Catalyst Radar: the dashboard was never deploying, and the published counts were the runner's** (`1dbe90c`) — two structural bugs, both the kind that ships a quiet lie. **The automated jobs had never deployed the page at all**: the daily collection pushes with `GITHUB_TOKEN`, and GitHub does not start a workflow run for a `GITHUB_TOKEN` push, so the collection commit `a565910` had **zero check runs** and `deploy.yml` never fired. The job that produces the data now deploys the site itself at the end of its run, and `deploy.yml` is `workflow_dispatch` only. **The published counts were the CI runner's, not the project's**: only headlines, extractions and returns are durable, so a fresh runner held 9,613 filings / 6,283 price bars / 147 measured outcomes against the project's real 35,982 / 1,026,850 / 35,820 — and the store-behind-corpus guard watched only headlines, so it never noticed. `publish.py` now takes the **floor** of the two (a published count never goes down, because these counts only grow and both values are true) and records `counts_carried_over` and `runner_counts` beside it. Verified end to end by triggering the real daily collection: every step green including the new deploy, and the live summary reads **35,982 filings / 1,026,850 price bars / 35,820 measured outcomes / 2,648 articles** |
| 8 Dec | **Catalyst Radar: the 06:17 UTC cron was arriving 9–13 hours late, and the weekly cron never fired at all** (`0d36845`) — the schedule was not broken, the *delivery* was: the 06:17 run was created 9h28m late on 6 Dec, 13h33m late on 7 Dec and 12h24m late on 8 Dec, every time with `created_at == run_started_at`, which means the scheduler created the run late itself rather than the job waiting for a runner. The weekly evaluation's Monday cron **never fired**. No repository setting explains it — every workflow is active, the repo is public, not a fork, not archived, Actions enabled — and the account is not throttled: other repos on the same account fire on time (naija-news 11:41Z, ngx-tracker 05:53Z). The GitHub Actions billing endpoint needs the `user` scope, so the account's minutes and spending limit could not be read. **Mitigated rather than explained:** the daily collection now has three slots (06:17, 14:17, 20:17 UTC) and the weekly evaluation has a fallback day (Mon + Thu, 07:23 UTC). The underlying scheduler behaviour is outside the repository and can recur |
| 8 Dec | **Aso Oke: the portfolio hub, case study and résumé were still presenting the retired MADLAD LoRA as the shipped translator — corrected** — the flagship card, the architecture diagram, the case study and the résumé all carried the retired candidate's numbers (BLEU 11.7 / 8.0, p95 1.99s / 2.51s, "MADLAD-400 + LoRA"), which stopped being true on 16 Nov. They now carry the shipped translator's real ones: **NLLB-200 3.3B**, **41.6 mean chrF** carrying the same tone-marks-ignored label the repo's own `EVALUATION.md` uses, p95 **0.84s / 1.35s**, and the blind read at **68 vs Google 89 of 100**. The retired adapter is **relabelled, not deleted** — it stays on the Hub as the record of how the decision was reached — and the hub's licence principle no longer claims a "permanent commercial launch blocker" was prevented, because the shipped translator is CC BY-NC and the app is free and non-commercial. The canonical `PROJECT-INDEX.md` and `profile-README.md` were corrected the same way: the index's licence table now lists NLLB-200 as the shipped backbone and MADLAD-400 as retired, a dated 8 Dec status block was added above the 9 Nov snapshot (which is kept, and retitled, as history), and the profile README's "the translator failed both of its own gates" paragraph was rewritten. The hub's glossary entry for BLEU became chrF, and the "verified" date moved to 8 December 2026 |
| 9 Dec | **Catalyst Radar Phases 1–3 shipped, verified live in CI, and synced to the portfolio hub** (`f124a24`, `8462395`, `726c170`, `f4e912f`, `df4e8ce`) — upgraded from passive news audit to actionable daily setup & paper-trading system: OHLCV technical context + SPY market regime (`market.py`), ticker-clustered Morning Action Board (`setups.py`, 0–5 actionable longs with `1.5× ATR` stop & `2:1` target), SEO churn demotion (`0.2`), SEC Form 4 open-market buys (issuer-CIK guarded), Schedule 13D activist stakes, S-3/424B5 dilution alerts, Exhibit 99.1 earnings press-release parsing, live Yahoo pre-market gap guards (`premarket.py`), S&P 400/900 watchlists, pure-NumPy Histogram Depth-2 GBDT + inner-train abstention (`SYS-BOOSTED`/`SYS-SELECTIVE` net of 10 bps slippage), Out-of-Sample Archetype Breakdown, and simulated Paper-Trade Ledger (`paper.py`). Live CI Run `48296529064` passed green in 8m 36s and deployed all 7 JSON feeds to `radar.leyesapps.com`: 5-day `SYS-SELECTIVE` `+30.0 bps` net (block-perm p = 0.031, 27.2% coverage) beside 1-day null (`+6.0 bps`, p = 0.214), live Paper-Trade Ledger at 68 trades (55 closed, `+55.4 bps` avg net excess vs SPY), **340 pytest tests**. Portfolio hub card, résumé, and index synced (`?v=20261209a`) |
| 9 Dec (later) | **Catalyst Radar Phase 4A–4C & Plain-English UX shipped live** (`79cf956`, `83cc1d8`, `23808d4`, `ffb3148`, `462714b`, `e77d778`) — expanded beyond S&P 100 to the full US market (~6,000+ issuers) via event-first SEC EFTS firehose (`sec_firehose.py`), GlobeNewswire & FDA primary wires (`wires.py`), S&P 400 MidCap daily news sweep, upstream pre-LLM noise triage (`triage.py`), small-cap/biotech `$3 / $2M / $150M` liquidity floor + offering veto + ATR-relative gap guard (fixing Yahoo 2-day `chartPreviousClose` bug), Stage-2 Gemini Deep Catalyst Briefs (`brief.py`), optional mobile push alerts (`notify.py`), browser-private Personal Trading Cockpit (`localStorage` Position Sizer & My Holdings Risk Alerts), Plain-English Buy/Wait/Avoid verdicts, `USER-GUIDE.md`, and on-site quick guide. Live CI Run `48410242248` (11m 37s, 0 errors) surfaced 169 tickers across Mega/Mid/Large/Discovery, 10 live Form 4 insider buys (`LUMN`, `BHVN` $10.97M, `TEAM`, `BULL`, `BBW`), 8/8 Grade A/B Deep Briefs, and 76 paper trades (56 closed, `+57.3 bps` avg net excess vs SPY). **349 pytest tests.** Portfolio hub synced (`?v=20261209b`) |
| 9 Dec (curated) | **Portfolio hub curated — 5 projects dropped on request:** removed Databricks Agentic & GenAI Labs, Custody Calendar, Daily Plan Cockpit, Nigeria: Giant of Africa, and TeleTriage from `projects.js`, `index.html`, `resume.html`, and `notes/offline-first-africa.html` (dropped empty `Healthcare` category pill and `Databricks` toolkit filter). Updated verified counts: **19 active shipped systems** (Flagship Aso Oke + 18 in `PROJECTS`), **14 live web & mobile apps** (13 public + 1 Zero Trust), `?v=20261209c` |

---

## Master git remote index (all under user `donne4real`)

```
bible-app                    bible.leyesapps.com
bible-verse-detector         verses.leyesapps.com
bible-verse-detector-web     verses.leyesapps.com
exam-prep-ng                 —
sermon-listener              sermons.leyesapps.com
vocab-app (vocabulary_app)   vocab.leyesapps.com
daily-plan                   plan.leyesapps.com
ngx-tracker                  ngx.leyesapps.com
naija-news                   news.leyesapps.com
PocketOffice                 —
MarketSage-Analyzer          —
100BaggerScreener            —
CombinedMarketAnalyzer       —
ETFAnalyzer                  —
MutualFundAnalyzer           —
stock-market-analyzer        —
aso-oke                      Target: 13 Dec 2026
catalyst-radar               radar.leyesapps.com
portfolio                    leyeajibola.com
powerball-predictor          powerball.leyesapps.com
donne4real (profile)         github.com/donne4real
cert-mastery                 certs.leyesapps.com
```

**Netlify sites (4, all legacy — verified via the Netlify API, 5 Dec 2026):** `leye-ajibola` (301 bridge → `leyeajibola.com`) · `wordupbibleapp` (301 bridge → `wordup.leyesapps.com`) · `second-grade-prep` (live teaching material) · `the-fox-race` (live teaching material). **Nothing new is deployed to Netlify — Cloudflare only, from 5 Dec 2026.** The two live teaching sites **stay on Netlify** as an accepted exception: their source is not on disk, and they are personal material rather than portfolio items.

**Cloudflare (account `694ad92510731bd181993059e6ef9385`) — the only host for new work:**
- Worker `bible-app` → https://bible.leyesapps.com — the app's primary host (alias `bible-app.leyesapps.workers.dev`)
- D1 `bible-app-db` → cross-device sync
- Worker `sermon-listener` → https://sermons.leyesapps.com
- Worker `marketsage-redirect` → https://marketsage.leyesapps.com → `marketsage.streamlit.app`
- Pages `leye-ajibola` → https://leyeajibola.com — the portfolio hub
- Pages `wordupbibleapp` → https://wordup.leyesapps.com — store landing page
- Pages `bible-verse-detector` → https://verses.leyesapps.com
- Pages `cert-mastery` → https://certs.leyesapps.com
- Pages `powerball-predictor` → https://powerball.leyesapps.com
- Pages `build-my-vocab` → https://vocab.leyesapps.com
- Pages `leyes-daily-plan` → https://plan.leyesapps.com
- Pages `niatheinvestigator` → https://nia.leyesapps.com
- Pages `ngx-tracker` → https://ngx.leyesapps.com
- Pages `naija-news` → https://news.leyesapps.com
- Pages `custody-calendar` → https://calendar.leyesapps.com — private, not featured
- Pages `catalyst-radar` → https://radar.leyesapps.com — the dashboard; deployed directly by `.github/workflows/daily-collect.yml` and `eval.yml` (plus manual `deploy.yml`) in the `catalyst-radar` repo, on the custom domain (CNAME `radar` → `catalyst-radar-4g3.pages.dev`, DNS-only so Pages can validate it)

---

## Gaps / unverified

- `gx-dashboard`, `gx-screener`, `gx-tracker` local folders are OneDrive placeholders — contents read via `SESSION_SUMMARY_20260924.md`, not directly.
- `custody-calendar` and `ExcelAI` show no git remote (local repos only).
- `Power Predictor App.docx` body text is 3 embedded PNG screenshots; no LibreOffice/Word available to render, so the screenshots were read directly as images.
- Transcripts for the earliest (3 Jul) sessions could not be read; those entries come from filesystem artifacts only.
- **`ars` and `report_analyzer`** (audit-report workstream) — **permanently deleted from GitHub on 23 Oct 2026** after the `delete_repo` scope was granted. Local backups retained: `_deleted_repo_backup/` in the session workspace.
- **`ngx-tracker.pages.dev` is behind Cloudflare Access** as of 9 Nov 2026 — anonymous visitors get a "Sign in — Cloudflare Access" wall instead of the app. It still returns HTTP 200, so a status-code-only link check reports it as healthy. It is a private work in progress, and the portfolio still links to it: **open it up or drop the link before applying.**
- **~~`donne4real/aso-oke` is effectively an empty repo.~~ Closed 7 Dec 2026.** It held only `.gitattributes` and one 132-byte LFS pointer until today; the project's own artefacts had never been published. It now holds **19 files**: the MIT `LICENSE`, `NOTICE.md` with full model and corpus attribution, a rewritten `README.md` with the measured results, the main Gradio app, the speech Space, 46 tests, the corpus, and — published this evening — **`docs/`**: the whitepaper (Nov 23 edition) and the two field reports that explain why the Whisper fine-tune and the translation LoRA adapter were both thrown away. The documents were **redacted before publication**, because the repo's own `NOTICE.md` promises that personal data is not published there: the two people who did the reviewing and translating work are named by role, and the two recruited community speakers held out for the unseen-speaker check appear by code without their ages or home states. Every measured number was verified unchanged (166, 60 and 68 distinct numbers in the three documents, all present; HTML structure identical), and `docs/README.md` states what changed after each document was written so the Nov 23 whitepaper cannot be read as today's state.

---

## 🔑 Credential hygiene (found 23 Oct 2026)

Two sets of plaintext credentials sit in OneDrive-synced folders. **Treat both as exposed and rotate them.**

| File | Credential | Action needed |
|---|---|---|
| `Vibe Coding\keys.txt` | Databricks token (`dapi…`) | Revoke in Databricks, move to env var / secret store, delete file |
| `Vibe Coding\keys_.txt` | DeepSeek API key (`sk-…`) + `setx` persistence commands | Revoke in DeepSeek, move to env var / secret store, delete file |

Anything in OneDrive is synced to cloud storage. GitHub repo secrets (`NETLIFY_AUTH_TOKEN`, `NETLIFY_SITE_ID`) are encrypted and are the correct pattern for the new deploy pipelines.
