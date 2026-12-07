# Deployment Plan — Leye Ajibola Portfolio

**Created:** 23 Oct 2026 · **Updated:** 5 Dec 2026 · **Status:** live and operational (Cloudflare migration complete — `leyeajibola.com` + `*.leyesapps.com`)

---

## What this is

A single public entry point for every project, built to support an **AI Engineer** application.
Two layers:

1. **The portfolio hub** — one static site that tells the story and links to everything.
2. **The project fleet** — each project independently hosted, independently deployable, with live URLs.

The rule: the hub is a *signpost*, never a dependency. Every project must remain reachable on its
own URL even if the hub goes down.

---

## Architecture

```
                      ┌──────────────────────────┐
                      │  github.com/donne4real   │  ← 30 public repos
                      │  (profile README)        │
                      └────────────┬─────────────┘
                                   │ links
                      ┌────────────▼─────────────┐
                      │  leyeajibola.com         │  ← portfolio hub
                      │  (donne4real/portfolio)  │
                      └────────────┬─────────────┘
                                   │ links to live demos
     ┌──────────────┬──────────────┼──────────────┬──────────────┐
     ▼              ▼              ▼              ▼              ▼
 Cloudflare       Cloudflare     GitHub Pages   Cloudflare     Cloudflare
 Workers/Pages    Pages (static) (static)       Pages (static) Pages (static)
```

### Host selection rule

**Policy (5 Dec 2026): Cloudflare only, for every new deployment.** Netlify is legacy — it holds
four leftover sites and nothing new goes there. The Netlify → Cloudflare migration completed
24 Nov 2026 and all eight deploy repos now use `cloudflare/wrangler-action@v3` with zero
`NETLIFY_*` secrets remaining.

| Project type | Host | Why |
|---|---|---|
| Static site / PWA | **Cloudflare Pages** | Free, global CDN, `_headers` + `_redirects` for headers and 301s, no third-party dashboard beyond Cloudflare |
| React / TS edge app | **Cloudflare Workers / Pages** | Free edge runtime, great for offline-first PWAs |
| Streamlit / Python app | **Streamlit Community Cloud** | Free, purpose-built, handles the Python runtime |
| Flask app | **Render / Railway** | Free tier with a real Python runtime |
| Model / notebook artifact | **Hugging Face Spaces** | Ships with the model, where people look for it |
| Static site / PWA (legacy only) | ~~Netlify~~ | **Not for new work.** Only for the four leftover sites listed under *Remaining Netlify sites* |

---

## The hub

**Repo:** `donne4real/portfolio` (public)
**Live:** https://leyeajibola.com *(the old `leye-ajibola.netlify.app` 301s here and is kept only as a legacy bridge)*
**Deploy:** push to `main` → GitHub Actions → Cloudflare Pages production deploy
(`cloudflare/wrangler-action@v3`, project `leye-ajibola`, branch `main`)

### Why no build step

Static HTML/CSS/JS. No framework, no bundler, no `node_modules` to rot, no build to break. The
whole site is 9 files. Edit `assets/js/projects.js` to change the content; push; it is live in
about 40 seconds.

### Why that matters for the job hunt

A hiring manager who clones the portfolio repo sees readable HTML with no framework indirection.
A static site that has never broken also means the link in your resume works on the day of the
interview — which is the only thing the link is for.

### Files

```
index.html            markup + inline content
404.html              not-found page
favicon.svg
robots.txt
sitemap.xml
_headers              Cloudflare Pages response headers (cache rules)
_redirects            Cloudflare Pages 301 rules
assets/css/style.css  all styles; design tokens in :root
assets/js/projects.js ← single source of truth for project data
assets/js/main.js     rendering + interactions
.github/workflows/    deploy to Cloudflare Pages on push to main
```

---

## The fleet — live URLs (all verified 200 on 23 Nov 2026)

