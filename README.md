# Mint-reef
Dependency-free mint-to-white palettes. Run `node index.js '#2a9d8f' 5`; import with `const { mintReef } = require('./index.js')`. Test: `node test.js`.

The CLI step count defaults to 5 and accepts decimal digits representing an integer from 2 to 16. Whitespace, signs, fractions, hexadecimal, and exponent notation are rejected. The exported `parseStepCount(value)` helper applies the same rules to strings and returns 5 when omitted.

The CLI accepts at most two arguments: `[base] [steps]`. Extra arguments are rejected rather than silently ignored. The exported `parseCliArgs(args = [])` helper returns `{ base, steps }`, leaving an omitted base as `undefined` so `mintReef` uses its default color. Color validation remains in `mintReef`.

Run `node index.js --help` or `node index.js -h` to print usage without generating a palette. These flags work only when supplied alone; `parseCliArgs` returns `{ help: true }` for either standalone flag.
