# Axiom

Axiom is a contract-driven compiler and verification system for reproducible software-engineering benchmarks. Model output is treated as untrusted input to deterministic parsers, graph analysis, constraint solving, differential tests, mutation testing, and Harbor validation.

The first vertical slice establishes the typed repository graph core, control-plane API, honest empty-state UI, validated configuration, and local container boundary.

## Reproducibility anchor

- Repository: `colinhacks/zod`
- Release: `v4.6.7`
- Commit: `b500a2ee95134f81d74da7911d7378dd2853d042`
- License: MIT
- Harbor target: `0.25.x` (exact installed interface must be recorded before generation)

## Local setup

1. Copy `.env.example` to `.env` and keep secrets local.
2. Use Python 3.12 or 3.13; create a virtual environment and install `pip install -e ".[dev]"`.
3. Run `pytest` and `axiom doctor`.
4. In `apps/web`, run `npm install` and `npm run dev`.
5. Start Docker Desktop, then run `docker compose up --build`.

See `docs/SETUP.md` and `docs/CREDENTIALS.md`. Current evidence and blockers are tracked in `PROGRESS.md`.

## Deployment

The checked-in production topology is Vercel (web), Render (FastAPI control plane), MongoDB Atlas, Firebase Authentication, and GitHub Actions for isolated Docker/Harbor execution. Follow the complete, ordered release checklist in [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).

The current repository is an engineering foundation and verified Harbor compatibility slice, not the complete research system described in the master specification. The ACL compiler, semantic repository extractor, persistent scheduler, mutation pipeline, five official Zod feature tasks, and controlled experiments remain future work; the UI deliberately presents empty states rather than invented results.
