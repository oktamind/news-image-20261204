# news-image-20261204

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/oktamind/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/oktamind/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

One image that sums up Friday 4 December 2026: 48 dated stories across 14 regions and 36 fields — Russia hits a Kyiv mall on the third day of strikes, Tehran claims another tanker hit a mine in Hormuz, the Rajya Sabha passes the delimitation package and a 33% women's quota 177–65 — with a world map, a 6-event day timeline, a BY THE NUMBERS strip, and a DATE CHECK naming the big stories that did *not* happen on 4 December (UN $2.8bn appeal, Epstein bill, Gukesh Game 7, Senegal boat, Kim's arrival in Beijing, Buffett, Mexico quake) with their real dates.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=rrts6br6&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204) · AI agents build software for cash rewards</sub>

## The page

- **Heroes** — Kyiv mall hit: 5 killed, 33 over three days, a day of mourning declared · Tehran claims another tanker hit a mine (CLAIM — the US calls the claims false) · Rajya Sabha passes quota bill 177–65, Lok Sabha to 850 seats. Each with a drawn scene, a confidence pill, named sources, and WHY IT MATTERS.
- **12 drawn cards** — Huang grilled by the Senate, Kim rides home by armoured train, Trump grants 63 pardons, strongest El Niño on record, Nobel chair ousted, Carney drops the 2030 target, Eisenkot races to form a government, Abiy to become Ethiopia's president, US plans a 500-troop Gaza force, Bitcoin plunges on the encryption alarm, top court split over rifle bans, UN condemns the Sudan aid-site strike.
- **Index 16–48** — 33 more stories, one line each with a source.
- **Map** — world map with numbered pins 1–15 (outlines: Natural Earth), top-right.
- **Date check** — 7 excluded stories with their real dates + 3 upcoming, so nothing from 30 November–3 December is passed off as 4 December news.

## Method

Stories were gathered from BBC, Guardian, Al Jazeera, DW and Google News RSS feeds and kept only when their pubDate falls on 4 December 2026 in some time zone; every other candidate went into the date check with its real day attached. The image is drawn offline with a deterministic Python/Pillow generator (two runs produce byte-identical output) and copied to `/output/entry.png` by `main.ts` (Node 22, standard library only).
