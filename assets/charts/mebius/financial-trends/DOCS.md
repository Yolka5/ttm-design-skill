# Financial Trends Chart

Source: https://www.mebius.design/freebies/charts/financial-trends (registry charts-financial-trends.json)
npm: animejs@^4.5.0
Shared parts used (in ../shared): charts-theme, charts-chart-card, charts-button, charts-icons, charts-legend-swatch, charts-segmented-control, charts-trends-tooltip, charts-use-chart-motion, charts-use-chart-size, charts-use-controllable-state, charts-format, charts-series
Preview size: 560x472

A cash flow card drawn as a dot matrix: the period's total net cash flow with a Week / Month / Year control over a grid of squares, one column per stretch of time and every square an equal amount, the money out stacked in blue from the bottom and the money in grey on top. A dashed line marks the selected column and a tooltip gives its dates and both amounts; the legend items take a series off the grid. Hover, drag or the arrow keys pick a column. Animated with anime.js: the matrix ripples in, the squares light up column by column while the total counts up, then the line runs down and the tooltip pops in; a new period slides the columns into place and recolours the squares that change.

A cash flow card drawn as a dot matrix: the period's total net cash flow with a Week / Month / Year control over a grid of squares, one column per stretch of time and every square an equal amount: blue squares for the money that went out stacked from the bottom, grey ones for what came in on top, on a $ axis. A dashed line marks the selected column and a tooltip gives its dates and both amounts. The legend items take a series off the grid (hovering one brings its squares forward), hover or drag previews a column, a click or the arrow keys select one. Everything moves with anime.js: the matrix ripples in, the squares light up column by column from the bottom while the total counts up, then the marker line runs down and the tooltip pops in with its amounts counting; a new column slides the line and the tooltip over, and a new period or series slides the columns into place and recolours the squares that change, bottom up.

## Usage

With the sample data (the Figma content: 2026 in 32 stretches with 17 to 28 May selected, plus December by day and its last full week by six hours):

```tsx
import { FinancialTrendsChart } from "@/components/financial-trends-chart"

export function Example() {
  return <FinancialTrendsChart className="max-w-[560px]" />
}
```

With your own data:

