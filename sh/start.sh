#!/usr/bin/env bash
set -euo pipefail

# Simple local preview server for the static site
# Usage: ./sh/start.sh [port]
# Env var override: PORT=8080 ./sh/start.sh
# Disable auto-open: NO_OPEN=1 ./sh/start.sh

PORT="${1:-${PORT:-3000}}"

URL="http://localhost:${PORT}"

open_url() {
  # Cross-platform best-effort opener
  if command -v open >/dev/null 2>&1; then
    open "$URL"
  elif command -v xdg-open >/dev/null 2>&1; then
    xdg-open "$URL"
  elif command -v cygstart >/dev/null 2>&1; then
    cygstart "$URL"
  else
    echo "Open your browser to: $URL"
    return 1
  fi
}

echo "Serving Garlologix site at: $URL"
echo "Press Ctrl+C to stop. Opening browser..."

# Open the URL shortly after starting, without blocking
if [ "${NO_OPEN:-0}" != "1" ]; then
  ( sleep 1; open_url >/dev/null 2>&1 || true ) &
fi

python3 -m http.server "${PORT}"
