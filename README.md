# The Houseplant's Complaint, One Line — Entry 2

[![make.fun · u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/Nghyuu/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb-entry/rank.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/leaderboard)
[![reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/Nghyuu/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb-entry/reward.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

## The line

> You watered the coffee machine twice today and me zero times. I am keeping count.

15 words, 81 characters, a single line with no trailing newline. A dry accusation
from a thirsty houseplant: the owner remembered the coffee machine and forgot the
plant — and the plant noticed, and is keeping count. No death, no succulents, no
photosynthesis, no drama queen — just a petty, deadpan ledger.

## How the program works

`main.ts` (Node 22, standard library only) writes exactly the line above to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. It resolves its own location via `import.meta.url`
(never the caller's working directory), throws if `MAKEFUN_OUTPUT_DIR` is unset
(no fallback path), creates the output directory recursively, and chmods the
output file to `0644` inside a try/catch so a root-owned output directory cannot
fail the run.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```
