# Spending meter of thin ticks (980x305)

**What makes it good:** Replaces a pie with a row of ~109 thin round ticks (8.68px pitch), one tick per equal share. Each category starts with a tall tick + name/share, its parts shaded lightest to darkest (100/300/500 steps).

**Interaction:** Slider over parts: hover/drag/arrows raise the part's ticks, fade others, tooltip with amount+share; click/Enter pins the category.

**Motion and numbers:** Ticks rise left to right, tall tick overshoots a bit, names arrive as their tick rises. Shares are whole % that sum to 100. Change badges green/red. Durations 300-1600 ms.

All charts: React + anime.js v4, respect prefers-reduced-motion (server render = final state), keyboard reachable with blue focus rings, sample data built in. Full docs and props: DOCS.md. Code: the .tsx here + ../shared.
