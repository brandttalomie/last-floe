#!/bin/sh
# Takes the loading screen's pictures inside the game (tools/keyart.js): tex/load_bg, load_crew, and the wide pair for a phone on its side.
# Needs BUILD (see build.sh) with puppeteer-core as well, CHROME, and python3 with Pillow. Raise PICS in js/assets.js when publishing changed ones.
B=${BUILD:-../build}; O=$(mktemp -d)
NODE_PATH=$B/node_modules $B/node_modules/.bin/esbuild tools/keyart.js --bundle --format=esm --define:__V__=1 --log-level=error --outfile=$O/k.js
BUILD=$B node tools/keyshoot.cjs $O 540 1000 2 '' && BUILD=$B node tools/keyshoot.cjs $O 1280 720 1.25 w
for W in '' w; do python3 -c "
from PIL import Image
Image.open('$O/bg$W.png').convert('RGB').save('tex/load_bg$W.webp',quality=72,method=6)
Image.open('$O/crew$W.png').save('tex/load_crew$W.webp',quality=82,method=6,alpha_quality=90)"; done
