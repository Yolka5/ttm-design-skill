# Dot-matrix cash flow (560x472)

**What makes it good:** Bars built from equal squares, each square = equal amount: money out blue from bottom, money in grey on top. Reads like a pixel chart, very distinct.

**Interaction:** Hover/drag/arrows pick a column: dashed line + tooltip with dates and both amounts; legend toggles a series.

**Motion and numbers:** Matrix ripples in, squares light column by column while total counts, then the line runs down and tooltip pops. New period slides columns and recolours only changed squares. 300-1500 ms.

All charts: React + anime.js v4, respect prefers-reduced-motion (server render = final state), keyboard reachable with blue focus rings, sample data built in. Full docs and props: DOCS.md. Code: the .tsx here + ../shared.
