# fMOP-1

An OP-1-style firmware for the M-VAVE FM-1 (fM OP - 1).

This is a fork of M-VAVE's official [FM1 Open V14](https://github.com/m-vave/fm1_open)
source. All the upstream sound, sequencer and MIDI features are kept. The UI
in `app/screen.c` is being reworked to borrow the look and feel of the OP-1.
The upstream README is in [FM1-OPEN-README.md](FM1-OPEN-README.md).

An OP-1-inspired screen layer for the M-VAVE FM-1, built on the official
FM1 Open V14 source. Every sound engine, sequencer and MIDI feature is
unchanged; only `app/screen.c` is modified.

## What changes

- **Colour map on every page.** K1 is blue, K2 green, K3 white and K4 orange.
  Each knob's bar, dot and value use its colour, so the screen tells you which
  knob does what.
- **Synth page (EDIT on a DX7 track)** is now a picture instead of a text list:
  - the algorithm as a constellation of operators. Carriers are white rings and
    modulators are blue dots, sized by output level. Muted operators are hollow.
  - the feedback loop in green, growing with FEEDBACK.
  - a scope showing two periods of the voice's waveform. It is computed from
    the patch (ratios, levels, algorithm, feedback) and redraws as you edit.
  - a transpose ruler in white and the track level bar in orange.

## Build

Browser simulator, on Linux (uses WASI SDK 27):

    FM1_WASI_SDK=/path/to/wasi-sdk-27.0-x86_64-linux ./tools/build-web-linux.sh
    # -> build/preview/index.html

Firmware for the device (Windows only; JieLi toolchain 2.5.3, see README.md):

    ./sdk/Build.ps1 -FirmwareOnly -Toolchain 'C:\JL\pi32'

Flash the result with the official workbench (open.m-vave.com/fm1-workbench).
Back up projects, voices and samples first. If something goes wrong, use its
"Restore original V15" option.

## License

GPLv3 with the FM1 SDK linking exception, the same as upstream. See LICENSE.md
and THIRD_PARTY.md.
