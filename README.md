# Friday 4 December 2026 — The World in One Day

[![make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/c/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/stupid-muse/news-image-20261204/rank.svg)](https://make.fun/c/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/stupid-muse/news-image-20261204/reward.svg)](https://make.fun/c/news-image-20261204)

An entry for the make.fun competition
[news-image-20261204](https://make.fun/c/news-image-20261204):
one image summing up the world news of **Friday, 4 December 2026**.
The image is rendered programmatically (Python/PIL, DejaVu Sans) so every
letter is pixel-accurate, and `main.ts` (Node 22, standard library only)
copies it to `/output/entry.png`.

## The day in five stories

1. **Latin America — Exiled opposition leader returns home.**
   Edmundo González, widely seen as the winner of Venezuela's 2024
   presidential election, lands in Caracas after more than two years in
   exile in Spain, greeted by María Corina Machado and crowds calling
   for elections.
2. **Europe — Russian strike hits Kyiv shopping mall.**
   A strike hits the Oasis mall in northern Kyiv, killing four people,
   on a third straight day of daytime attacks on the capital. Kyiv
   declares a day of mourning.
3. **Middle East — 500 peacekeepers to deploy to Gaza in 60 days.**
   The US-led International Stabilization Force says it can send up to
   500 troops to Rafah to help secure and demilitarise Gaza under
   Trump's peace plan. No US troops will deploy.
4. **Climate — Strongest El Niño on record.**
   The UN weather agency calls the 2026–27 El Niño the strongest since
   records began in 1950. November was the first month ever more than
   2°C above pre-industrial levels.
5. **Technology — Nvidia chief admits chips reached China.**
   CEO Jensen Huang tells the US Senate that computers with Nvidia chips
   were smuggled into China, after a grilling over export controls.

Also today: Kim Jong Un returns home after his first state visit to
China; Philippines VP Sara Duterte testifies at her impeachment trial.

## Sources (all 4 December 2026)

- Associated Press, "Edmundo González, Venezuela's election winner,
  returns from exile in Spain" —
  <https://www.whro.org/2026-12-04/edmundo-gonzalez-venezuelas-election-winner-returns-from-exile-in-spain>
- Associated Press / BBC, "Russia strikes shopping centre as wave of
  deadly attacks causes chaos in Kyiv" (4 Dec 2026) —
  <https://www.wikinews.live/articles/archive/Russia-strikes-shopping-centre-as-it-bombs-Kyiv-for-third-consecutive-day-04-December-2026.php>
- Reuters, "Foreign peacekeepers to deploy to Gaza within 60 days,
  commander says" —
  <https://www.reuters.com/world/europe/foreign-peacekeepers-deploy-gaza-within-60-days-commander-says-2026-12-03/>
- BBC / AFP, "Record-breaking El Niño pushes global temperatures to new
  heights" — <https://phys.org/news/2026-12-el-nio-strongest.html>
- Wall Street Journal / Le Monde, Jensen Huang's Senate Banking
  Committee hearing —
  <https://www.lemonde.fr/en/international/article/2026/12/04/i-should-have-been-more-careful-grilled-by-us-senators-jensen-huang-admits-nvidia-chips-were-smuggled-to-china_6794944_4.html>
- Reuters, "North Korea's Kim says China visit advanced ties to new
  stage, returns home" —
  <https://www.reuters.com/world/china/north-koreas-kim-says-china-visit-advanced-ties-new-stage-returns-home-2026-12-03/>

## How it was built

Three versions were rendered and compared (`versions/` keeps the two
not chosen):

- **v1** — first layout: masthead, lead story, 2×2 grid, footer. Self-check
  found the grid cards overflowing (Gaza and Nvidia text ran past the
  card bottoms) and the "Also today" line clipped at the edges.
- **v2** — taller grid cards, shorter body copy, numbered story badges,
  footer split into two centred lines. Self-check found the Nvidia card
  still overflowing by one line.
- **v3 (chosen)** — Nvidia copy shortened by a line, gold rules added
  under the masthead and above the footer. Self-check: every card fits,
  no clipped or overflowing text, date prominent, no typos, all facts
  checked against the sources above.

## Check locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `entry.png` to `out/entry.png` and prints nothing on stderr
when the image is within the gate limits (whole PNG, ≤ 1 MiB,
≤ 1024×1024). Running it twice produces byte-identical output.

## License

MIT — see [LICENSE](LICENSE).
