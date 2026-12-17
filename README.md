# The 3-Minute Barista Cold Brew Concentrate Formula

[![make.fun](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
![rank](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/rizalarkana77/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/rizalarkana77/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/reward.svg)

Entry for the make.fun bounty
[The 3-Minute Barista Cold Brew Concentrate Formula](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f).

## What it does

`main.ts` writes a single cold brew concentrate recipe of at most 180
characters to `entry.txt` in the output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`).

The recipe packs the five things a roaster needs to repeat it exactly:

- **Exact grams:** 100g coffee + 800g cold water (a 1:8 concentrate ratio)
- **Grind cue:** coarse
- **Steep time:** 16h at 20C, after a 10s stir, then paper-filter
- **Dilution ratio:** 1:1 over ice
- **Pro secret:** rinse the grounds 10s in hot water first to strip the
  bitter fines before they can over-extract

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

Requires Node.js with TypeScript type-stripping support (Node 22+).
No dependencies.

## License

MIT — see [LICENSE](LICENSE).
