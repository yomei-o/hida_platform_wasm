#!/bin/sh
# Native build of build/native/shot for checking the renderer without a browser (clang / g++).
set -e
cd "$(dirname "$0")/.."
mkdir -p build/native
${CXX:-c++} -O2 -std=c++17 -ffast-math -pthread -Isrc -Ithird_party src/scene.cpp src/render.cpp tools/shot.cpp -o build/native/shot
echo built build/native/shot
