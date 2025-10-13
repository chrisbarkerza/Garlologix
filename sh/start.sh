#!/usr/bin/env bash
set -euo pipefail

# Simple local preview server for the static site
# Usage: ./sh/start.sh [port]
# Env var override: PORT=8080 ./sh/start.sh

PORT="${1:-${PORT:-3000}}"

echo "Serving Garlologix site at: http://localhost:${PORT}"
echo "Press Ctrl+C to stop."

python3 -m http.server "${PORT}"
