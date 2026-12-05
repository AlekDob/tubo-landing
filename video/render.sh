#!/bin/bash
# Renders the app preview into the landing's public/ (mp4 + poster). Run from anywhere: bash video/render.sh
# Images come from the landing itself, so the video always shows the current screenshot and photos.
# BROWSER=<chrome-headless-shell> skips Remotion's browser download. SCALE=0.5 for a quick draft.
set -euo pipefail
HERE=$(cd "$(dirname "$0")" && pwd)
ROOT=$(cd "$HERE/.." && pwd)
SCALE=${SCALE:-1}

mkdir -p "$HERE/public"
cp "$ROOT/public/tubo-screenshot.webp" "$HERE/public/shot.webp"
cp "$ROOT/public/logo.svg" "$HERE/public/logo.svg"
cp "$ROOT/src/assets/kitchen-mini.webp" "$ROOT/src/assets/media-keys.webp" "$HERE/public/"

cd "$HERE"
npx remotion render src/index.ts TuboPreview "$HERE/out/raw.mp4" --crf 16 --scale "$SCALE" ${BROWSER:+--browser-executable "$BROWSER"}
# Web encode: no audio, small, starts playing before it is fully downloaded.
ffmpeg -y -v error -i "$HERE/out/raw.mp4" -an -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart "$ROOT/public/tubo-preview.mp4"
# Poster = first app frame with the caption on screen.
ffmpeg -y -v error -ss 2 -i "$HERE/out/raw.mp4" -frames:v 1 -quality 80 "$ROOT/public/tubo-preview.webp"
ls -lh "$ROOT/public/tubo-preview.mp4" "$ROOT/public/tubo-preview.webp"
