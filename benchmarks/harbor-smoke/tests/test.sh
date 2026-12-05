#!/bin/bash
set -euo pipefail
if [ -f /app/axiom-proof.txt ] && [ "$(tr -d '\r\n' < /app/axiom-proof.txt)" = "harbor-0.25-compatible" ]; then
  printf '1\n' > /logs/verifier/reward.txt
  exit 0
fi
printf '0\n' > /logs/verifier/reward.txt
exit 1

