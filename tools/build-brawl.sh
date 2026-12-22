#!/bin/sh
# Bundles Snowbrawl into brawl.js. Usage: sh tools/build-brawl.sh 1   (same setup as build.sh)
B=${BUILD:-../build}; NODE_PATH=$B/node_modules $B/node_modules/.bin/esbuild js/brawl.js --bundle --minify --format=esm --target=safari15,chrome100 --define:__V__=$1 --legal-comments=eof --outfile=brawl.js
sed -i -E "s/\?v=[0-9]+/?v=$1/g" brawl.html
