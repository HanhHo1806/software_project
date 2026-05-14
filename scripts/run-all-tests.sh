#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
echo "== Backend (Maven) =="
(cd "$ROOT/backend" && mvn test -q)
echo "== Frontend (Vitest) =="
(cd "$ROOT/MIT_ZONE_PROJECT" && npm run test)
echo "All tests passed."
