# Veilid example for a ReactJS application

## Setup

Out of the box, this repo includes a precompiled version of `veilid-wasm` in `src/veilid/veilid-wasm/included-release/`, as there is no npm package for it yet.

You can run the app by running `npm run dev`, and opening the `http://localhost:port` that it specifies in the command output.

### Compiling your own `veilid-wasm`

If you want to swap out the precompiled `release` or `debug` version of `veilid-wasm`:

1. Checkout this repo next to the `veilid` repo on your system. The existing symlinks in `src/veilid/veilid-wasm/` expect this.
1. Go into your `veilid` repo, into the `veilid-wasm` directory, and run `./wasm_build.sh` for debug version, or `./wasm_build.sh release` for release version without debug symbols.
1. In this repo, go into `src/veilid/veilid-wasm/index.ts` and change `included-release` to `debug` or `release` in the import statements. That will use a symlink that points to the WASM build artifacts from `./wasm_build.sh`.