| # | Project | Host | URL | Repo |
|---|---|---|---|---|
| 1 | Portfolio hub | Cloudflare Pages | https://leyeajibola.com | `donne4real/portfolio` |
| 2 | Bible in African Languages (primary) | Cloudflare Workers | https://bible.leyesapps.com *(also `bible-app.leyesapps.workers.dev`)* | `donne4real/bible-app` |
| 3 | Bible in African Languages — Google Play | Google Play | https://play.google.com/store/apps/details?id=com.wordupafrica.biblereader | `donne4real/bible-app` |
| 4 | Bible in African Languages — store page | Cloudflare Pages | https://wordup.leyesapps.com | *(landing page)* |
| 5 | Bible Verse Detector | Cloudflare Pages | https://verses.leyesapps.com | `donne4real/bible-verse-detector-web` |
| 6 | Sermon Listener | Cloudflare Workers | https://sermons.leyesapps.com | `donne4real/sermon-listener` |
| 7 | NGX Tracker | Cloudflare Pages | https://ngx.leyesapps.com | `donne4real/ngx-tracker` |
| 8 | MarketSage Unified | Cloudflare 301 → Streamlit Cloud | https://marketsage.leyesapps.com *(redirects to `https://marketsage.streamlit.app/`)* | `donne4real/MarketSage-Unified` |
| 9 | Naija News Digest | Cloudflare Pages | https://news.leyesapps.com | `donne4real/naija-news` |
| 10 | Cert Mastery | Cloudflare Pages | https://certs.leyesapps.com | `donne4real/cert-mastery` |
| 11 | Powerball Predictor | Cloudflare Pages | https://powerball.leyesapps.com | `donne4real/powerball-predictor` |
| 12 | Exam Prep NG | GitHub Pages | https://donne4real.github.io/exam-prep-ng/ | `donne4real/exam-prep-ng` |
| 13 | PocketOffice | GitHub Pages | https://donne4real.github.io/PocketOffice/ | `donne4real/PocketOffice` |
| 14 | Vocabulary App | Cloudflare Pages | https://vocab.leyesapps.com | `donne4real/vocabulary_app` |
| 15 | Daily Plan Cockpit | Cloudflare Pages | https://plan.leyesapps.com | `donne4real/daily-plan` |
| 16 | Nia The Investigator | Cloudflare Pages | https://nia.leyesapps.com | *(no repo)* |
| 17 | Custody Calendar *(private)* | Cloudflare Pages | https://calendar.leyesapps.com | *(local)* |

**All 15 verified HTTP 200 on 9 Nov 2026.**

**Excluded from public portfolio (deliberate):** custody schedule app, household budget analysis,
religious/media material, personal/financial artifacts. These are not hiring signals.

**Dropped on request 23 Oct 2026:** Palmwine Tappers (`tappers-apprentice`) and Daily Plan
(`daily-plan`) — removed from the hub and the profile README. Both repos stay public on GitHub;
they are simply not featured.

**Dropped on request 9 Nov 2026:** DocSummarization — removed from the hub and the profile README.
The repo stays public; it is just no longer a featured project.

---

## What is public vs private

| Visibility | Repos |
|---|---|
| **Public, featured** | portfolio, donne4real (profile), aso-oke, bible-app, bible-verse-detector, bible-verse-detector-web, cert-mastery, datainsight, exam-prep-ng, MarketSage-Analyzer, CombinedMarketAnalyzer, ETFAnalyzer, MutualFundAnalyzer, 100BaggerScreener, stock-market-analyzer, wagner_stock_screener, stock_screener, ngx-tracker, PocketOffice, vocabulary_app, sermon-listener, ds4a_work, Amazon-Bedrock-Summarization-Long-Document-POC, **catalyst-radar** |
| **Public, not featured** | daily-plan, tappers-apprentice, DocSummarization — dropped from the hub and profile README on request; repos stay public |
| **Private (kept)** | stage_local_llm, qwen2.5-1.5b-model, data_insights |
| **Deleted 23 Oct 2026** | ars, report_analyzer *(audit-report workstream — deleted after `delete_repo` scope was granted; local backup kept) |

**Catalyst Radar got its hub card on 7 Dec 2026**, when the dashboard shipped: the pipeline, the
evaluation harness and the measured result (a null, published as one) were already in place, but
there was nothing to link to — no dashboard meant no card. It is now live at
`radar.leyesapps.com` (Cloudflare Pages project `catalyst-radar`, deployed by
`.github/workflows/deploy.yml`), and the card carries the measured result rather than a promise.

**The custom domain needs the CNAME to be DNS-only.** `radar.leyesapps.com` → CNAME →
`catalyst-radar-4g3.pages.dev`. Created **proxied** (orange cloud), the record is flattened to A
records and Pages never sees the CNAME, so its own validation sits at `CNAME record not set`
forever. Set it to **DNS only** (grey cloud) and Pages validates it, issues the certificate and
the domain goes live on its own. The site still serves over Cloudflare's edge either way — the
zone's proxy rules are not what is serving it, Pages is.

---

## Netlify → Cloudflare migration (complete — 24 Nov 2026)

