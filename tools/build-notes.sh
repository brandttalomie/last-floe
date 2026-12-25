#!/bin/sh
# Bundles the notebook (js/notes.js, on every game page and notes.html) and the owner's dashboard (js/admin.js, admin.html).
# Usage: sh tools/build-notes.sh   Run it after changing js/tester.js, js/notes.js, js/admin.js or the passwords in js/shelf.js.
V=$(($(date +%s) / 60))
B=${BUILD:-../build}
for n in notes admin; do
  $B/node_modules/.bin/esbuild js/$n.js --bundle --minify --format=esm --target=safari15,chrome100 --define:__V__=$V --outfile=$n.js || exit 1
done
sed -i -E "s/(notes|admin)\.js\?v=[0-9]+/\1.js?v=$V/g" index.html brawl.html crew.html fishy.html founder.html notes.html admin.html