```tsx
"use client"

import * as React from "react"

import { FinancialTrendsChart, type FinancialTrendsPeriod } from "@/components/financial-trends-chart"

// one column per bucket: its start (an ISO date or date-time, UTC) and the money in and out over it
const weeks = Array.from({ length: 26 }, (_, i) => ({
  date: new Date(Date.UTC(2026, 0, 5) + i * 7 * 86_400_000).toISOString().slice(0, 10),
  inflow: 8200 + ((i * 1370) % 3900),
  outflow: 5100 + ((i * 2210) % 4300),
}))
const months = ["2025-07-01", "2025-08-01", "2025-09-01", "2025-10-01", "2025-11-01", "2025-12-01"].map((date, i) => ({
  date,
  inflow: [38200, 41150, 39870, 44320, 47010, 52480][i],
  outflow: [31840, 35210, 33960, 36120, 38870, 46350][i],
}))

const periods: FinancialTrendsPeriod[] = [
  { value: "weeks", label: "Weekly", data: weeks },
  { value: "months", label: "Monthly", data: months },
]

export function Example() {
  const [period, setPeriod] = React.useState("weeks")

  return (
    <FinancialTrendsChart
      className="max-w-[560px]"
      title="Studio cash flow"
      periods={periods}
      period={period}
      onPeriodChange={setPeriod}
      onIndexChange={(index, bucket) => console.log(index, bucket.date)}
      onMoreClick={() => console.log("open the card menu")}
      locale="en-GB"
      currency="GBP"
    />
  )
}
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | `string` | `"Financial Trends"` | Heading/01 Semibold; also the card's accessible name. |
| `totalLabel` | `string` | `"Total net cash flow"` | The label over the big number: the period's money in minus money out. |
| `inflowLabel` / `outflowLabel` | `string` | `"Cash inflow"` / `"Cash outflow"` | The series' names in the legend and the tooltip. |
| `periods` | `FinancialTrendsPeriod[]` | `sampleFinancialTrendsPeriods` | The control's segments: `{ value, label, data }`, `data` one column per bucket, oldest first. A bucket is `{ date, end?, inflow, outflow }`: `date` is where it starts (an ISO date or date-time, UTC) and `end` where it ends (exclusive; the next bucket's date by default, the last bucket as long as the one before). With one period the control is left out. |
| `period` / `defaultPeriod` / `onPeriodChange` | `string` | `"year"` (sample), else the first | The shown period, controlled or uncontrolled. |
| `index` / `defaultIndex` / `onIndexChange` | `number` | the 13th column (sample), else the latest | The selected column (an index into the period's data); `onIndexChange(index, bucket)` runs on click, the keys and a period change. |
| `hiddenSeries` / `defaultHiddenSeries` / `onHiddenSeriesChange` | `("inflow" \| "outflow")[]` | `[]` | The series taken off the grid, controlled or uncontrolled; each legend item toggles its own (one always stays). |
| `formatSpan` | `(start: number, end: number) => string` | see below | The tooltip's first line for a bucket (ms, the end exclusive). |
| `onMoreClick` | `() => void` | – | Called by the ⋯ button. |
| `locale` / `currency` | `string` | `"en-US"` / `"USD"` | Formatting of every amount, the axis ("$50K") and the dates. |

Other props go to the card (`ChartCard`). The file also exports `sampleFinancialTrendsPeriods` and the types `FinancialTrendsChartProps`, `FinancialTrendsPeriod`, `FinancialTrendsBucket` and `FinancialTrendsSeries`.

## Notes

- The card is as wide as its container (560px in Figma) and the grid is drawn at the measured width; the height follows the content (472px). The grid has 15 rows of 12px squares 3px apart (222px). Its columns are spread from edge to edge, 12px wide while there is room for 3px between them (32 columns at Figma's 477px plot), narrower when there isn't.
- Every square stands for an equal amount: the axis' top over the 15 rows ($3,333.33 on the sample's $0–$50K axis). A column is its outflow in squares from the bottom, then its inflow on top, each rounded at its edge of the stack, so the column's height is its total. The axis runs from $0 to a round top that holds the tallest column (1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6 or 8 × 10ⁿ a step), one label every three rows, each centred on the gap where its value is reached; $0 and the top are kept inside the plot. Amounts below zero count as 0.
- The x axis follows the buckets' time span: month names over a long period, a date every few days over a few weeks, weekday names over a week, each centred on its stretch of the axis (a column's slot spans its bucket). The tooltip names the bucket: a calendar month "May 2026", a day "Tue, Dec 22, 2026", part of a day "Tue, Dec 22, 6 AM – 12 PM", several days "May 17 – 28, 2026".
- The marker line is Figma's dashed 1px line (4/4, fitted to the plot with half a dash at each end) fading from 2% at the ends to #171717 in the middle. The tooltip sits 10px right of it, or left of it near the end of the plot, its top 18px over the column's highest square (its date row level with it), kept inside the plot; it lists the shown series.
- The big number adds up money in minus money out over the period's buckets (both series, also while one is hidden).
- The grid is a slider: one tab stop. The arrow keys move the selection one column (Page Up / Page Down an eighth of the columns, Home / End the first and last). A new period keeps the selected moment when it covers it, else selects its latest column. The legend items are toggle buttons (pressed while their series is shown); hovering or focusing one fades the other series' squares. Focus rings are blue.
- With `prefers-reduced-motion: reduce` nothing animates; the server render is the final state.
- The sample opens on Year (Figma's January to December, where its control says Week), keeps Figma's total and reads the tooltip from the selected column; the y labels sit on their values and the month names under their months: see FIGMA-GAPS.md.
- Figma: 1473:84375 ("Financial Trends Chart", page "Home Frebies chart").