**The situation:** "Word Up Bible Reader" and "Bible in African Languages" are the *same app*,
deployed twice — the Cloudflare Worker at `bible-app.leyesapps.workers.dev` and a Netlify mirror at
`bibleinafricanlanguages.netlify.app`. Cloudflare is the destination; the Netlify mirror is retired
and is no longer featured in the portfolio.

**What has already moved:**

| Asset | From | To |
|---|---|---|
| The app itself | Netlify mirror | **already primary on Cloudflare Workers** (worker `bible-app`, D1 `bible-app-db`, edge function `bible-proxy`) |
| Store landing page | `wordupbibleapp.netlify.app` | **`https://wordupbibleapp.pages.dev`** (Cloudflare Pages project `wordupbibleapp`) |

**The Netlify store page stays live on purpose.** The Google Play listing's *website* field still
points at `https://wordupbibleapp.netlify.app/`, so that deployment is what keeps the listing's link
alive. Repoint the Play listing at `https://wordupbibleapp.pages.dev/`, then the Netlify copy can be
deleted with no broken link.

### Deploying the store page to Cloudflare Pages

```powershell
$WR  = 'C:\Users\leyea\OneDrive\Documents\Vibe Coding\Claude\bible-app\node_modules\wrangler\bin\wrangler.js'
node $WR pages deploy <dir> --project-name=wordupbibleapp --branch=main --commit-dirty=true
```

Two wrangler traps on this machine:

1. **The live credential file is `C:\Users\leyea\.wrangler\config\default.toml`** — wrangler 4.129
   wrote it there on 5 Dec 2026. An older copy sits at
   `%APPDATA%\xdg.config\.wrangler\config\default.toml` (last touched 9 Nov 2026) and is stale.
   If `wrangler` reports "Not logged in", export `XDG_CONFIG_HOME=$env:APPDATA\xdg.config`, or read
   `oauth_token` out of the file and pass it as `CLOUDFLARE_API_TOKEN`. The OAuth token is valid
   for about an hour from login.
2. **`wrangler` is not on PATH.** Use the binary inside the bible-app repo's `node_modules`.

### Remaining Netlify sites (5 Dec 2026, verified against the Netlify API)

The Netlify account holds four sites. **Two host nothing at all**; two are orphaned teaching-material
sites with no Cloudflare equivalent.

| Site | Behaviour | Hosting? |
|---|---|---|
| `leye-ajibola` | 301 → `https://leyeajibola.com/` | **No** — pure legacy bridge for the old hub URL |
| `wordupbibleapp` | 301 → `https://wordup.leyesapps.com/` | **No** — pure legacy bridge for the old store-page URL |
| `second-grade-prep` | 301 → `/app/` | **Yes** — live teaching material |
| `the-fox-race` | 200, ~10.8 KB served | **Yes** — live teaching material |

Neither live site is linked to a Git repo, and **their source is no longer on disk** — not found
under `OneDrive\Documents`, `Documents`, `Downloads` or `C:\Users\Public`. Both were deployed
manually from folders that no longer exist (12 Aug and 11 Jul 2026), so they cannot be migrated
until the source is recovered or recreated.

**Do not delete the two bridges.** They host nothing and keep old links — including the Google Play
listing's website field — resolving to Cloudflare.

**Decision (5 Dec 2026): the two live teaching sites stay on Netlify.** Their source is not on
disk, so migrating them would mean reconstructing it first. They are personal teaching material
rather than portfolio items, so they are an accepted exception to the Cloudflare-only rule, which
governs new deployments. Every other site in the fleet — all 14 portfolio URLs — is on Cloudflare
or GitHub Pages.

---

## Auto-deploy

Eight repos deploy to Cloudflare Pages with the same workflow (`.github/workflows/deploy.yml`):

```yaml
on: push -> main
jobs.deploy:
  - checkout
  - setup-node 20
  - uses: cloudflare/wrangler-action@v3
    with:
      apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
      accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
      command: pages deploy . --project-name=<project> --branch=main
```

Secrets per repo: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
**No `NETLIFY_*` secret remains in any repo** — verified across all eight deploy repos, 5 Dec 2026.

**Why Actions rather than the Cloudflare Pages Git integration:** the integration needs a browser
authorisation step. Actions need two repo secrets, which can be set entirely from the CLI. Same
outcome, no manual step, and the workflow file is visible in the repo — which is itself a portfolio
signal.

