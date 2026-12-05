# Architecture

Axiom has four trust zones: the Next.js UI, the FastAPI control plane, the deterministic compiler/verification engine, and a trusted host worker controlling isolated Docker workloads. Generated code never receives host credentials or the Docker socket.

The canonical pipeline is a persistent DAG. Every stage has typed inputs and outputs, provenance, a content-derived cache key, timestamps, artifacts, and explicit failure state. MongoDB stores metadata and events; large content is addressed by SHA-256 in artifact storage.

The initial implemented slice is repository graph foundations to API readiness to an honest web empty state. Tarjan SCC, deterministic BFS/DFS, reverse impact traversal, topological ordering, and bounded neighbourhood extraction are implemented and unit tested.

