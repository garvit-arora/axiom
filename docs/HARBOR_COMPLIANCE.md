# Harbor 0.25 compatibility record

Target: `harbor==0.25.*`.

Installed Harbor `0.25.0` uses task schema `1.4`. Its bundled template confirms `[verifier]`, `[agent]`, and `[environment]`, plus `/logs/verifier/reward.txt`. The CLI accepts `--path/-p`, `--agent/-a`, `--n-attempts/-k`, `--jobs-dir/-o`, and `--yes/-y`. The specification's older `--no-delete` option is absent from 0.25.0 and must not be emitted for this version.

Official Harbor sources describe tasks with `instruction.md`, `task.toml`, `environment/Dockerfile`, `tests/test.sh`, and optional `solution/solve.sh`; verifier rewards are written under `/logs/verifier/`. Axiom will inspect the installed 0.25 package and scaffold before freezing its generator schema. Newer `main` documentation is not treated as proof of 0.25 compatibility.

Validation is incomplete until both nop and oracle runs execute. Baseline validity requires regression tests to pass and feature tests to fail for intended reasons; oracle validity requires all feature and regression tests to pass. Reward alone is insufficient.

## Measured compatibility proof — 2026-11-25

After correcting the Ubuntu 24.04 image pin to `sha256:562111b88caa79c71391c0c4d3c2114a7d5c35915c20561fd893cb1e07929e6b`:

- Nop baseline: reward `0.0`, one completed trial, zero exceptions, 15.27 seconds.
- Oracle: reward `1.0`, one completed trial, zero exceptions, 14.17 seconds.

This proves the local Harbor 0.25 packaging and reward path. It is an infrastructure compatibility task, not one of the five required Zod feature-development submission tasks.

