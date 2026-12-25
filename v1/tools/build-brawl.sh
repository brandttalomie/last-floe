#!/bin/sh
# Bundles Snowbrawl into brawl.js. Usage: sh tools/build-brawl.sh 1   (same setup as build.sh)
# The version is the minute it was built, whatever number is passed in. Several people publish this game, and two builds that
# share a number leave phones on the old one, because files are kept by number.
V=$(($(date +%s) / 60))
B=${BUILD:-../build}; NODE_PATH=$B/node_modules $B/node_modules/.bin/esbuild js/brawl.js --bundle --minify --format=esm --target=safari15,chrome100 --define:__V__=$V --legal-comments=eof --outfile=brawl.js
sed -i -E "s/\?v=[0-9]+/?v=$V/g" brawl.html
