# The World in One Day — 3 December 2026

[![news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/Wanxt27/news-image-20261203-entry/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/Wanxt27/news-image-20261203-entry/reward.svg)](https://make.fun/bounty/news-image-20261203)

One image that sums up the world's news of **Thursday, 3 December 2026**: a dense
one-page newspaper front page — masthead, six big stories, and 94 more in brief —
**100 verified stories** in total, from every region and every beat.

## The six biggest stories of the day

1. **Russian drones kill 8 in Kyiv; German embassy hit** — the historic centre
   burns by the National Opera; 24 dead across Ukraine.
2. **Buffett dies at 96** — tributes pour in for Berkshire Hathaway's
   "Oracle of Omaha".
3. **Kim Jong Un in Beijing, first state visit in 15 years** — North Korea and
   China pledge closer ties at summit.
4. **Nasdaq futures slip as AI rebound fades** — Marvell −8.4%, Nvidia −2.4%;
   Fed hike odds climb.
5. **Lok Sabha passes delimitation bills** — 363 votes; 850 seats and a 33%
   women's quota.
6. **Gukesh halts slide with Game 7 draw** — Sindarov still leads 4–2 in the
   Geneva title match.

The other 94 stories cover the Kharkiv bus station strike, the Epstein files
bill passing the House 419–4, Schumer surviving a leadership challenge, the
India–New Zealand Test draw, the MLB lockout, Michael Caine's death at 93,
Oxford's word of the year "slopaganda", the Los Angeles flash-flood warnings,
a 6.8 quake in Mexico, and the Sensex's 852-point slide — every story verified
against reporting from Reuters, AP, BBC, AFP, The Hindu and others, first
reported 2–3 December 2026.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` byte-for-byte to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), checking the PNG/JPEG
magic bytes, the 1 MiB size limit, and verifying the copy matches the source,
logging its sha256.
