#!/bin/sh
# Readable on purpose: only three.js is squeezed by nobody, and names stay as written
npx esbuild src/main.js --bundle --format=esm --target=safari16,chrome100 --minify-whitespace --minify-syntax --legal-comments=eof --outfile=site/testburg.js
