#!/bin/sh
# Everything the page needs: skies, textures, the JS bundle (scene + loader), the WASM.
set -e
cd "$(dirname "$0")/.."
(cd bake && [ -d node_modules ] || npm ci)
(cd bake && node sky.mjs && node assets.mjs && node web.mjs)
sh build/wasm.sh
