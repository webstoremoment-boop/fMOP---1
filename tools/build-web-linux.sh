#!/usr/bin/env bash
# Linux port of tools/Build-Web.ps1 -LocalPreview (simulator + preview HTML).
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
sdk="${FM1_WASI_SDK:?set FM1_WASI_SDK to an extracted WASI SDK 27}"
out="$root/build/web"; mkdir -p "$out"
cd "$root"
srcs=$(find app web third_party/synth -type f -name '*.c' ! -path 'app/board/*' 2>/dev/null | LC_ALL=C sort)
inc=""; for d in web/engine web/synth third_party/synth sdk/include app/synth app; do inc="$inc -I$root/$d"; done
"$sdk/bin/clang" --sysroot="$sdk/share/wasi-sysroot" -std=c11 -O2 -fwrapv -fno-fast-math -ffp-contract=off \
  -DFM1_HOST_TEST -DFM1_OPEN_WEB -Wall -Wextra -Werror -Wno-unused-function -Wno-array-parameter \
  -mexec-model=reactor $inc $srcs \
  -Wl,--strip-all -Wl,-z,stack-size=131072 -Wl,--initial-memory=4194304 -Wl,--max-memory=33554432 \
  -o "$out/simulator.wasm"
node "$root/tools/pack-preview.mjs" "$root"
