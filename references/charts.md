# Charts

How to pick and build a chart that reads well and moves well. Pattern 11 in `interaction.md` says charts build in reading order; this file says which chart to use and the numbers that make it feel made. The rules come from the ten free Mebius chart cards (MIT), measured from their code; three of them sit in `assets/charts/mebius/` as reference code with a TTM theme. Charts adapted from Mebius (mebius.design) by Keitoto Studio, MIT.

## Which chart

| The numbers are... | Use | Reference |
| --- | --- | --- |
| A price or value over time, with open, high, low and close | Candles that grow out of their own open price, volume under them on the same x | Mebius ethereum |
| Shares of one total, many categories | A meter of thin round ticks, one tick per equal share, each category led by a tall tick with its name and share. Replaces a pie | `category-breakdown/` |
| Money in and money out per period | A dot matrix: columns of equal squares, each square the same amount, out from the bottom, in on top | `financial-trends/` |
| Amounts moving from one set of groups to another | A two-column flow, bands 4px apart, bars 60px wide in 72px columns | Mebius asset-allocation |
| A total split into two series over many periods | Thin equal stacked bars 2px apart, the gap between segments taken from the segment's own height so totals stay exact. No y axis when the scale is relative | Mebius asset-overview-bar |
| Spending against a budget | A donut whose unused part is drawn hatched, the centre showing the active item | Mebius expenses |
| Events that each take time and cost something | A timeline strip: each bar as wide as its duration and darker the more it cost | Mebius finance-overview-timeline |
| Progress of a few periods toward a target | One bar per period, each in its own track up to the target | Mebius income-overview |
| Progress toward this month's target, with daily history | A half-circle band filled to today, daily points along it, amount and change in the middle | Mebius revenue-overview |
| One series over time, kept simple | A line with a soft area fill and a legend that carries the amounts and trend | `total-expenses/` |

## Shared rules

1. **Entrance in reading order.** Frame and grid first (a dashed grid draws across), then the marks left to right or from the baseline up, then labels as their mark arrives, then the headline number counts up, then any insight line. Each mark starts from where it belongs (a candle from its open price, a bar from the baseline, a donut segment from 12 o'clock).
2. **Count-up numbers:** about 600ms, ease outExpo, tabular figures.
3. **Morph between periods, never redraw.** A Week, Month or Year switch turns each old mark into the new one at the same spot. When the slot count changes, resample so every mark still has a partner. A matrix recolours only the squares that changed.
4. **The plot is a slider.** Hover, touch-drag and the arrow keys all scrub the same way. The picked mark stays full strength and the rest dim; a dashed guide or a darker tick marks it; a tooltip sits about 8px beside it with the label, the amount and the share. Click or Enter pins it.
5. **Legend items are switches** that turn a series off, and every mark morphs to the new layout. The last series left cannot be turned off: it gives a small shake instead.
6. **Shares are whole percents that add up to 100** within a chart or a column (round, then give the remainder to the largest part).
7. **Durations and easing:** between 160ms and 1800ms across a chart, most pieces 300 to 1400ms. Morphs ease inOutCubic; arrivals use outExpo or outBack (1.4 to 2.4 overshoot, the higher only on small marks). A calm chart uses four durations or fewer.
8. **Reduced motion shows the final state** at once (the entrance timeline is seeked to its end), and the server render is the final state too.
9. **Keyboard reachable** with a visible focus ring on the plot and on every switch.
10. **Small screens:** move the headline figures above the chart below about 720px wide.

## Where TTM rules win (clashes)

- **Font:** Mebius uses SF Pro Rounded. TTM uses the family's work font (system stack, Inter as the fallback). `ttm-charts-theme.css` maps `--font-charts-rounded` to `--font-work`.
- **Colour:** Mebius blue, orange and purple become the family's main and meaning colours, mixed into 50 to 900 steps. Colour still carries meaning only: series identity, over and under, in and out.
- **Labels:** no tiny all-caps or mono labels on axes, legends or tooltips Sentence case at the caption size.
- **Disabled buttons:** a Deploy or Save that cannot act yet stays live and says why (craft rules in `interaction.md`), not a grey disabled pill.
- **Looping motion:** Mebius pulses today's point on the gauge. TTM allows no pulsing status dots; mark today with a ring or a label instead.
- **Gloss and glow:** the light sweeping across bars and the blue glow behind a line chart are for Luminous and Bold, on a rare hero chart. Plain and Editorial skip them; Cinematic keeps them dark and slow.
- **Grey:** on Use pages and dashboards the frame stays grey and colour lives in the data, as everywhere in TTM.

## Building one

On a single-file page, build the chart in plain JS and SVG from these rules; do not pull in React for one chart. In a React project, the `.tsx` files in `assets/charts/mebius/` run with Tailwind v4, `animejs` 4 and `radix-ui`; load `ttm-charts-theme.css` after `tokens.css` and the family CSS, and keep the MIT notice with any copy or adaptation.
