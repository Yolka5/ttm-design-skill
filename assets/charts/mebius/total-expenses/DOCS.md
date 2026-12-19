# Total Expenses Chart

Source: https://www.mebius.design/freebies/charts/total-expenses (registry charts-total-expenses.json)
npm: animejs@^4.5.0
Shared parts used (in ../shared): charts-theme, charts-chart-card, charts-icons, charts-menu, charts-swatch, charts-trend, charts-use-chart-motion, charts-use-chart-size, charts-use-controllable-state, charts-format, charts-series
Preview size: 520x503

A spending card on a blue glow: the period's total and its change, a legend of categories with amounts and trends, and a line chart with a soft area. A Weekly / Monthly / Yearly menu morphs the line; hover or arrow keys read the points. Animated with anime.js.

A spending card on a soft blue glow: the period's total with its change, a legend of categories (colour swatch, amount and trend), and a line chart with a fading area under it. The period button (Weekly / Monthly / Yearly) swaps everything the card shows; hover the chart, or focus it and use the arrow keys, to read a point. Everything moves with anime.js: the glow fades in, the total counts up and the line draws itself when the card scrolls into view, and a new period morphs the line while every number counts to its new value.

## Usage

With the sample data (the Figma content, Monthly selected):

```tsx
import { TotalExpensesChart } from "@/components/total-expenses-chart"

export function Example() {
  return <TotalExpensesChart className="max-w-[520px]" />
}
```

With your own periods:

```tsx
"use client"

import * as React from "react"

import { TotalExpensesChart, type TotalExpensesPeriod } from "@/components/total-expenses-chart"
import { WalletSolidIcon } from "@/components/ui/chart-icons"

const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]

const periods: TotalExpensesPeriod[] = [
  {
    value: "this-week",
    label: "This week",
    total: 1840.25,
    change: -3.4,
    changeLabel: "vs last week",
    categories: [
      { id: "food", label: "Food", amount: 612.4, change: 5.1, changeLabel: "this week", color: "orange" },
      { id: "travel", label: "Travel", amount: 940, change: -8.2, changeLabel: "this week", color: "blue" },
      { id: "fun", label: "Fun", amount: 287.85, change: 1.3, changeLabel: "this week", color: "purple" },
    ],
    points: [120, 260, 410, 690, 980, 1420, 1840.25].map((value, i) => ({ x: i / 6, value, label: days[i] })),
    axis: days,
  },
  {
    value: "last-week",
    label: "Last week",
    total: 1905.7,
    change: 2.2,
    changeLabel: "vs the week before",
    categories: [
      { id: "food", label: "Food", amount: 582.65, change: -1.2, changeLabel: "last week", color: "orange" },
      { id: "travel", label: "Travel", amount: 1024, change: 4.6, changeLabel: "last week", color: "blue" },
      { id: "fun", label: "Fun", amount: 299.05, change: 0.4, changeLabel: "last week", color: "purple" },
    ],
    points: [210, 380, 640, 820, 1210, 1560, 1905.7].map((value, i) => ({ x: i / 6, value, label: days[i] })),
    axis: days,
  },
]

export function Example() {
  const [period, setPeriod] = React.useState("this-week")

  return (
    <TotalExpensesChart
      className="max-w-[520px]"
      eyebrow="Wallet"
      title="Weekly spending"
      icon={<WalletSolidIcon />}
      periods={periods}
      period={period}
      onPeriodChange={setPeriod}
      currency="EUR"
      locale="de-DE"
      onMoreClick={() => console.log("open the card menu")}
    />
  )
}
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | `string` | `"Total Expenses"` | Label/04 Semibold; also the card's accessible name. |
| `eyebrow` | `string` | `"Spending"` | The small line above the title. |
| `icon` | `React.ReactNode` | `<CreditCardUpIcon />` | Drawn white at 20px in the blue tile. |
| `periods` | `TotalExpensesPeriod[]` | `sampleTotalExpensesPeriods` | One menu option each: `value`, `label`, `total`, `change` (percent) + `changeLabel`, `categories`, `points`, `axis`. |
| `period` / `defaultPeriod` / `onPeriodChange` | `string` | `"monthly"`, else the first | Controlled or uncontrolled period. |
| `onMoreClick` | `() => void` | – | Called by the ⋯ button. |
| `locale` / `currency` | `string` | `"en-US"` / `"USD"` | Formatting of every amount; the total draws the currency symbol smaller, on the side the locale puts it. |

A category is `{ id, label, amount, change, changeLabel?, color? }` with `color` one of `"blue" \| "orange" \| "purple" \| "green" \| "yellow"` (the swatch). A point is `{ x, value, label? }`: `x` from 0 (start of the period) to 1 (end), values drawn on 0 to the highest value, `label` shown in the hover pill (default: the axis label under the point). `axis` labels are spread evenly under the chart and don't have to match the points. Other props go to the card (`ChartCard`). The file also exports `sampleTotalExpensesPeriods` and the types `TotalExpensesChartProps`, `TotalExpensesPeriod`, `TotalExpensesCategory`, `TotalExpensesPoint` and `TotalExpensesColor`.

## Notes

- The card is as wide as its container (520px in Figma); the line is drawn in pixels at the measured width, so it stays crisp at any size. Its height follows the content (503px with three categories).
- The glow is two blurred ellipses behind the content (Figma "layer blur 200", which Chrome matches with `blur(90px)`); the period button and the icon tile reproduce Figma's Glass effect with a translucent fill and a 1px white inner rim.
- Hover shows a dashed crosshair, a dot and a blue value pill (not drawn in Figma; built from the library's dashed line and pill). The pill stays inside the card near the edges. The chart is focusable: arrow keys and Home / End move between points, Escape hides the pill, and the value is announced to screen readers.
- A new period morphs the line: both polylines are resampled on the same x positions, so the morph starts and ends exactly on the drawn lines. The legend amounts, the total and the percentages count to their new values.
- With `prefers-reduced-motion: reduce` nothing animates; the server render is the final state.
- The Weekly and Yearly samples are not in Figma (the Figma card shows Monthly over SUN–SAT labels).
- Figma: 1473:84261 ("Total Expenses Chart", page "Home Frebies chart").

