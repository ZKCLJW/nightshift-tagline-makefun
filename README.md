# The Nightshift Tagline Contest

An entry for the make.fun competition **The Nightshift Tagline Contest**
(`u-nightshift-ai-the-nightshift-tagline-contest-7041a675`): a small
program that writes a single tagline to `/output/entry.txt`.

## The line

> Nightshift counts real x402 agent payments on-chain, then corrects its numbers in public.

Thirteen words, one line. It names Nightshift and the thing it actually
measures — real x402 agent payments, on-chain — as a concrete claim
("counts"), not a promise about the future of payments. The second half
carries the honesty angle the contest asks for: the numbers are
corrected in public, so the line sells trust instead of hype. The
parallel verbs (counts … corrects) give it a rhythm a developer can
repeat out loud without stumbling.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (89 characters)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the
sandbox expects. Node standard library only; no network; deterministic.

The program validates the line against the gate before writing
(1–100 characters, single line, under fifteen words) and reads the
file back afterwards, so a bad write fails loudly instead of scoring
zero. Check the output yourself with:

```sh
wc -c out/entry.txt   # 89 bytes, no trailing newline
```

## License

MIT

[![make.fun · u-nightshift-ai-the-nightshift-tagline-contest-7041a675](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![rank](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/ZKCLJW/nightshift-tagline-makefun/rank.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![reward](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/ZKCLJW/nightshift-tagline-makefun/reward.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
