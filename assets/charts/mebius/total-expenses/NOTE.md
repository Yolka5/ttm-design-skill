# Line + soft area on a blue glow (520x503)

**What makes it good:** Classic line chart made premium by a blue glow background, soft area fill and a legend that carries amounts and trend arrows.

**Interaction:** Weekly/Monthly/Yearly menu morphs the line; hover or arrows read points.

**Motion and numbers:** Fewest moving parts of the set (600-1400 ms, inOutCubic morph) - good baseline for a simple chart.

All charts: React + anime.js v4, respect prefers-reduced-motion (server render = final state), keyboard reachable with blue focus rings, sample data built in. Full docs and props: DOCS.md. Code: the .tsx here + ../shared.
