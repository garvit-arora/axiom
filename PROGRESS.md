# Progress

## 2026-11-25

- Workspace was empty at inspection; no user code was overwritten.
- Verified Zod `v4.6.7` at `b500a2ee95134f81d74da7911d7378dd2853d042` from the upstream Git reference. Upstream declares MIT licensing.
- Detected Git 2.54.0, Node 24.15.0, npm 12.0.2, Python 3.14.8, and Docker CLI 29.9.2.
- Docker daemon is not running, so container and Harbor execution are BLOCKED until Docker Desktop is started.
- Installed Harbor 0.25.0 in isolated `.harbor-venv`; verified schema 1.4 and current CLI flags. The legacy `--no-delete` option is absent.
- Added a real Harbor compatibility smoke package; nop/oracle execution awaits Docker.
- Attempted to start Docker Desktop, but the daemon did not become ready within 40 seconds. Harbor dry-run parsed the task and stopped at this environment preflight.
- Implemented the first deterministic graph/API/web/container foundation.
- Python graph suite: 4 tests passed on Python 3.14.8; one upstream pytest-asyncio deprecation warning remains.
- Next.js production build passed and prerendered landing, login, registration, and overview routes.
- Firebase packages were removed from the unauthenticated shell after npm reported a high-severity transitive `@grpc/grpc-js` advisory; authentication dependencies will be selected when the verified flow is implemented.
- No Harbor reward is claimed until Docker-backed nop and oracle runs complete.
- Rebuilt the landing route from the supplied Meadowbell visual brief as an AXIOM hero: exact 9:8 plate/video alignment, frame-unit desktop composition, responsive mobile crop, swipeable pipeline cards, locally bundled Grandstander/Inter fonts, GSAP entrance/smooth-scroll lifecycle, and reduced-motion fallback.
- Landing-page production verification: Next.js build passed; production npm audit reported zero vulnerabilities.
- Implemented the supplied botanical split-screen design for `/login`: responsive greenhouse image/video panel, frosted tile motif, glass testimonial, accessible email/password form, password visibility, Google action, configuration feedback, and reduced-motion behavior. Next.js production build passed.
- Integrated the supplied application-dashboard design at `/dashboard/overview` with an AXIOM-specific grouped sidebar, collapsible desktop navigation, mobile drawer, sticky header, evidence-safe statistic cards, Recharts throughput panel, and explicit empty pipeline/activity states. No metrics were fabricated. Next.js production build passed and npm reported zero vulnerabilities after installing Recharts.
- Configured the supplied Firebase web project through ignored `apps/web/.env.local` values and implemented real email/password and Google popup login with session/local persistence, typed error handling, loading state, and dashboard redirect. Used narrow `@firebase/app` and `@firebase/auth` packages to avoid pulling the vulnerable unused Firestore chain. Production build passed and npm audit reported zero vulnerabilities. Server-side Firebase Admin token verification remains pending.
- Made the landing CTA authentication-aware with improved spacing: unauthenticated users go to login and authenticated users go to the dashboard. Added real Firebase registration, email verification, and password-reset flows with premium account pages.
- Added distinct, routable dashboard pages for every sidebar item through `/dashboard/[section]`. Each module has unique purpose text, actions, evidence policy, and module-specific empty panels; dashboard routes now verify Firebase session state before rendering.
- Consolidated all known Firebase public configuration and local non-secret defaults into ignored root `.env`; documented every still-required credential in `docs/CREDENTIALS_STATUS.md`.
- Verification after UI routing changes: Next.js production build and TypeScript checks passed, including dynamic dashboard routes.
- Reworked the dashboard visual system after design review: removed soft gradient/card-heavy styling, introduced a compact dark research-console rail, neutral evidence surfaces, unified metric strip, numbered execution ledger, artifact table, tighter typography, and denser module workspaces. Next.js production build and TypeScript checks passed.
- Converted the complete dashboard workspace to a cohesive dark theme with graphite surfaces, dark Recharts grid/tooltips, low-contrast evidence tables, and a restrained acid-lime execution accent. Marketing and authentication pages remain independently themed. Next.js production build and TypeScript checks passed.
- Replaced the repeated dashboard module template with purpose-built interfaces for every sidebar destination: project columns, repository table, semantic graph canvas, discovery board, diversity matrix, compiler editor, solver inspector, differential comparison, mutation matrix, counterexample timeline, optimization model, Harbor table, execution DAG, benchmark shelf, artifact browser, experiment comparison, report list, and settings form. Standardized dashboard color to pure black/charcoal with white-only active states and accents. Next.js production build and TypeScript checks passed.
- Replaced the hard-coded execution blocker with a real FastAPI `/system/readiness` check. Started Docker Desktop and the local API, connected dashboard execution actions to live readiness, and verified API ready, Docker ready at version 29.9.2, backend `local_docker`. Next.js production build and TypeScript checks passed.
- Executed real example evidence: Python unit suite 4/4 passed; initial Harbor run correctly surfaced an invalid Ubuntu digest as an environmental exception; updated the pinned digest; reran Harbor nop at reward 0.0 with zero exceptions and oracle at reward 1.0 with zero exceptions. Persisted measured history in `artifacts/evidence/summary.json`, exposed it through `/evidence/summary`, and connected overview charts, metrics, Harbor validation, and benchmark catalog to the results. Next.js production build passed.
- Selected Thinking Machines Lab Tinker as the sole LLM provider using its official OpenAI-compatible endpoint and Inkling-Small serverless inference model. Configuration is present in ignored `.env`; only `TINKER_API_KEY` remains missing.
- Configured the supplied MongoDB Atlas `learning-shard` seed-list URI in ignored `.env` with its password placeholder preserved. Connectivity remains unverified until the local password is inserted and Atlas network access permits this host.

## 2026-12-05 deployment hardening

- Added Firebase Admin ID-token verification and protected operational/evidence endpoints; the browser now sends a verified bearer token before rendering the dashboard.
- Added fail-closed production configuration checks for database, CORS, Firebase Admin, and GitHub Actions execution settings.
- Fixed the missing ESLint 9 flat configuration and existing JSX lint errors.
- Added API/auth/config tests: 9 Python tests pass; Ruff and frontend ESLint pass.
- Updated vulnerable frontend transitive dependencies; full npm audit reports zero vulnerabilities.
- Hardened API and web images as non-root, excluded local secrets from Docker contexts, and passed production image builds.
- Fixed Compose MongoDB service addressing and host-port collision; the complete stack reached healthy/running state, `/health` and `/` returned 200, and protected evidence returned 401 without a token.
- Added an exact Vercel/Render/Firebase/Atlas/GitHub Actions deployment runbook.
- Remote validity of locally present Atlas and Tinker credentials was not tested because transmitting stored secrets requires explicit authorization. Firebase Admin and GitHub execution credentials remain missing locally.
