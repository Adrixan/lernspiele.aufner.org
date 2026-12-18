# Session handoff: lernspiele.aufner.org

Last updated: 2026-12-18

## 2026-12-18 release 20261218171241-1161183 (trainer-engine kids reward emoji, Peter's option B)
- Built trainer-engine main@b64f2b5 (kids apps show the reward emoji again, teens keep line icons; includes the unslop pass 4800e17). 732 files SHA-256 match, 34 game URLs plus 1 redirect HTTP 200, backup `~/lernspiele-backup-20261218171241-1161183.tar.gz`, 0 extraneous files.

## 2026-12-18 release workflow actions upgraded (Peter approved the majors, decision sweep)
- .github/workflows/release.yml: actions/checkout v7.0.1 (3d3c42e), actions/setup-node v7.2.0 (8fccf15), pnpm/action-setup v6.1.1 (73e4699), SHA-pinned with version comments; SC2155 fix in the source-checkout step. actionlint 1.7.12 clean. Verified by a temporary push-triggered smoke workflow on branch tmp/actions-smoke (run 50334000468: Node 22.24.0, pnpm 10.30.3), branch deleted afterwards. Merged 444f7b1. Note: pnpm/action-setup's README points to the successor pnpm/setup; a later switch is optional.

## Done
- 2026-12-14: Handduett (kids/handduett) also submitted to Google Play as a separate app (EUR 2.99); details in `~/code/handduett-android/.agents/session-handoff.md`.
- 2026-12-14, session end (lernspiele-aufner-org-44, stopped by the Greeter): Handduett live on the portal (release 20261214060113-314319), in Play review, play-publisher service account covers it (E2 done). Intent: web game plus paid Android app from the "Beidhändig üben" worksheets. Open: none for Peter. Next (any session): once Google approves Handduett, add its Play link to code-alongsi.de/apps and llms.txt, move it from IN_REVIEW in that repo's tests, `npm run deploy` (entry in code-alongsi.de handoff); tick "Live on Play" in the first-release checklist. Skill play-first-release fixed for the December Play Console UI (dotfiles b2704d4).
- Existing one-command release pipeline: `npm run release` fetches latest default-branch commits into disposable worktrees, runs checks/builds, assembles and validates games, backs up, deploys, and verifies SHA-256 checksums. Dry-run: `npm run release:dry-run`; local build without deploy: `npm run release:build`.
- Published and deployed self-hosted font fixes for In Memoriam Pascal and LinguaFusion. Their independent styles are retained. LinguaFusion's PWA base, icon, scope, and start URL are relative for its `/teens/linguafusion/` path.
- Full production release `20261020210602-1568379` completed. Verified checksum list remotely; all 27 live game routes return HTTP 200 and HTML responses contain no Google Fonts references.
- Font changes pushed to `Adrixan/in-memoriam-pascal` (`3622744`) and `Adrixan/LinguaFusion` (`b668484`); local Pascal.js submodule modification remains untouched.
- Push-dispatch notification workflows are published on all source repos: trainer-engine `2fa106d`, Venomous Snake `24722de`, Pascal `8137b7c`, LinguaFusion `894c575`.
- Site pipeline merged to `main` as `e7b8a89`; dispatch-token setup docs merged as `3c2f65e`; post-deploy HTTP route checks merged as `41c9b74`.
- Verified cloud-session commit b5b6aad (landing page restyle "Bioluminescent Night", SW scope fixes for 24 trainer games, manifests/icons, lang=de).
- Fast-forward merged into `main` and pushed (94be920..b5b6aad).
- Deployed b5b6aad to production on 2026-10-16:
  - Host: SSH alias `aufner.org` (user hosting164940, chrooted Plesk shell, nginx). Docroot: `~/lernspiele.aufner.org/`. No rsync on server; deploy is `git archive | ssh ... tar -x` overlay.
  - Deploy script: `.scratch/deploy.sh` (git-ignored). Steps: drift check vs previous deployed rev, server-side backup, overlay upload, md5 verify of all deployed files.
  - Backup: `~/lernspiele-backup-20261016-b5b6aad.tar.gz` on the server (outside docroot, 1029 entries), restores the 94be920 state.
  - Verified: 914/914 files match HEAD by md5; live URLs return 200 with correct MIME types; live landing page loads with no console errors and no external requests.
- Jumphost `m11x` was not needed in the end; on 2026-10-14 aufner.org refused all connections (port 22 and 443) for 20+ min, likely hoster maintenance.
- Added Cast-Game to the catalog and release pipeline. Site `main` is `88b2b7f`; manifest has 5 sources and 28 paths, including `/teens/cast-game/`. Card identifies the English-language game and says the historical Archive summaries are not independently verified; no PWA/offline claims.
- Fixed release deploy script upload-stdin and checksum path handling; HTTP verification uses a browser user agent. Manifest/catalog validation is data-driven.
- Dependency audits fixed and pushed: trainer-engine Zod 4.6.7 (`0df1232`); Venomous Snake body-parser 1.20.9 (`45e3964`); Pascal serialize-javascript 7.1.4 (`3daac4b`); LinguaFusion fast-uri 3.1.9 and serialize-javascript 7.1.4 (`ec6f228`). All fresh-install audits and configured source checks passed. Later handoff-only commits are also merged to main.
- Cast-Game passed clean install, audit, typecheck, 26 tests and production build. Browser-tested nested route launch, save/load persistence and mobile layout with no JS errors. Full local release validated 28 entries, 32 HTML files and no Google Fonts references.
- Production release `20261024112255-2338698` succeeded on 2026-10-24. All 754 deployed files matched SHA-256; all 28 game routes returned HTTP 200. Backup: `~/lernspiele-backup-20261024112255-2338698.tar.gz`.

- Production release `20261027104933-3010359` on 2026-10-27 shipped trainer-engine v2.0.0 (`4e6f2c0`, canonical exercise ids, progress reset); other sources changed only in handoff files. 754 files matched SHA-256, all 28 routes HTTP 200, live `teens/technik` serves the new ids. Backup: `~/lernspiele-backup-20261027104933-3010359.tar.gz`. Automatic dispatch from trainer-engine was skipped (no `LERNSPIELE_DISPATCH_TOKEN`), so this was a machine-run release.

