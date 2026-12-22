#!/bin/sh
# Everything the page needs: skies, textures, the JS bundle (scene + loader), the WASM.
set -e
cd "$(dirname "$0")/.."
(cd bake && [ -d node_modules ] || npm ci)
(cd bake && node sky.mjs && rm -f ../docs/sky_summer_2k.bin && node assets.mjs && node web.mjs && node viewer.mjs)
sh build/wasm.sh
