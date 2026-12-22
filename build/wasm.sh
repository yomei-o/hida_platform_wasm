#!/bin/sh
# docs/hida{,_mt}.{js,wasm}: the C++ renderer for the page.
# Uses em++ from PATH (source emsdk_env.sh), or EMSDK=<emsdk dir>.
set -e
. "$(dirname "$0")/lowpri.sh"
cd "$(dirname "$0")/.."
if [ -n "$EMSDK" ]; then EMDIR="$EMSDK/upstream/emscripten/"; else EMDIR=""; fi
EXE=""; [ -x "${EMDIR}em++.exe" ] && EXE=".exe"
COMMON="src/scene.cpp src/render.cpp src/app.cpp -Isrc -O3 -msimd128 -ffast-math -std=c++17
  -s MODULARIZE=1 -s EXPORT_NAME=createHida -s ENVIRONMENT=web,worker,node
  -s ALLOW_MEMORY_GROWTH=1 -s MAXIMUM_MEMORY=4GB -s INITIAL_MEMORY=256MB -s STACK_SIZE=2MB
  -s EXPORTED_FUNCTIONS=_malloc,_free
  -s EXPORTED_RUNTIME_METHODS=ccall,HEAPU8,HEAPF32,wasmMemory"
# Single thread: works everywhere.
"${EMDIR}em++$EXE" $COMMON -o docs/hida.js
# Threads: needs a cross-origin isolated page (docs/sw.js adds the headers).
"${EMDIR}em++$EXE" $COMMON -pthread -s PTHREAD_POOL_SIZE='Math.min(8,navigator.hardwareConcurrency||4)' \
  -Wno-pthreads-mem-growth -o docs/hida_mt.js
echo "built docs/hida{,_mt}.{js,wasm}"