- 2026-10-27: removed `.kilocode/`, `.gitignore`, `.gitmodules` and empty `daz/` from the production docroot (copies in `~/lernspiele-backup-20261027104933-3010359.tar.gz`); only `favicon.ico` remains outside the release (kept: browsers request it). Added `teens/religion-evangelisch` and `teens/religion-islam` to the manifest and landing page (merged `87d75e7`; Catholic card renamed "Katholische Religion"); release `20261027111236-3022732`: 788 files match SHA-256, all 30 routes HTTP 200. `game-list.md` updated locally (git-ignored).

## Open points
- Cast-Game's own handoff estimates 1.86 h and lists source verification and broader accessibility review as pending; current product decision supersedes the former 15 h target. User approved publishing with an explicit Archive verification notice. Consider source review/accessibility work in a future game-quality task.
- Hosted GitHub Actions secrets remain unconfigured, but machine-run release is independent. Setup is documented in `docs/RELEASE.md`.
- No licence files shipped next to the self-hosted fonts in `fonts/`.
- Service-worker install was verified only by a Node simulation (`.scratch/sw-sim.mjs`); not yet in a real browser on the live site. Workbox SWs (Pascal, LinguaFusion, venomous-snake) not exercised.
- Local exit state: site `main` is synchronized with `origin/main`; the only untracked site file is this local `.agents/session-handoff.md`. Existing Venomous Snake edits (`.serena/project.yml`, `nx.json`) and Pascal.js submodule modification remain untouched. Temporary remediation worktrees have been removed. Release artifact and browser-test evidence remain in ignored `.scratch/`.

## 2026-10-28 dependency unpinning check
- Applied the no-exact-pins policy: nothing to change. The root `package.json` (release scripts) declares no dependencies and there is no lockfile; `teens/venomous-snake/package.json` is a deployed build snapshot with caret ranges only and no lockfile; `teens/in-memoriam-pascal/external/pascal.js/` is a vendored third-party copy and stays untouched. No commit. Not in scope: `.github/workflows/release.yml` uses `actions/checkout@v4`, `actions/setup-node@v4`, `pnpm/action-setup@v4` (major tags); check whether newer majors exist.

## Housekeeping 2026-11-01
- `.scratch/` removed. Releases and deploys run through `scripts/release-site.mjs`; the old `.scratch/deploy.sh` and `.scratch/sw-sim.mjs` are gone.

## 2026-11-01 production release `20261101072332-216473`
- Sources: trainer-engine `1705319`, venomous-snake `a64cb56`, in-memoriam-pascal `bf7f714`, linguafusion `72f0e6f`, cast-game `4b2093b`. 785 files match SHA-256, all 30 routes HTTP 200. Backup: `~/lernspiele-backup-20261101072332-216473.tar.gz`.
- First attempt stopped at the audit gate, production untouched. Fixed in the sources with overrides for minimatch (GHSA-g3hv-75wg-m249) and glob (GHSA-3g3m-2fjr-6pw4), not with `RELEASE_AUDIT_STRICT=0`.
- Manifest: Pascal and LinguaFusion now run their own `npm run audit`, because raw `npm audit` cannot honour the accepted deepmerge exception.
- This release was the first to ship the Node 24, Vite 8 and TypeScript 6 upgrades of the other games. Beyond their test suites only HTTP routes were checked live; venomous-snake was checked in a browser.
- One legacy file remains in the docroot (`favicon.ico`, kept on purpose per the 2026-10-27 note).

## 2026-11-01 production release `20261101101744-252581`
- Venomous Snake `95ead96` (dormant features, ast writing rules, XP fix); the other sources unchanged since `20261101072332-216473`. 785 files match SHA-256, all 30 routes HTTP 200. Backup: `~/lernspiele-backup-20261101101744-252581.tar.gz`.

## 2026-11-01 production release `20261101110425-290099`
- Venomous Snake `d984548` (full German translation); the other sources unchanged. Backup: `~/lernspiele-backup-20261101110425-290099.tar.gz`.

## 2026-11-03 Sudoku added
- New source `sudoku-grove` (`../sudoku-grove`, public `Adrixan/sudoku-grove`) and route `teens/sudoku`; landing card added, teens badge corrected to 23 (merge `4b85f50`). Releases `20261103204544-117624` and `20261103205921-190890` (sudoku-grove `1cdaa43`): 817 files match, all 31 routes HTTP 200.
- Standing order (Peter): publish after every verified change of a game repo.

