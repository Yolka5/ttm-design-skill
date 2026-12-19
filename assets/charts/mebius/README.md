# Mebius charts, adapted for TTM-Design

Three of the ten free Mebius chart cards, kept as reference code for `references/charts.md`:

| Folder | Type | Why it is here |
| --- | --- | --- |
| `total-expenses/` | Line with a soft area | The calmest set of motions; the baseline for a simple chart. |
| `category-breakdown/` | A meter of thin ticks instead of a pie | Whole-percent shares, a value-control scrub, a pinned category. |
| `financial-trends/` | Dot-matrix columns | Equal squares per amount, a ripple entrance, a period change that recolours only what changed. |

`shared/` holds the parts they import (card, menu, segmented control, tooltips, format helpers, the anime.js motion hooks in `use-chart-motion.ts`) and `charts-theme.json`, the original tokens.

**Re-themed to TTM:** `ttm-charts-theme.css` points every Mebius variable at TTM tokens (font, surfaces, ink, line, the family's main and meaning colours). Load it after `assets/tokens.css` and the family CSS. The `.tsx` files are unchanged Mebius code.

**Running them:** React with Tailwind v4, `animejs@^4.5.0` and `radix-ui@^1.8.1`, plus shadcn's `cn` helper. Imports point at `@/components/...`, so fix the paths for your project. For a single-file page, build the chart in plain JS from the rules in `references/charts.md` instead.

Charts adapted from Mebius (mebius.design) by Keitoto Studio, MIT. The MIT notice is in `LICENSE` here and in every chart folder; keep it with any copy or adaptation.
