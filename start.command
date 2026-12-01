#!/bin/bash
# Brew – Lab 10. Double-click this file on a Mac to open the site.
cd "$(dirname "$0")"
PORT=8000
if command -v python3 >/dev/null 2>&1; then
  echo "Starting the site on http://localhost:$PORT  (close this window to stop)"
  (sleep 1; open "http://localhost:$PORT/") &
  python3 -m http.server $PORT
else
  open "index.html"
fi