**A Pages project must exist before the workflow can deploy to it:**
`wrangler pages project create <name> --production-branch=main`.

The old Netlify build hooks (portfolio, cert-mastery) are vestigial — Cloudflare Pages redeploys on
every push, so no manual hook is needed.

---

## Still to do

| # | Item | Why | Effort |
|---|---|---|---|
| 1 | **Custom domain** | `leyeajibola.dev` (~€10/yr) is stronger on a resume than a platform subdomain | 10 min + DNS |
| 2 | **Streamlit Community Cloud deploys** | MarketSage, ETF/MutualFund/100Bagger, UnifiedInvestmentPlatform, DocSummarization, DataInsight — 6 more live demos | ~15 min each (OAuth once) |
| 3 | **Hugging Face Spaces** | Aso Oke demo ships there on 13 Dec 2026; the site already links it | built into the project |
| 4 | **`Nia The Investigator`** | Live but has no GitHub repo — push it so the demo has a source link | 20 min |
| 5 | **Repo READMEs** | Several public repos have no README (tappers-apprentice, ds4a_work) | 30 min |
| 6 | **`sermon-listener`** | Public but not featured — decide if it belongs | 5 min |
| 7 | **Open Graph image** | Portfolio has no `og:image` — add a screenshot for link previews | 15 min |
| 8 | **Resume PDF** | Aso Oke ships a whitepaper + field reports; assemble a 1-page PDF resume from `CAREER-ASSETS.md` | 1 hr |
| 9 | ~~Delete `ars` + `report_analyzer`~~ | **Done 23 Oct 2026** — both permanently deleted from GitHub once the `delete_repo` scope was granted; local backups retained in the session workspace | — |
| 10 | ~~Stale "Word Up" names in `bible-app`~~ | **Done 9 Nov 2026** — `public/privacy.html` title and body, and `public/sw.js` `CACHE_NAME` → `bible-in-african-languages-v12`. `package.json` and `capacitor.config.ts` were already correct | — |
| 11 | **Store landing page has no repo** | `wordupbibleapp` is deployed but the source is not version-controlled — push it so the Play listing's website link has a source | 20 min |
| 12 | **Repoint the Play listing's website field** | Still `https://wordupbibleapp.netlify.app/`. The migration target is `https://wordup.leyesapps.com/` — note the Netlify URL now **301s there anyway**, so the listing link already resolves to Cloudflare and this is cosmetic, not breakage | 5 min |
| 13 | ~~**Delete the Netlify Bible mirror**~~ | **Done** — `bibleinafricanlanguages.netlify.app` no longer exists; the Netlify account holds only 4 sites (see *Remaining Netlify sites*) | — |
| 14 | **Version the store landing page** | Same as #11 — source should live in a repo, not only in the session workspace | 20 min |
| 18 | ✅ **Two live sites stay on Netlify — accepted exception (5 Dec 2026)** | `second-grade-prep` and `the-fox-race` are real Netlify deployments with no Cloudflare equivalent. Their source is not on disk, so migrating them would mean reconstructing it first. **Decision: leave them on Netlify.** They are personal teaching material, not portfolio items, so they sit outside the "Cloudflare only, for every new deployment" rule, which governs *new* work. Revisit only if the source resurfaces | none |
| 15 | ⚠️ **`ngx-tracker` is behind Cloudflare Access** | The hub and the profile README link to `https://ngx-tracker.pages.dev`, but anonymous visitors get a **"Sign in — Cloudflare Access"** wall instead of the app. It still returns HTTP 200, so a plain link check will not catch it. Left as-is on 9 Nov 2026 because the app is a private work in progress — **before you apply, either remove the link from the hub and profile or open the app up** | 5 min |
| 16 | ⚠️ **`donne4real/aso-oke` is an empty repo** | The flagship card's "Repository" link lands on a repo with only `.gitattributes` and one 132-byte LFS pointer — no README, no code. The finished README draft (`CAREER-ASSETS.md` Section 1), the whitepaper and both field reports are written but unpublished, and the project folder is not a git repo. A recruiter clicking the strongest card on the site currently finds nothing | 1 hr |
| 17 | **Build Catalyst Radar** | Public repo `donne4real/catalyst-radar`. **The collector, extraction, price join and evaluation harness are built** (7 Dec 2026, commit `02c3e5b`): 35,982 SEC 8-K filings (1994 → 2026-12-04), a daily news corpus read by a live model with two deterministic guards, 1,026,850 daily price bars, a fitted ranker, the B0–B3 baselines and a train/report split — **200 tests passing**. **The measured result is published and it is a null**: the learned ranking beat every baseline on seven held-out years (2020–2026) and none of the gap is established (permutation p = 0.21). What remains: extractor B's live exercise (M5), the dashboard (M8) and the hub card (M9) — the card waits for the dashboard. Design: `OneDrive\Documents\Vibe Coding\Minimax\catalyst-radar\DESIGN.md` | 3–4 sessions left |

