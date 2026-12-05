# ADR 0001: Modular monorepo with trusted execution boundary

Status: accepted (2026-11-25)

Use one monorepo with a Python engine/API, TypeScript analyzer, Next.js app, and separately runnable trusted worker. This keeps compiler modules testable without web or cloud dependencies and avoids premature microservices. Generated code executes only in resource-limited containers controlled by the worker.

Embedding execution in Next.js routes was rejected because serverless runtimes do not reliably provide Docker and it would collapse the trust boundary.

