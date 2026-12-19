# Category Breakdown Chart

Source: https://www.mebius.design/freebies/charts/category-breakdown (registry charts-category-breakdown.json)
npm: animejs@^4.5.0
Shared parts used (in ../shared): charts-theme, charts-chart-card, charts-button, charts-icons, charts-change-badge, charts-tooltip-lines, charts-use-chart-motion, charts-use-chart-size, charts-use-controllable-state, charts-format
Preview size: 980x305

A spending breakdown card: the month's revenue and expenses with their change from last month in badges, a Manage balance button, and the expenses as a meter of thin round ticks split among the categories, each starting with a tall tick under its name and share and shaded by its parts. Hover, drag or the arrow keys pick a part: its ticks rise, the other categories fade and a tooltip gives its amount and share; a click or Enter pins the category. Animated with anime.js: the figures count up, the ticks rise from left to right, the names come in as their ticks rise, and new amounts move the tall ticks and names while the ticks change colour.

A spending breakdown card: the month's revenue and expenses side by side, each with its change from last month in a green (or red) badge, a "Manage balance" button, and the expenses as a meter of thin round ticks split among the categories. Each category starts with a tall tick under its name and share of the expenses, and its ticks are shaded by its parts, lightest first (Rent, Utilities and Repairs in Rent & Utilities). Hover, drag or arrow along the meter: the pointed-at part's ticks rise, the other categories fade and a dark tooltip gives the part's amount and share of the expenses; a click, a tap or Enter pins the category (again to unpin it). Everything moves with anime.js: the figures count up from zero and the badges pop, the divider draws in from the left, the ticks rise from the floor from left to right with each tall tick overshooting a little, and each category's name comes in as its tick rises while its share counts up. New amounts move the tall ticks (the old ones shrink, the new ones grow) and slide the names to their places while the ticks change colour and the numbers count; the tooltip fades in and glides from part to part.

## Usage

With the sample data (the Figma month: $18,645.16 of revenue and $6,364.81 of expenses over four categories of three parts each):

```tsx
import { CategoryBreakdownChart } from "@/components/category-breakdown-chart"

export function Example() {
  return <CategoryBreakdownChart className="max-w-[980px]" />
}
```

With your own data:

```tsx
"use client"

import * as React from "react"

import { CategoryBreakdownChart, type CategoryBreakdownCategory } from "@/components/category-breakdown-chart"

const categories: CategoryBreakdownCategory[] = [
  {
    key: "housing",
    label: "Housing",
    color: "purple",
    items: [
      { label: "Mortgage", amount: 1840 },
      { label: "Energy", amount: 212.4 },
    ],
  },
  { key: "food", label: "Food", color: "orange", amount: 734.15 },
  { key: "transport", label: "Transport", color: "blue", amount: 298.6 },
  {
    key: "savings",
    label: "Savings",
    color: "green",
    items: [
      { label: "Pension", amount: 500 },
      { label: "Rainy day", amount: 250 },
      { label: "Travel", amount: 150 },
    ],
  },
]

export function Example() {
  const [category, setCategory] = React.useState<string | null>("food")

  return (
    <CategoryBreakdownChart
      className="max-w-[980px]"
      revenue={5120}
      previousRevenue={4980.5}
      previousExpenses={4102.33}
      categories={categories}
      category={category}
      onCategoryChange={setCategory}
      changeLabel="vs October"
      manageLabel="Budget settings"
      onManageClick={() => console.log("open the budget settings")}
      locale="en-GB"
      currency="GBP"
    />
  )
}
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | `string` | `"Category Breakdown"` | The card's accessible name (the card shows no title). |
| `revenueLabel` / `revenue` | `string` / `number` | `"Total revenue"` / `18645.16` | The first figure. |
| `previousRevenue` | `number` | `17008.43` | Last month's revenue: the first badge shows the change from it (left out without one). |
| `expensesLabel` | `string` | `"Monthly expenses"` | The label over the second figure, the sum of the categories. |
| `previousExpenses` | `number` | `6021.37` | Last month's expenses: the second badge shows the change from them. |
| `changeLabel` | `string` | `"This month"` | The soft text after the badges. |
| `categories` | `CategoryBreakdownCategory[]` | `sampleCategoryBreakdownCategories` | The meter, in order: `{ key, label, amount?, color?, items? }`. `amount` is the sum of the `items` when left out. `color` is `"purple"`, `"blue"`, `"orange"`, `"green"` or `"yellow"` (in turn by default). `items` (`{ label, amount }`) split the category's ticks by their amounts, each in its own shade, lightest first; a category without items fades through three shades in thirds. |
| `category` / `defaultCategory` / `onCategoryChange` | `string \| null` | `null` | Controlled or uncontrolled pinned category (by `key`): its ticks stay lit while the others fade. |
| `manageLabel` / `onManageClick` | `string` / `() => void` | `"Manage balance"` / – | The button beside the figures and what it does. |
| `locale` / `currency` | `string` | `"en-US"` / `"USD"` | Formatting of the amounts and the percentages. |

Other props go to the card (`ChartCard`). The file also exports `sampleCategoryBreakdownCategories` and the types `CategoryBreakdownChartProps`, `CategoryBreakdownCategory`, `CategoryBreakdownItem` and `CategoryBreakdownColor`.

## Notes

- The card is as wide as its container (980px in Figma) and the meter is drawn at the measured width; the height follows the content (305px). The meter is 124px tall: as many ticks as keep Figma's 8.68px pitch (109 over 940px), each 3px of colour in a 1px ring of the same colour with round ends, its core lit 19% white by Figma's inner shadow. A category's first tick runs the meter's height, the others are 72px, standing on its bottom edge.
- Each tick stands for an equal share of the expenses: a category gets the ticks its share covers (cumulative shares rounded, at least one while there are enough), and its items split them the same way. Three items take the colour's 100, 300 and 500 steps, two the 300 and 500 steps, one the 500 step. The shares over the meter are whole percents that add up to 100.
- A category's name and share start 8px right of its tall tick and are cut short (or hidden) before the next one. On a card narrower than about 650px the button wraps under the figures, under about 460px the figures stack.
- The badges show the change from last month in whole dollars, as Figma writes them: green with arrow-circle-up, or red with arrow-circle-down when the figure fell (a rise in spending is green too).
- The meter is a slider over the parts (one tab stop): the pointer, a drag or the arrow keys (Home, End) pick a part and show its tooltip, Enter or Space pins its category (again to unpin it), Escape lets go of both. The focus rings are blue.
- With `prefers-reduced-motion: reduce` nothing animates; the server render is the final state.
- The shares and the badges are read from the data (32%, 24%, 20% and 24% for Figma's 50%, 28%, 22% and 22%; +$1,637 and +$343 for Figma's $163,747), the shades are read as each category's parts and every share sits 4px under its name: see FIGMA-GAPS.md.
- Figma: 1473:77602 ("Category Breakdown Chart", page "Home Frebies chart").