## 2026-11-04 Ko-fi support link (prepared, NOT deployed)
- Task from Peter via the Greeter: Ko-fi link (https://ko-fi.com/prof_aufner, from prof.aufner.org) on lernspiele, all games, lernmaterial and all materials, default for all releases.
- Branch `feat/kofi-support-link` pushed in lernspiele.aufner.org (b2e77ea), lernmaterial.aufner.org (da4aabe), venomous-snake (34ee456). Not merged to main: releases build from default branches.
- Mechanism: `scripts/support-footer.mjs` (identical in both site repos) injects the line at release time, inside `<footer class="footer">` or as a band, styles in `/css/support-footer.css`; release fails if a page lacks it. Venomous Snake is a fixed full-screen app: link in its main menu, manifest `supportFooter: "in-app"`, release checks the bundle.
- Verified: snake lint/type-check/test/build, lernmaterial tests and `release:build`, lernspiele injection on a copy of release 20261103205921-190890 with screenshots (desktop and mobile).
- Blocked on Peter: go/no-go, given § 46 SchUG open item (ask the Direktion about personal links on school materials) and Prof. Aufner rule 4 (Ko-fi never pushed at minors; text addresses adults). Kids games (kids/*) also get the line unless Peter excludes them.
- On go: merge the three branches (--no-ff), `npm run release` in lernspiele.aufner.org and lernmaterial.aufner.org (one SSH attempt, fallback DEPLOY_VIA=m11x).
- DEPLOYED 2026-11-04 on Peter's go ("Deploy everywhere", kids games included, § 46 SchUG question accepted by him): merged to main (venomous-snake 63aa115, lernspiele 6227477, lernmaterial 1eecac8). lernspiele release 20261104063004-309030 (818 files match, 31 routes HTTP 200, backup ~/lernspiele-backup-20261104063004-309030.tar.gz); lernmaterial release 1eecac8 (all deploy checks ok). Live curl check: link on landing pages, kids/mathematik, sudoku, cast-game, zaehlen-denken-wahrnehmen, snake bundle; /css/support-footer.css 200 on both hosts.
- 2026-11-04 later: on Peter's request the text link became the official Ko-fi logo (`kofi_logo.svg` from Ko-fi brand asset kit v2, self-hosted, unmodified, 22 px high, alt text with link name and new-tab hint). Live: lernspiele release 20261104064840-316540 (820 files, 31 routes 200), lernmaterial fa024e2; snake precaches the logo.

## 2026-11-05 prof.aufner.org link on every page (task from Peter via the Greeter)
- Shared footer (`scripts/support-footer.mjs`, `css/support-footer.css`) now starts with "Ein Angebot von Prof. Aufner" linking `PROF_URL` = https://prof.aufner.org/ (canonical URL from `~/code/prof.aufner.org/index.html`), new tab, `rel="noopener"`, visually hidden "(öffnet in neuem Tab)" (`.support-sr`); then the Ko-fi line. `assertSupportFooter()` requires both URLs; in-app games (Venomous Snake) must bundle both. Landing `index.html` line and `css/site.css` updated by hand (marked pages get no injected stylesheet).
- Both files are byte-identical with lernmaterial.aufner.org (sha256 cfece2d5… / d9138081…), which adopted them in its release a929c85. Change them in both repos together.
- Venomous Snake main menu: `e47ab91`, merge `d612724` (DE "Ein Angebot von", EN "Brought to you by").
- Merges: lernspiele `78d6f27`. Release `20261105042700-768200`: 820 files match SHA-256, all 31 routes HTTP 200, backup `~/lernspiele-backup-20261105042700-768200.tar.gz`. Local browser check of the built site: link visible and not covered on all 32 pages at 1280 and 390 px (only LinguaFusion's first-start tutorial modal overlays it); live curl confirms the link on landing, kids/mathematik, teens/technik, sudoku, cast-game, Pascal, LinguaFusion and the Snake bundle.
- Ko-fi was already on every page since 2026-11-04; nothing missing.
- (Resolved 2026-11-14: `AGENTS.md` now holds the project rules.)
- Known limit: Pascal and LinguaFusion show a cached start page via their service workers until their next own release (same as for Ko-fi).

## Exit 2026-11-05 (stopped by the Greeter)
- Trajectory: status check, then Peter's task via the Greeter (prof.aufner.org link plus Ko-fi everywhere); done and live, see section above. Nothing in progress; `main` synced with `origin/main`, no open branches.
- Open decisions (Peter): both decided 2026-11-14 (D29 A, D38 A), see the last section.
- Next steps (from open points): font licence files in `fonts/`; check newer major versions of the `@v4` actions in `.github/workflows/release.yml`; live browser test of the service workers; Cast-Game source and accessibility review; `LERNSPIELE_DISPATCH_TOKEN` for automatic releases.

## 2026-11-07: relicensed to PolyForm Noncommercial 1.0.0
- Peter's order: only he may make money from the games. `LICENSE` (deployed at the site root by `rootFiles`) is the verbatim PolyForm Noncommercial 1.0.0 text with two Required Notice lines; `package.json` license `PolyForm-Noncommercial-1.0.0`. New `README.md` (root `.md` files stay ignored, `!/README.md` is the only exception) records code PolyForm NC, landing-page content CC BY-NC-SA 4.0, contributions only with a written agreement, and that versions before 2026-11-07 stay AGPL-3.0 for those who received them.
- Added the missing OFL texts for the self-hosted fonts in `fonts/` (deployed with the `fonts` root entry).
- The committed game builds under `kids/` and `teens/` still show the old AGPL footers until the next `npm run release`, which rebuilds them from the relicensed source repos. Not released by this session: the coordinator releases once at the end.
- Checked: `node --check` on both scripts, `npm run release:dry-run` (all sources resolved to their relicense merges).

## 2026-11-13 Buchstabenfährte and Themetrail added
- New repository `Adrixan/buchstabenfaehrte` (currently private) as two manifest sources: `buchstabenfaehrte` (`npm run build`, `dist`, route `teens/buchstabenfaehrte`) and `themetrail` (`npm run build:en`, `dist-en`, route `teens/themetrail`, English edition). Two landing cards, teens count 25. Merges `9942232` and `ee7775a`.
- Release `20261113141526-786462`: 872 files match, all 33 routes HTTP 200, backup `~/lernspiele-backup-20261113141526-786462.tar.gz`. Live curl check of both routes (title, CSP, sw.js, manifest) ok.
- The first name "Wortfährte" was dropped before any release (taken by another publisher's app).

## 2026-11-14 Peter's decisions D29 A and D38 A (via the Greeter and the Code dispatcher)
- D29 A: `AGENTS.md` created from the rules of this handoff and `docs/RELEASE.md`, `CLAUDE.md` = `@AGENTS.md`, `.gitignore` exceptions for both. Release stays manual (`npm run release` only); `release.yml` stays unused with its `@v4` actions, no Actions secrets, no `LERNSPIELE_DISPATCH_TOKEN`. Recorded as a standing rule in `AGENTS.md`; the item is closed and only reopens when Peter asks for automatic releases (then options B: deploy keys, C: per-repo dispatch token).
- D38 A: all 13 remote branches (ccr-7c0ffc3c-bl6eh2, chore/drop-copilot-kilo, chore/knots-of-alderwick-repo, chore/relicense-polyform-nc, chore/track-agent-state, docs/release-token-setup, feat/add-cast-game-release, feat/multi-game-release-pipeline, feat/post-deploy-route-checks, feat/religion-apps, feat/sudoku, fix/release-browser-user-agent, fix/use-source-audit-gates) and the 5 local ones deleted after `git ls-remote` showed each head as an ancestor of remote `main` `e2c5ee2`; no open PRs. Remote now has only `main`.
- No release: none of the changed files is deployed (the release copies an explicit `rootFiles` list).
- Remaining open points (unchanged, not decided): live browser test of the service workers; Knots of Alderwick source and accessibility review.

## Exit 2026-11-14
- Trajectory: took over D29 A and D38 A from the Code dispatcher; both done, merged to `main`, pushed. Nothing in progress, nothing needs Peter.

## 2026-11-15 web-modernize (Modern Web Guidance, timer run)
- Trajectory: Peter's standing order (2026-11-11), started by the `web-modernize` timer. `legacy-scan --json` on `index.html`, `css/`, `js/`, `fonts/`, `scripts/` returned 0 findings (scanner sanity-checked with a scratch `max-height` accordion, which it flagged). `kids/` and `teens/` are game builds and belong to the game repos' sessions.
- Nothing changed: no branch, no commit, no release (brief rule 5). This handoff paragraph is the only working-tree change and is left uncommitted on purpose.
- Report: `~/sync/ai/web-modernize/2026-11-15/lernspiele.aufner.org.md`.
- Open points unchanged: live browser test of the service workers; Knots of Alderwick source and accessibility review.

## 2026-11-15 production release `20261115044055-2297153` and theme decision (Peter via the Greeter)
- Peter's decisions in the Greeter menu: "Release lernspiele now" and "Keep dark default".
- Release: knots-of-alderwick `05a2373` (scrollbar contrast, CSP `frame-ancestors` moved to `public/.htaccess`) and venomous-snake `b48240a` (interactive input, Pyodide advisory docs), both merged to `main` beforehand; other sources trainer-engine `9fd426c`, Pascal `3b660fe`, LinguaFusion `82cc5df`, sudoku-grove `85f91a4`, buchstabenfaehrte/themetrail `4760be8`. 873 files match SHA-256, all 33 routes and 1 redirect HTTP 200, backup `~/lernspiele-backup-20261115044055-2297153.tar.gz`; `favicon.ico` stays as the one extra docroot file.
- The release ran past the 10 min background limit of the agent shell and was killed in the `finally` worktree cleanup, after deploy and live verification had passed; leftover worktrees were removed by hand. Next time run it with a longer limit (it took about 9 min).
- Live check (curl, desktop User-Agent): `release-info.json` lists the revisions above; knots CSS has the new scrollbar colours; the meta CSP is in place; `/teens/knots-of-alderwick/.htaccess` answers 403.
- Problem for knots-of-alderwick, needs Peter: Plesk's nginx serves the static files directly (`server: nginx`, no CSP header in the response), so the `.htaccess` header never reaches the browser and `frame-ancestors` is not enforced. No loss against before (the meta CSP never enforced it either). Fix options: Plesk "Additional nginx directives" for the domain (`add_header Content-Security-Policy ... always;` scoped to `/teens/knots-of-alderwick/`), or switch off "serve static files directly by nginx" so Apache applies `.htaccess`. Both are Plesk panel settings; afterwards the knots-of-alderwick session should correct its commit note and handoff ("Apache mod_headers").
- Theme: dark default stays (rule added under Catalog in `AGENTS.md`). The proposals in buchstabenfaehrte (merge `64db024`) and sudoku-grove (merge `a2662e2`) are closed in their `.agents/to-do.md` and recorded in their `AGENTS.md`; this repo had no proposal. Both web-modernize reports in `~/sync/ai/web-modernize/2026-11-15/` got a "Decision" section.
- Not touched: sudoku-grove's open Dependabot branch `vite-8.3.7` (not part of this task).

## Exit 2026-11-15
- Trajectory: took over Peter's two Greeter decisions from the brief; both done, `main` pushed in all three repos.
- Open decision for Peter: the nginx CSP header for knots-of-alderwick (above).
- Open points unchanged: live browser test of the service workers; Knots of Alderwick source and accessibility review.

## 2026-11-15 live browser test of the service workers (brief from Peter via the Greeter and the Code dispatcher)
- Tool: `.scratch/sw-live/live-sw.cjs` (ignored; Playwright from `/usr/local/lib/node_modules/@playwright/mcp`). Launch flag `--user-agent=<desktop Chrome>` is required: the context option alone leaves `HeadlessChrome` on the `sw.js` script fetch (checked against a local header probe, `ua-probe.cjs`).
- Per route: fresh context, load, wait for `serviceWorker.ready`, reload, check `controller`, list caches, go offline, reload, check status, `fromServiceWorker`, rendered text and failed requests. Run against the live release of 14:00 UTC (built by another session: venomous-snake `6125a91`, buchstabenfaehrte/themetrail `c26c500`, sudoku-grove `a2662e2`, rest as in `20261115044055-2297153`).
- Result: 34 of 34 pass. 31 routes have a SW; all register in their own scope, control after reload and serve the page offline with zero failed requests. Caches: trainer games 18 entries each; Pascal Workbox precache 65; LinguaFusion Workbox precache 17; Venomous Snake static 17 (shell, bundles and all Pyodide files); sudoku 27; buchstabenfaehrte and themetrail 16. Landing page and Knots of Alderwick have no SW (no offline claim on their cards).
- Venomous Snake in depth (`snake-run.cjs`): offline reload, Tutorial, lesson "01. First Contact", `print("offline ok", 6*7)` runs and prints `offline ok 42`; no console errors. The one `ERR_ABORTED` on `pyodide.asm.wasm` in the generic run is an in-flight request cancelled by the reload, not a cache gap: Pyodide is precached at install.
- Closes the open point "service workers only verified by a Node simulation".
- Observation for the trainer-engine session (not acted on): the trainer header bar renders light grey above the dark body (`offline-teens_technik.png`); check whether that matches the dark default.

## Knots of Alderwick CSP header: decided, waiting for Peter's Plesk change
- Peter chose option A on 2026-11-15 (AskUserQuestion): an nginx directive scoped to the game.
- Current live state (checked 14:03 UTC): `HEAD` requests (`curl -I`) return the CSP with `frame-ancestors 'none'` because Apache answers them with `.htaccess`, but real `GET` requests are served by nginx without any CSP header. A browser iframe of `/teens/knots-of-alderwick/` still loads (`.scratch/sw-live/frame-test.cjs`). Verify with GET (`curl -sS -o /dev/null -D - -A '<desktop UA>' URL`), never with `-I`.
- Needs Peter: Plesk > Websites & Domains > lernspiele.aufner.org > Hosting & DNS > Apache & nginx Settings > "Additional nginx directives", paste, OK (Plesk runs `nginx -t` and refuses a broken config):
```
location ^~ /teens/knots-of-alderwick/ {
    add_header Content-Security-Policy "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'" always;
    add_header Strict-Transport-Security "max-age=15768000; includeSubDomains" always;
    location ~ /\.ht { deny all; }
}
```
  `^~` keeps Plesk's static regex location out, so nginx serves the files itself with the header; HSTS is repeated because a location-level `add_header` drops inherited ones; the nested rule keeps `.htaccess` at 403. The policy string must stay identical to the game's `.htaccess` and meta CSP (knots `src/test/securityHeaders.test.ts`).
- After the change (next session): GET check on `/teens/knots-of-alderwick/`, an asset and `.htaccess` (403), `frame-test.cjs` must show the knots iframe blocked and sudoku still loading, the landing page and other games must have no CSP header; then tell the knots-of-alderwick session to note that production enforces the header through the Plesk nginx directive (its commit note says "Apache mod_headers").

## Exit 2026-11-15 (afternoon)
- Trajectory: took over the SW live test from the dispatcher brief; done, all pass. Asked Peter the knots CSP question; answer A, steps above.
- Open decisions: none.
- Needs Peter: the Plesk nginx directive above.
- Open points: Knots of Alderwick source and accessibility review (belongs to the knots-of-alderwick repo session); trainer header colour observation (trainer-engine session).
- No code changed, no release (handoff only, not deployed).

## 2026-11-15 Venomous Snake releases (briefs from Code: venomous-snake, standing publish order)
- Three releases in a row because snake `main` moved twice while they ran (peer messages): `20261115162343-2752162` (snake `850ef25`, 880 files, backup `~/lernspiele-backup-20261115162343-2752162.tar.gz`), `20261115163556-2763686` (snake `23c238a` with the switcher fix, Pascal `b63913b`, 688 files, backup `~/lernspiele-backup-20261115163556-2763686.tar.gz`), and the current one below. Each: all 33 routes and 1 redirect HTTP 200, SHA-256 match, only `favicon.ico` extra.
- Live now: release `20261115164821-2782248`, 688 files match, 33 routes plus 1 redirect HTTP 200, backup `~/lernspiele-backup-20261115164821-2782248.tar.gz`. Sources: trainer-engine `9fd426c`, venomous-snake `541f711`, in-memoriam-pascal `b63913b`, linguafusion `82cc5df`, knots-of-alderwick `05a2373`, sudoku-grove `a2662e2`, buchstabenfaehrte/themetrail `158a30a`.
- 880 -> 688 files: Pascal `f401b52` dropped its unused public copy of Pascal.js (192 vendored files under `teens/in-memoriam-pascal/external/pascal.js/`, which also held the `underscore` advisory of the security scan); the deploy removed them from the docroot.
- Live checks (desktop UA, `.scratch/sw-live/`): `pyodide/LICENSE.txt` 200, 1828 lines, contains "Third-party notices for the Pyodide runtime"; main bundle carries the Ko-fi and prof.aufner.org URLs; `snake-lang.cjs` with de-AT and en-GB: German or English title screen, German manifest (`lang` de), lazy chunks `de-*.js` and `en-*.js` 200, EN/DE switcher visible top right (x 1183/1223, y 17, not covered), active language `aria-pressed`, EN click shows "New Game", no console errors. SW: Snake static cache 20 entries, offline reload and offline Python run (`offline ok 42`) pass; Pascal Workbox precache 51 entries, offline reload passes.
- Note from Code: venomous-snake: its build now fails on purpose if Pyodide is not 314.0.7 until the licence texts are re-vendored; a release stopped there belongs to that session.
- Unchanged at the time: Needs Peter = Plesk nginx directive for the knots CSP (closed 2026-11-29, gap accepted).

## 2026-11-22 security scan 2026-11-21 wrapped up
- Trajectory: Peter's "Wrap the weekly security scan up" (via Greeter). The scan's own session of 2026-11-21 hit the usage limit and changed nothing (tree was clean). Finding: npm `underscore` 1.1.7 (GHSA-qpx9-hpmf-5gmw, high) in `teens/in-memoriam-pascal/external/pascal.js/package-lock.json`, part of a stale committed snapshot, never deployed (release ships landing files plus fresh source builds; live URL 404).
- Decision (Peter, AskUserQuestion): delete all stale committed game snapshots. Commit `9184a33`, merge `b061668`: `kids/` and `teens/` removed (670 files) and git-ignored, README and AGENTS.md rule updated. Ignored local Pascal.js leftovers deleted too; `in-memoriam-pascal` submodule untouched.
- Verified: `npm run release:build` (`20261122083434-71507`) passes, 33 entry points, 38 HTML, all audits clean; scanner dry run on this repo 0 advisories. No release: the shipped site is unchanged. Report `~/sync/ai/security-scan/2026-11-21/lernspiele.aufner.org.md`, linked from `index.md`; `.agents/security-scan.md` removed (resolved).
- Unchanged at the time: Needs Peter = Plesk nginx directive for the knots CSP (closed 2026-11-29, gap accepted).

## 2026-11-28 rollback archive retention (brief from code-vps-maintenance, C7)
- Trajectory: the infrastructure inventory found 31 unpruned `~/lernspiele-backup-*.tar.gz` (744 MB, all in the nightly backup); vps-maintenance deleted 28 on Peter's go and kept 20261115182541, 20261115185359, 20261115190801. Task: make the release prune them.
- Done: the remote deploy script moved verbatim into `scripts/deploy-script.mjs` (generated output byte-identical to before up to the new block, checked) plus `prune_backups`: after `sha256sum -c` passed it keeps the newest `BACKUP_KEEP` = 3 well-formed archives by name, never the current one, nothing when the current archive is missing; pruning errors only warn. Inputs (release id, docroot, paths) are validated before the script is generated.
- Tests: `npm test` (`node --test`, 8 tests) runs the generated script with bash in a temporary home: verified deploy prunes to 3 and leaves old-format names, symlinks and other files alone; failed checksum rolls back and deletes nothing; current kept under clock skew; nothing deleted at 3 or fewer; refusal without the current archive; unsafe inputs rejected. `npm run release:dry-run` passes.
- Not released (brief: the next normal release exercises it; the shipped site is unchanged). Expect that release to log "Pruned old backup lernspiele-backup-20261115182541-...", leaving 20261115185359, 20261115190801 and the new one.
- Unchanged at the time: Needs Peter = Plesk nginx directive for the knots CSP (closed 2026-11-29, gap accepted).

## 2026-11-29 knots CSP live check: directive not active
- Peter: "Proceed with the checks for knots of alderwick and have its session display the nginx directives when done".
- GET checks with a desktop user agent: `/teens/knots-of-alderwick/` and `index.html` return 200, nginx, HSTS, but no CSP header. `.htaccess` returns 403. The landing page, sudoku, venomous-snake and the cast-game redirect have no CSP header. `frame-test.cjs`: the knots iframe still loads, and so does sudoku. The Plesk directive is therefore not in place.
- Handed to `Code: knots-of-alderwick` (started with `--brief`): its open source and accessibility review, then it shows Peter the directive (checked against its current policy), corrects its note "Apache mod_headers", and messages this session once Peter has pasted it.
- Next step here: on that message, re-run the GET checks (game, an asset, `.htaccess` 403, no CSP on other pages) and `frame-test.cjs` (knots blocked, sudoku loads).

## 2026-11-29 Cast-Game repository deleted (request from the Code session, Peter's order)
- Removed the dead `git clone ... Adrixan/Cast-Game.git` line from `.github/workflows/release.yml` (it would fail under `set -euo pipefail` once the repo is gone; nothing else changed in the workflow, per D29 A), and `docs/RELEASE.md` now says the repo was deleted on 2026-11-29. The `teens/cast-game` redirect in `release-manifest.json` stays. No release needed.
- Observation (not acted on, workflow is unused by D29 A): the workflow clone list also lacks knots-of-alderwick and buchstabenfaehrte, so it would need updating before automatic releases are ever enabled.

## 2026-11-29 production release `20261128233218-3217583` (knots-of-alderwick 64ad784, standing publish order)
- Requested by `Code: knots-of-alderwick`: lazy chunks for the Archive and the simulator, accessibility review fixes, and corrected Archive sources. Sources: trainer-engine `dd7d872`, venomous-snake `541f711`, in-memoriam-pascal `dc1ab4d`, linguafusion `057a567`, knots-of-alderwick `64ad784`, sudoku-grove `7c86143`, buchstabenfaehrte/themetrail `3bfa021`. 708 files match SHA-256; 33 routes and 1 redirect return HTTP 200; only `favicon.ico` is extra. Backup: `~/lernspiele-backup-20261128233218-3217583.tar.gz`.
- Live (desktop UA, GET): knots index, `CaseStudyExplorer-yoWDASM8.js`, `PolicySimulator-D0eTxlB_.js` and the main bundle return 200; `.htaccess` returns 403. The CSP header is still absent until Peter's Plesk change.
- Pruning bug found in this first run: the chrooted shell has no `/dev/fd`, so `mapfile < <(... sort -r)` failed and the loop ran over the ascending glob order. No harm this time: with 4 archives only the protected current one sat past index 3. With more archives it would have deleted the newest ones. Fixed in `deploy-script.mjs`: the selection is now pure bash (insertion sort, `LC_ALL=C`), the delete list is computed first, it aborts when the list is inconsistent or unsorted, and it no longer needs process substitution or external `sort`. Two new tests: one with PATH reduced to `rm` and shuffled creation order, which fails on the old code, and one where a failing `rm` stops pruning. 10 of 10 pass. A dry run on the server (rm stubbed) selects `20261115182541-2941566` and keeps 185359, 190801 and 233218. Nothing was deleted; the next release prunes for real.
- Server facts: `$HOME` is `/`, so paths print as `//lernspiele-backup-...`. GNU bash 5.2.15. `/usr/bin/sort` exists, `/dev/fd` does not.

## 2026-11-29 knots CSP re-check after option B: still not enforced
- Option A was impossible: Netcup's Plesk has no "Additional nginx directives" box. Peter took option B and unticked "Serve static files directly by nginx".
- Result (GET, desktop UA, 03:50 UTC): knots index has no CSP header; the iframe still loads; assets, the lazy chunks and `.htaccess` (403) are fine; no CSP on other pages. Service workers are unaffected: `live-sw.cjs` on 4 routes passes and `sw.js` and the wasm have the right MIME types.
- Cause: Plesk's mod_aclr2. HEAD shows `x-accel-version: 0.01` and an Apache ETag; GET shows an nginx ETag. Apache offloads static files to nginx via X-Accel-Redirect, so its headers are dropped.
- Proposed to the knots session: (1, recommended) Plesk "Additional headers", domain-wide `Content-Security-Policy: frame-ancestors 'none'` (no project embeds lernspiele in an iframe); (2) `AccelRedirectSet Off` in the knots `.htaccess` (unverified, risk of 500); (3) re-tick "serve static by nginx" afterwards.
- Side finding (lernmaterial.aufner.org, not touched): its `.htaccess` CSP is not delivered on GET either.
- Needs Peter: pick an option. Next step here: re-run the checks when the knots session says it is changed.
- CLOSED (Peter, via the knots session, AskUserQuestion): "Accept the gap". No domain-wide header and no AccelRedirectSet; recorded in knots-of-alderwick `DECISIONS.md` (`d38f55b`). `.htaccess` and `deploy/plesk-nginx-directives.conf` stay for hosts that honour them. Peter re-ticks "Serve static files directly by nginx". The lernmaterial finding was passed to Peter; that project's session decides.

## 2026-11-29 production release `20261129053043-3529877` (TypeScript 7 upgrades, standing publish order)
- Requests: knots-of-alderwick `2ff00cf` (TS 7), venomous-snake `3d14784` (TS 7 + Oxlint), trainer-engine `09efce8` (TS 7 + Oxlint). Built: trainer-engine `101316d`, venomous-snake `5c66816`, in-memoriam-pascal `dc1ab4d`, linguafusion `0e3ada5`, knots-of-alderwick `bc3cace`, sudoku-grove `7c86143`, buchstabenfaehrte/themetrail `3bfa021`. All requested commits are ancestors of what was built. 708 files match SHA-256; 33 routes and 1 redirect return HTTP 200. Backup: `~/lernspiele-backup-20261129053043-3529877.tar.gz`.
- First real pruning run: deleted 20261115185359 and 20261115182541. The server now holds 20261115190801, 20261128233218 and 20261129053043.
- Live (desktop UA): knots index, both lazy chunks, main JS and CSS return 200; `.htaccess` returns 403. `live-sw.cjs` on venomous-snake, kids/deutsch and teens/chemie: service workers control the pages and serve them offline, with no console errors.
- Failed attempt before this one: `20261129042536-3403570` stopped before the deploy at in-memoriam-pascal `tests/engine/solution-contract.test.ts` (5317 ms against vitest's 5000 ms default, load 22 to 27 on 4 cores from parallel sessions). Production was untouched. The retry waited for lower load and passed. For the in-memoriam-pascal session (not acted on): that test runs close to the default timeout and fails under load; it would need an explicit timeout.

## 2026-11-29 production release `20261129092829-3675658` (venomous-snake c699008, standing publish order)
- Built: trainer-engine `01a695d`, venomous-snake `f82da1b` (contains `c699008`), in-memoriam-pascal `aaa97dd`, linguafusion `0e3ada5`, knots-of-alderwick `4d25684`, sudoku-grove `7c86143`, buchstabenfaehrte/themetrail `3bfa021`. 708 files match SHA-256; 33 routes and 1 redirect return HTTP 200. Backup: `~/lernspiele-backup-20261129092829-3675658.tar.gz`; pruned 20261115190801, so the server holds 20261128233218, 20261129053043 and 20261129092829.
- Live `snake-run.cjs`: offline reload, Tutorial, Python prints `offline ok 42`, no console errors. Two offline request failures (`venomous-snake/` and `kofi_logo-CukwY6nY.svg`, ERR_INTERNET_DISCONNECTED) although the logo is in `precache-manifest.json`; most likely the SW's own network attempts before its cache fallback. Passed to the snake session as an observation.
- Failed attempt before it (10:27, production untouched): trainer-engine `appStoreLegacyPin.test.ts:64`, `JSON.stringify(merged)` must not contain '2468'. All earlier assertions passed (plain PIN removed, pinHash 64 hex). The retry passed on the same commit, so this is a flaky assertion: the random salted hex hash contains '2468' about 0.1 % of the time. Handed to `Code: trainer-engine` (rc code with brief) to fix in its repo.

## Exit 2026-11-29 (Greeter: check all code sessions)
- Status: done. Live is release `20261129092829-3675658`. Every source's live commit equals its `origin/main` (checked with ls-remote): trainer-engine `01a695d` (contains `09efce8`, TS 7 + Oxlint), venomous-snake `f82da1b`, in-memoriam-pascal `aaa97dd`, linguafusion `0e3ada5`, knots-of-alderwick `4d25684` (contains `2ff00cf`), sudoku-grove `7c86143`, buchstabenfaehrte/themetrail `3bfa021`. This repo is clean and pushed.
- Security scan 2026-11-28: lernspiele.aufner.org has no findings.
- Address sweep (Sandgasse 25/8 to Rudolfstraße 48): neither address occurs in this repo or in the live release build. Nothing to do here; a game whose imprint changes gets released through its normal release request.
- Today: rollback archive retention (newest 3, pure bash, 10 tests, first real pruning verified on the server); Cast-Game clone dropped from the workflow; knots CSP gap accepted by Peter (mod_aclr2 diagnosis); 3 releases.
- Open for other sessions: trainer-engine flaky test `appStoreLegacyPin.test.ts:64` (brief queued, the session did not start for lack of RAM); in-memoriam-pascal `solution-contract.test.ts` near vitest's 5 s timeout under load; venomous-snake two offline request failures (observation; the session was offline when the release id was due, the id is recorded here).
- Needs Peter:
  - Start `rc code trainer-engine` once RAM allows; the brief about the flaky PIN test is queued.
  - Plesk: tick "Serve static files directly by nginx" again for lernspiele.aufner.org, if not yet done.
  - lernmaterial.aufner.org: its `.htaccess` CSP is not delivered on GET either (mod_aclr2); that project decides.
- Next step: none pending here; the next release request comes from a game session.

## 2026-11-29 production release `20261129102545-3817000` (trainer-engine 6062539, brief from Code: trainer-engine)
- trainer-engine: the flaky PIN test is fixed, and settings persist as version 3 with migrate (older blobs are rewritten once, the plain legacy PIN removed). Built trainer-engine `4a172e7` (contains `6062539`; only a docs commit on top); the other sources are unchanged since `20261129092829-3675658`. 708 files match SHA-256; 33 routes and 1 redirect return HTTP 200. Backup: `~/lernspiele-backup-20261129102545-3817000.tar.gz`; pruned 20261128233218, so the server holds 20261129053043, 20261129092829 and 20261129102545.
- Live check `.scratch/sw-live/pin-check.cjs` (fresh context, desktop UA) on kids/deutsch and teens/chemie: a seeded v1 blob `{settings:{locale:'en', teacherPin:'2468', teacherPinEnabled:true}}` is rewritten on load to version 3 with locale kept, no `teacherPin` field, pinHash 64 hex and pinSalt, and no plain PIN outside hash and salt. A second reload keeps the same hash and locale. `#/teacher/pin` (4 digit inputs): PIN 2468 leads to `#/teacher/dashboard`. No console or page errors. The settings key is `trainer-engine-settings:<app-id>`; a fresh app writes it only after a change.
- Needs Peter: unchanged (Plesk "Serve static files directly by nginx" re-tick if not yet done; the lernmaterial CSP gap belongs to that project).

## Exit 2026-11-29 (Peter: "done")
- Done and pushed; live is `20261129102545-3817000`, which matches every source's main. A GET check after Peter's "done" returns 200 with the right MIME types for sudoku, its `sw.js` and kids/deutsch.
- Needs Peter: nothing in this repo. The lernmaterial CSP gap belongs to that project; the Plesk re-tick of "Serve static files directly by nginx" is taken as done with Peter's "done", but not verifiable from outside (mod_aclr2 serves static files through nginx either way).

## 2026-12-12 production release `20261212042307-2610624` (ui-smells fixes of the portal and all games, release agent R4, Peter: "Proceed with release of all ui changes for all projects")
- Portal: merged `fix/ui-smells-2026-12-11` (72dded3: badge, glow, nested install panel, decorative icons, heading emoji, marketing copy) as `f9844fb`; `npm test` 10/10, `node --check` on the scripts; pushed; fix branch deleted. Teens game-card emoji stay open for Peter (audit report `~/code/ui-smells-alle-bestehenden-uis-gege/reports/lernspiele.aufner.org.md`).
- Built: trainer-engine `820150d`, venomous-snake `1d16c5b`, in-memoriam-pascal `be9b04f`, linguafusion `453e132`, knots-of-alderwick `5bddafb`, sudoku-grove `f0c0787`, buchstabenfaehrte/themetrail `c565b43` (each the merge of its ui-smells branch).
- 708 files match SHA-256; 33 game URLs and 1 redirect return HTTP 200. Backup `~/lernspiele-backup-20261212042307-2610624.tar.gz`; pruned 20261129053043, so the server holds 20261129092829, 20261129102545 and 20261212042307-2610624. The deploy reports 1 legacy/extraneous file in the docroot (not investigated).

## 2026-12-12: stale root favicon removed
- After release 20261212042307-2610624 the docroot held one file outside the release: `./favicon.ico` (1150 bytes, Feb 2026, referenced by no page; the landing page uses `favicon.svg`). Deleted on Peter's order; docroot now 708 files = release. Not contained in `~/lernspiele-backup-20261212042307-2610624.tar.gz`.
- `teens/venomous-snake/index.html` and `teens/cast-game/index.html` declare no icon, so browsers now get 404 for `/favicon.ico` there; venomous-snake could add its own icon link in its repo.

## 2026-12-12: teens card icon tiles removed (design agent D2, Peter's decision in `~/code/ui-smells-alle-bestehenden-uis-gege/docs/design-decisions.md`)
- `index.html`: the 25 `game-card__icon` emoji tiles of the teens cards removed (commit 069df87); the 8 kids cards keep their pictograms (R6 exception). No CSS became unused (`.game-card__icon` still styles the kids cards).
- Checks: `npm test` 10/10, `node --check scripts/*.mjs`; Playwright 390x844 and 1280x800, dark and light: kids 8 icons, teens 25 cards with 0 icons, title first, no page errors (`~/code/ui-smells-alle-bestehenden-uis-gege/.scratch/design/lernspiele.aufner.org/`).
- NOT released: the coordinator runs `npm run release` once after the game changes (trainer-engine design items merged as 2f76c1b).

## 2026-12-12 production release `20261212073156-2853337` (design round, release agent round 2, Peter's go "Proceed with release of all ui changes for all projects")
- Portal main `1e6f73d` (teens icon tiles removed). Built: trainer-engine `1c15194` (contrast merge, contains `2f76c1b`), venomous-snake `8c52908`, in-memoriam-pascal `7f4c83d`, linguafusion `92d661f`, knots-of-alderwick `87d01f0`, sudoku-grove `5cf304b`, buchstabenfaehrte/themetrail `645ee70`. `npm run release:dry-run` first, then `npm run release` (one SSH check, no retry needed).
- 704 files match SHA-256 (708 before); 33 game URLs and 1 redirect return HTTP 200; 0 legacy/extraneous files in the docroot. Backup `~/lernspiele-backup-20261212073156-2853337.tar.gz`; pruned 20261129092829, so the server holds 20261129102545, 20261212042307-2610624 and 20261212073156-2853337.

## 2026-12-12 production release `20261212104557-3097343` (venomous-snake favicon, Peter: "Draw a game icon")
- Venomous Snake `e90b4a1` adds its own snake icon (`teens/venomous-snake/favicon.svg`, linked as `image/svg+xml`), ending the `/favicon.ico` 404 there. `teens/cast-game` stays without icon (Peter's answer). Portal source unchanged at `467ae0a`; the other sources as in `20261212073156-2853337` (trainer-engine `1c15194`, in-memoriam-pascal `7f4c83d`, linguafusion `92d661f`, knots-of-alderwick `87d01f0`, sudoku-grove `5cf304b`, buchstabenfaehrte/themetrail `645ee70`).
- `npm run release:dry-run`, one SSH check (ok), then `npm run release`: 33 entry points and 38 HTML files validated; 705 files match SHA-256 (704 plus the favicon); 0 legacy/extraneous files; 33 game URLs and 1 redirect HTTP 200. Backup `~/lernspiele-backup-20261212104557-3097343.tar.gz`; pruned 20261129102545, so the server holds 20261212042307-2610624, 20261212073156-2853337 and 20261212104557-3097343.
- Live check (Playwright Chromium, desktop Chrome User-Agent): game page 200, `favicon.svg` 200 `image/svg+xml` 563 bytes, no page errors.

## 2026-12-12 production release `20261212142418-3180493` (venomous-snake install icon, Peter: "Yes, snake everywhere")
- Venomous Snake `fa70d49`: the PWA manifest icon is the favicon snake (`icons/icon.svg` any, `icons/icon-maskable.svg` maskable inside the 40 % safe zone, PNG 192/512 of both, `apple-touch-icon.png` 180). Portal source unchanged at `49567b6`; the other sources as in `20261212104557-3097343`. No parallel release was running (checked with `pgrep`); repo clean and level with `origin/main`.
- `npm run release:dry-run`, then `npm run release` (SSH ok first try): 712 files match SHA-256 (705 plus 7 icon files); 0 legacy/extraneous files; 33 game URLs and 1 redirect HTTP 200. Backup `~/lernspiele-backup-20261212142418-3180493.tar.gz`; pruned 20261212042307-2610624, so the server holds 20261212073156-2853337, 20261212104557-3097343 and 20261212142418-3180493.
- Live check (Playwright Chromium request context, desktop Chrome User-Agent): `manifest.json` 200 `application/json`, all six manifest icons and `apple-touch-icon.png` 200 with the declared type.

## 2026-12-14 production release `20261214060113-314319` (Handduett added, Peter: "create a digital game adaption to publish on lernspiele.aufner.org and as android games")
- New source `handduett` (private `Adrixan/handduett`, built from main `3d380d8`), route `kids/handduett`, kids card (badge 8 to 9). Two-hand game with 8 modes over the "Beidhändig üben" worksheet generators (beidhaendig-ueben `e51224f`, lernmaterial.aufner.org); same Serie, Blatt and Stufe give the same tasks as the printed sheet. Portal main `6992cae`; other sources unchanged since `20261212142418-3180493`.
- `release:dry-run`, `release:build` (first attempt: trainer-engine `curriculum.test.mjs` hit its 5 s timeout while an Android emulator loaded the machine, load 14; the retry passed), local check of the assembled site (card, count 9, game starts, no console errors), one SSH check (ok), then `npm run release`: 34 entry points; 732 files match SHA-256; 0 legacy/extraneous files; 34 game URLs and 1 redirect HTTP 200. Backup `~/lernspiele-backup-20261214060113-314319.tar.gz`; pruned 20261212073156-2853337, so the server holds 20261212104557-3097343, 20261212142418-3180493 and 20261214060113-314319.

## 2026-12-18: unslop Wave 2 (branch work/unslop)
- Trajectory: Wave 2 unslop polish on `work/unslop` (`css/site.css`: header and hero headings `700` to `600`, `.games__count` pill radius `9999px` to `var(--radius-sm)`; `Für Kinder` card pictograms retained per D2 R6 exception).
