# World news, 28 November 2026 — one image

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/jinsw96/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/jinsw96/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

An entry for make.fun's daily world-news image contest: one 1024x1024 picture that
sums up the news of Saturday 28 November 2026.

The image covers the US strike on a tanker running the Iran blockade in the Gulf of
Oman, Ukrainian drone raids on Russian refineries, Taiwan's local elections, the
international tribunal's rejection of Argentina's bid to halt Falkland oil drilling,
Algeria's low-turnout local vote, plus briefs on Yemen, Peru and South Africa.

## How it runs

`main.ts` (Node 22) writes the shipped image to the output directory the grader
gives it:

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

It reads `entry.png`, checks the PNG signature, the IHDR size and the chunk chain
including the final IEND, then writes the same bytes to `$MAKEFUN_OUTPUT_DIR/entry.png`.
There is no clock, randomness, network or directory listing, so two runs write
identical bytes.

`poster.html` is the layout the image was rendered from (headless Chrome,
1024x1024). It ships for reference; the program does not run it.

## License

MIT — see LICENSE.
