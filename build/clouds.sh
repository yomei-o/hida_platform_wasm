#!/bin/sh
# The day sky's clouds (tools/clouds.cpp), baked offline like the GI:
#   assets/sky/sky_summer_2k.bin  the panorama with these clouds (light, GI, reflections)
#   assets/sky/clouds_day.webp     the cloud layer the backdrop draws (higher resolution)
#   assets/sky/clouds_clear.bin    the clear sky under it
#   .cache/clouds_day.rgba         the layer, raw, for the native tools
# Re-bake the GI afterwards (cd bake && RAYS=48 node gi.mjs).
set -e
cd "$(dirname "$0")/.."
mkdir -p .cache/skysrc build/native
(cd bake && node sky.mjs ../.cache/skysrc >/dev/null)
${CXX:-c++} -O2 -std=c++17 -ffast-math -pthread tools/clouds.cpp -o build/native/clouds
build/native/clouds .cache/skysrc/sky_summer_2k.bin assets/sky/sky_summer_2k.bin .cache/clouds_day.rgba assets/sky/clouds_clear.bin
(cd bake && node clouds-webp.mjs ../.cache/clouds_day.rgba ../assets/sky/clouds_day.webp)
# The clear winter day (CLOUDS=winter): its own panorama and layer, the summer ones untouched.
CLOUDS=winter build/native/clouds .cache/skysrc/sky_summer_2k.bin assets/sky/sky_winter_2k.bin .cache/clouds_winter.rgba assets/sky/clouds_winter_clear.bin
(cd bake && node clouds-webp.mjs ../.cache/clouds_winter.rgba ../assets/sky/clouds_winter.webp)