---

## Deploying a directory to a Cloudflare Pages project

This is the deploy path for all new work.

```powershell
$WR = 'C:\Users\leyea\OneDrive\Documents\Vibe Coding\Claude\bible-app\node_modules\wrangler\bin\wrangler.js'
node $WR pages deploy <dir> --project-name=<project> --branch=main --commit-dirty=true
```

Three traps on this machine:

1. **`wrangler` is not on PATH.** Use the binary inside the bible-app repo's `node_modules`.
2. **The live credential is `C:\Users\leyea\.wrangler\config\default.toml`** — wrangler 4.129
   wrote it there on 5 Dec 2026. An older copy sits at
   `%APPDATA%\xdg.config\.wrangler\config\default.toml` (last touched 9 Nov 2026) and is stale.
   If `wrangler` reports "Not logged in", export `XDG_CONFIG_HOME=$env:APPDATA\xdg.config`, or
   read `oauth_token` out of the file and pass it as `CLOUDFLARE_API_TOKEN`.
3. **A Pages project must exist before it can be deployed to:**
   `wrangler pages project create <name> --production-branch=main`.

### Legacy: deploying to a Netlify site

Only for the four leftover Netlify sites. The Netlify CLI needs `--no-build`, or it tries to
auto-detect a build command, finds several candidates, opens an interactive `inquirer` prompt, and
dies in a non-interactive session with `ERR_USE_AFTER_CLOSE: readline was closed`. Deploy from a
self-contained directory — framework detection walks upward and finds a parent `package.json`
otherwise. API-created sites need `--site <uuid>`, not the site name.

---

## Caching rule for the hub (important)

The hub has **no build step**, so assets are hand-edited and have no content hash. Two rules keep
visitors off stale content:

1. `index.html` references assets with a version string — `assets/js/projects.js?v=20261110`.
   **Bump `?v=` in all three references whenever you edit `style.css`, `main.js` or `projects.js`.**
   Current value: `20261110b` (bumped 10 Nov 2026 for the plain-language rewrite of all project
   copy, metric labels and the hero, plus the new "In plain English" glossary section, the
   location correction to Virginia, USA, and the CISSP/Security+/AWS certification line).
2. `_headers` sets `Cache-Control: public, max-age=0, must-revalidate` on `/assets/*` as a
   second line of defence.

*What went wrong once:* the first build served `/assets/*` with `max-age=31536000, immutable`.
A returning browser kept the old `projects.js` indefinitely, so an edit to the project list did
not appear even though the deploy was correct. Fixed by both rules above.

Editing only the **data** in `projects.js` needs no version bump — the file is fetched fresh.

---

## Maintenance rules

1. **A new project gets three things**: a GitHub repo, a live URL, and an entry in `projects.js`. Two out of three is not finished.
2. **Never link a repo that is private.** The hub is public; a private link is a dead end for a recruiter.
3. **Every claim on the hub must link to its source.** Numbers come from the project's own reference docs, never from memory.
4. **Health-check the fleet before any interview.** A dead link in a live interview costs more than a missing project.
5. **Keep the hub dependency-free.** If the portfolio is down, every project is still reachable.
6. **Read the metric on the page that publishes it — do not scrape it.** The Play listing was once published as "4.6★" because a regex picked the first `aria-label="Rated N stars…"` out of the page — and that star belonged to a *similar app* in the carousel. The listing has no reviews, so it shows no rating at all. The fix was to open the listing and read the header: **50+ Downloads**, **Everyone**, no stars. A wrong number on a portfolio is worse than a missing one.
7. **The hub is read by people who do not know AI.** Plain language is a *layer*, not a replacement. `kind`, `desc` and every metric label in `projects.js` are written for a non-engineer; the `tags` array keeps the technical vocabulary for engineers; the "In plain English" section 00 holds a 12-term glossary; the flagship prose defines terms inline. Rules that follow: plain language changes the **label**, never the **value** (32.0% stays 32.0%); plain language must never become a **false** claim ("six IT certifications" → "six professional certifications", because NCE and NCMHCE are not IT; "I shipped" → "was the one selected to ship", because Aso Oke launches 13 Dec 2026). Every new term gets a glossary entry on first appearance.

