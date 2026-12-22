#!/bin/sh
# Bundles Colony Crew (crew/ plus the shared world, penguins and link from js/) into crew.js.
# Usage: sh tools/build-crew.sh 3 29   (crew version, then the textures version that index.html uses)
# Needs: npm i esbuild three@0.180.0 in $BUILD (default ../build)
B=${BUILD:-../build}; NODE_PATH=$B/node_modules $B/node_modules/.bin/esbuild crew/main.js --bundle --minify --format=esm --target=safari15,chrome100 --define:__V__=${2:-29} --legal-comments=eof --outfile=crew.js
sed -i -E "s/crew\.js\?v=[0-9]+/crew.js?v=$1/" crew.html
