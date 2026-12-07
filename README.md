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
  Each knob's bar, dot and value use its colour, and anything on screen that a
  knob changes is drawn in the same colour.
- **HOME is a tape deck.** Two reels turn with the playhead. Eight tape lanes
  show every track's whole pattern (up to 64 steps), with an orange playhead,
  a shaded 16-step page and an underlined step cursor for the selected track.
  Level meters and M/S flags sit on the right.
- **Synth page (EDIT on a DX7 track).** The algorithm is drawn as a
  constellation of operators: carriers are white rings, modulators blue dots
  sized by output level, muted operators hollow. The feedback loop is green.
  A scope shows the voice's waveform, computed from the patch, plus a white
  transpose ruler and an orange level bar.
- **FM operator pages.** The algorithm shows numbered round operators, with the
  selected one in blue and feedback in green.
- **Envelope.** Attack, decay, sustain and release segments and their handles
  are drawn in the K1-K4 colours.
- **LFO pages (DX7 and track LFO).** A drawn waveform shows the shape, rate and
  depth, with pitch and amp depth meters on the DX7 page.
- **Other engines (303, PSG, pluck).** Parameter bars use the knob colours.
- **Drums and sampler.** Each pad is a shape (disc, square, triangle, diamond,
  ring, bars, cross, dots, plus a grid for kit settings). The selected pad
  fills with the track colour.
- **Mixer (GLO).** Eight vertical faders with mute and solo lamps and level
  meters. The four faders the knobs control are drawn in K1-K4's colours.
- **Sequencer (SEQ).** Sixteen columns instead of tiles. Melodic tracks get a
  small piano roll scaled to the page's notes. Drum tracks get one lane per
  pad, with the selected pad highlighted. The playhead is orange and the
  cursor is underlined in white.
- **Start-up.** The reels spin up, then the four knob colours light in turn.
  The M-VAVE credit and version stay on screen.

All sounds, sequencing, MIDI and file formats are unchanged from FM1 Open V14.

## Engines

On a DX7 track, press EDIT to open the synth page. Turn ALGORITHM to pick an engine. Each engine sets up the FM patch and turns K1–K4 into four macros, the way OP-1 engines give you four colour knobs:

| Engine | K1 | K2 | K3 | K4 |
|---|---|---|---|---|
| CLASSIC | algorithm | feedback | transpose | level (the original controls) |
| TONE | spread | bright | attack | release |
| CLUSTER | decay | tone | ratio | body |
| PLUCK | attack | tone | spread | release |
| PAD | timbre | ratio | decay | feedback |
| DIGITAL | grit | ratio | detune | feedback |

Macros edit the real DX7 operator values, so the result saves with the patch and can still be fine-tuned on the full edit pages (hold EDIT). The engine choice itself is not saved; after loading a project the track shows CLASSIC.

To make room in flash, the long two-part status messages were cut to short ones (for example "LIVE REC" instead of "LIVE REC - PLAY KEYS  REC TO FINISH").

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
