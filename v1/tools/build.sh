#!/bin/sh
# Bundles js/ and three.js into app.js. Usage: sh tools/build.sh 17  
# Needs: npm i esbuild three@0.180.0 in $BUILD (default ../build)
# The version is the minute it was built, whatever number is passed in. Several people publish this game, and two builds that
# share a number leave phones on the old one, because files are kept by number.
V=$(($(date +%s) / 60))
B=${BUILD:-../build}; NODE_PATH=$B/node_modules $B/node_modules/.bin/esbuild js/main.js --bundle --minify --format=esm --target=safari15,chrome100 --define:__V__=$V --legal-comments=eof --outfile=app.js
sed -i -E "s/\?v=[0-9]+/?v=$V/g" index.html check.html
# pictures keep their own number, or phones would fetch the preloaded ones twice
P=$(sed -n 's/.*PICS = \([0-9]*\).*/\1/p' js/assets.js); sed -i -E "s/(tex\/[^\"?]*\?v=)[0-9]+/\1$P/g" index.html
