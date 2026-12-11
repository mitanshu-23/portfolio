#!/usr/bin/env bash
# Render resume/resume.html to assets/resume.pdf (the file the site links to).
# Usage: ./resume/build.sh
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/resume/resume.html"
OUT="$ROOT/assets/resume.pdf"

CHROME="${CHROME:-$(command -v google-chrome || command -v chromium || command -v chromium-browser || true)}"
if [ -z "$CHROME" ]; then
  echo "Chrome/Chromium not found. Set CHROME=/path/to/chrome and retry." >&2
  exit 1
fi

"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$OUT" "file://$SRC" 2>/dev/null

echo "Built $OUT"
