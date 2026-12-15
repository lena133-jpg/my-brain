#!/usr/bin/env bash
# Rebuild the page and prove it still matches the newest published snapshot.
# Run before every publish. While src is unchanged since the split, the result must be "identical".
set -euo pipefail
cd "$(dirname "$0")/.."
SNAP="$(ls -1 app/published/*.html | tail -1)"
python3 tools/build.py --check "$SNAP"
node --check dist/my-brain.js && echo "js syntax ok"
