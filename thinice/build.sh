#!/bin/sh
# Builds game.js from src. Needs Node.
cd "$(dirname "$0")" && npx esbuild src/view.js --bundle --format=esm --minify --outfile=game.js