### Health check

```powershell
$urls = @(
 'https://leyeajibola.com',
 'https://bible.leyesapps.com',
 'https://wordup.leyesapps.com',
 'https://verses.leyesapps.com',
 'https://ngx.leyesapps.com',
 'https://certs.leyesapps.com',
 'https://powerball.leyesapps.com',
 'https://vocab.leyesapps.com',
 'https://plan.leyesapps.com',
 'https://nia.leyesapps.com',
 'https://news.leyesapps.com',
 'https://sermons.leyesapps.com',
 'https://marketsage.leyesapps.com',
 'https://calendar.leyesapps.com',
 'https://donne4real.github.io/exam-prep-ng/',
 'https://donne4real.github.io/PocketOffice/'
)
foreach ($u in $urls) {
  try { $r = Invoke-WebRequest $u -TimeoutSec 20 -UseBasicParsing
        $wall = if ($r.Content -match 'Cloudflare Access') { 'LOGIN WALL' } else { '' }
        "{0,-48} {1} {2}" -f $u, $r.StatusCode, $wall }
  catch { "{0,-48} DEAD" -f $u }
}
```

**Check the body, not just the status code.** A site behind Cloudflare Access returns `200` with a
sign-in page, so a status-only health check calls it healthy. The `LOGIN WALL` marker above is what
catches that — it is the check that would have flagged `ngx-tracker` on 9 Nov 2026.

---

## Related documents

- `PROJECT-INDEX.md` — the full project inventory (24 sections, paths, live URLs, git remotes)
- `OneDrive\Documents\Vibe Coding\Minimax\catalyst-radar\DESIGN.md` — design and decision record for Catalyst Radar (5 Dec 2026, pre-build)
- `CAREER-ASSETS.md` (in `aso-oke-project\`) — résumé bullets, talk outline, interview Q&A
- `RESUME-AND-PRESENTATION.md` (in `aso-oke-project\superseded\`) — the Aso Oke résumé kit

---

## Next Session Handoff (Saved 23 Nov 2026)

All 14 custom domains on `leyeajibola.com` and `*.leyesapps.com` are live and verified `HTTP 200` on Cloudflare. **Resume here tomorrow before deleting Netlify:**

1. **Google Play Console:** Update Bible App website from `https://wordupbibleapp.netlify.app/` → `https://wordup.leyesapps.com/` (or `https://bible.leyesapps.com/`).
2. ~~**Swap GitHub Actions deploy workflows (`netlify-cli` → `cloudflare/wrangler-action@v3`)**~~ — **DONE 24 Nov 2026** across all 6 repos (`portfolio`, `cert-mastery`, `powerball-predictor`, `daily-plan`, `bible-verse-detector-web`, `vocabulary_app`) and legacy `NETLIFY_AUTH_TOKEN`/`NETLIFY_SITE_ID` secrets deleted.
3. ~~**301 redirect bridges & Netlify teardown**~~ — **DONE 24 Nov 2026**: deployed verified `301!` redirects on `leye-ajibola.netlify.app` → `https://leyeajibola.com/` and `wordupbibleapp.netlify.app` → `https://wordup.leyesapps.com/`; deleted all 12 migrated/duplicate Netlify sites; left `second-grade-prep` and `the-fox-race` untouched on Netlify for now.
4. **Optional Cloudflare polish:** Cloudflare Access on `ngx.leyesapps.com` / `calendar.leyesapps.com`, `marketsage.leyesapps.com` → `https://marketsage.streamlit.app/` 301 redirect rule, and Email Routing (`hello@leyeajibola.com`, `support@leyesapps.com`).
5. **Catalyst Radar's pipeline is built and running, and the evaluation is published** (7 Dec 2026, commit `02c3e5b`). The public repo `donne4real/catalyst-radar` is *not* an empty repo like `aso-oke` was — it holds a working pipeline (35,982 SEC 8-K filings, a daily news corpus read by a live model, 1,026,850 price bars) and a full evaluation harness, with 200 tests passing. **The result is a null, published as such**: the learned ranking beat every baseline on seven held-out years and none of the gap is established. It still gets no hub card until the dashboard is actually deployed. Next stage is extractor B's live exercise and then the dashboard. Full spec: `OneDrive\Documents\Vibe Coding\Minimax\catalyst-radar\DESIGN.md`.
