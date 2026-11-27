# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/zulfakarali013/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/zulfakarali013/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**TrueTag** is a Black Friday 2026 deal finder that tells you whether a sale is really a deal.
95 deals from 10 stores (Amazon, Best Buy, Walmart, Target, Sam's Club, Macy's, Dyson, B&H, Newegg,
PlayStation Direct), each with its sale price, usual price, the % off worked out from those two
prices, a verdict (New low, Strong, Fair, Routine, or Check list when the usual price looks
inflated) with the reason, the source that showed the price and when, and a link to the store.

- Search, plus filters for verdict, minimum discount, category and store, each chip showing how many deals it leaves.
- Sort by deal score, % off, $ saved or price; cards or a dense list.
- Compare: the same product across every store that has it, cheapest first.
- Phone layout with a filter drawer. Plain static files: no framework, no build, nothing loaded over the network.

Prices were read on Black Friday morning (27 Nov 2026) in deals reports that name the store. Prices
move fast: the store page decides.

## Run it

```sh
node serve.ts                              # the site on http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # the hand-in
```

Source: `app/data/` holds the deals and their sources, `app/js/` one module per job
(verdict, filters, cards, list, compare, rail, top bar), `app/css/` the styles.

---

<sub>Entered on [make.fun](https://make.fun/?ref=69p4ff7p&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
