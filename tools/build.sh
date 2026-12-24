#!/bin/sh
# Bundles js/ and three.js into app.js. Usage: sh tools/build.sh 17   (raise the number on every publish)
# Needs: npm i esbuild three@0.180.0 in $BUILD (default ../build)
B=${BUILD:-../build}; NODE_PATH=$B/node_modules $B/node_modules/.bin/esbuild js/main.js --bundle --minify --format=esm --target=safari15,chrome100 --define:__V__=$1 --legal-comments=eof --outfile=app.js
sed -i -E "s/\?v=[0-9]+/?v=$1/g" index.html check.html
# pictures keep their own number, or phones would fetch the preloaded ones twice
P=$(sed -n 's/.*PICS = \([0-9]*\).*/\1/p' js/assets.js); sed -i -E "s/(tex\/[^\"?]*\?v=)[0-9]+/\1$P/g" index.html
