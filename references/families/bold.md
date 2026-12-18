# Bold

Loud, funny and physical. One saturated colour at full strength, huge display type with a handwritten line thrown over it, and the product's own stuff spilling across the page: drips, crumbs, stickers, objects that drop and roll. It is the family of packaging, snacks, games and celebrations. It works because it is confident about one thing at a time, and the facts underneath stay neat.

## References

- **B-Egg** (b-egg.farm, liquid egg): the yolk wave on the carton becomes every section edge. Tall condensed all-caps headlines (102px, line height 0.86) with a brush script from the same type family writing itself over them. Food photos inside the letters. Mineral names in tilted outlined ovals. A hand-drawn ink hen. Eggs dropping and rolling. A blur-to-sharp loader with a counter. The storage facts sit in a tidy mono grid, untouched by the fun.
- **Chess.com year in review** (2026): one stat per screen, each screen in its own colour mood (teal, ember, violet, gold) with soft glows in the corners. Huge round heavy numbers that roll up while the background warms, then a light sweep across the final number. Glossy 3D icons that pop in with sparkles. Rows arriving one by one. Short funny lines ("Maybe get a job?").

## When to choose it

- **Fits:** food and drink, snacks, packaging-led brands, kids, games, sport and fitness hype, festivals, year-in-review recaps, anything that should make people grin.
- **Not for:** health worries, money, legal or medical trust (Luminous or Plain), heavy industry (Cinematic), literary or cultural subjects (Editorial).

## Palette

One hero colour, used at full strength on big areas, plus a warm light ground and a deep dark ink. Whole sections can switch to the hero colour as their ground.

| Token | B-Egg values | Role |
| --- | --- | --- |
| Hero | `#F4B30C` yolk | Section grounds, big shapes, the button, script on dark |
| Light ground | `#FBF9F1` cream, `#F6F4ED` paper | Most sections |
| Ink | `#1A1200` brown-black | Display type, body, the footer ground |
| Soft line | `#DDD9C5` | Hairlines in the fact grid |

**Building a palette for a new subject:** take the hero colour from the product itself (yolk, chilli red, lime, berry, cola brown) at its most saturated. Pick a light ground that is the hero colour's warm or cool off-white, not pure white. Pick an ink that is the hero colour pushed almost to black, so the ink feels related. Add a second colour only if the product has one (a label, a lid).

**Story mood sets** (for stories and recaps, one per screen, a dark base glowing into the colour):

| Mood | Base to glow | Suits |
| --- | --- | --- |
| Teal | `#0B2A30` to `#1F6F6B` | Travel, places, the world |
| Ember | `#2A0B06` to `#E0502A` | Streaks, heat, intensity |
| Violet | `#16113A` to `#6E55F0` | Night, time, dreams |
| Gold | `#2A1C00` to `#E9A90C` | Wins, totals, records |
| Lime | `#0F2410` to `#7CC242` | Growth, games, energy |

Text on the hero colour is the ink colour, not white, unless the hero is dark.

## Type

Three voices, and that is the point of the family:

- **Display:** shouts. Either tall condensed all caps (B-Egg) or round heavy lowercase (the chess recap). Line height 0.85 to 0.9, tight, no letter spacing. 4rem to 9rem.
- **Script:** a brush or marker hand, thrown over the display type at an angle of -4 to -10 degrees, overlapping it by a third of the display's cap height. It says the warm half of the message ("Liquid egg in a bottle"). It can run a whole line, and it can appear in several sections, but only one script line per screen.
  - **It overlaps the gap, never the letters.** The script sits on the display's last line, crossing the space below the baseline or beside the last word, in a colour that contrasts with the display (ink over hero colour, hero colour over ink). If the script runs through the display's letters, both become unreadable. Smaller display sizes need less overlap (about 0.14em of the script's size); check every heading at 1440, 1024 and on a phone.
  - **On phones** the script may wrap: make it smaller, tilt it less (about -3 degrees) and drop the negative margin so it can't climb into the heading.
- **Facts:** a mono or plain sans at small sizes for specs, storage, prices and legal. Neat, gridded and calm.

| Pair | Suits |
| --- | --- |
| Big Shoulders Display 800 caps + Caveat Brush + DM Sans + DM Mono | Food, drink, farms, markets |
| Bricolage Grotesque 800 at width 75 caps + Sedgwick Ave Display + Bricolage 400 | Streetwear, sport, festivals |
| Rubik 800 lowercase + Kalam 700 + Rubik 400 | Recaps, games, kids, friendly apps |
| Anton caps + Gochi Hand + Space Grotesk 400 + Space Mono | Snacks, energy drinks, loud launches |

When a brand has its own type family with matching cuts (B-Egg's "Summer Loving" has a sans, a script and a solid), use it: display and script from one family always look made for each other.

## Shape and material

- **Edges:** sections end in the product's own shape, drawn as an SVG path the width of the screen: a wave, a drip, a pour line, a bite, a torn wrapper, a tyre tread. Repeat the same edge through the page.
- **Drips have to look like liquid or not be there.** Regular, evenly spaced drips with identical round ends read as clip art. Real ones: few of them, uneven lengths (a couple long, most short), thicker where they leave the edge and narrowing before a round bead, spaced by chance not by a grid, and in the liquid's own colour with a slightly darker underside. If the subject isn't a liquid, use its own edge instead (tread for vehicles, crumbs for bakeries).
- **Stickers and tags:** short words in outlined ovals or pills, tilted between -14 and 14 degrees, scattered like stickers on a lunchbox. Mineral names, flavours, awards, ingredients.
- **Type filled with pictures:** a few big caps words with a food or texture photo clipped inside the letters.
- **Objects:** the product or its ingredients as cut-out photos or glossy 3D renders that drop, roll, bounce and tilt with the scroll.
- **Mascot (optional):** a drawn character in ink, black and white or one colour, bursting out of a section edge. One per site.
- **Radii:** buttons are pills or chunky 12px rectangles; photos have 16 to 24px corners or none at all where they bleed.

## Light

- Corner glows on story screens: two large blurred radial gradients in the mood colour, drifting slowly.
- A light sweep: a diagonal band of white at 40% crosses a number or a product once, 700ms, after it lands.
- Sparkles: three to five small four-point stars that pop around an object when it lands, then fade. Only on the set piece or a win.
- Soft studio shadows under objects so they sit on the ground.

## Motion

Physical, bouncy and quick. Things have weight: they drop, land with a bounce, and settle.

| What | How |
| --- | --- |
| Pop in | Scale from .6 to 1 with `cubic-bezier(.34,1.56,.64,1)` over 520ms |
| Drop and land | Fall with ease-in 450ms, then a 2-step bounce (10% then 3% of the fall height) |
| Script write-on | The script line reveals left to right with a clip mask over 900ms, ease-out, when it scrolls into view |
| Rolling numbers | Each digit spins with a slight vertical blur and lands, 1.2 to 1.6s total, expo out, then the light sweep |
| Colour follows the number | The screen's glow moves from the mood's base towards its bright colour as the number rolls |
| Rows | Arrive one by one, 90ms apart, fading up 12px, then their values fill in |
| Loader | Allowed: a counter and bar to 100 over 1.5s on a stuttering ease (fast, pause, fast), 1.0s and starting at 85 on a return visit, then the hero blurs to sharp. Only when the opening is a big image or video worth waiting for |
| Scroll | One pinned scene where the scroll drives something physical (a convoy rolling past, a pour filling, a box unpacking), plus `data-scrub` on stickers and frames. Smooth wheel on, rate about 10 |

## Buttons and controls

- **Main action:** a chunky pill in ink with the hero colour or cream text, or a hero-coloured pill on dark. Bold weight, sentence case or caps to match the display face.
- **Second action:** an outlined pill in ink.
- **Email sign-up:** one wide outlined field and a square hero-coloured button with an arrow or "Go".
- No glass, no grey quiet buttons.

## Moves

Uses: shaped section edges, script over display type, type filled with pictures, stickers and tags, objects that drop and roll, rolling numbers with a light sweep, colour that follows a number, corner glows on stories, sparkles on a win, percentage loader, product tilting as it passes, mascot.

Never: frosted glass, contour glow, thin serif display type, dot charts, hand editing marks (those are Editorial), sheet stacks.

Interaction parts (`interaction.md`): chunky, quick and physical. Overshoot is allowed on pops and landings, menus bloom with a bounce, liquid joins are thick, a win gets a burst that never repeats the same way. Buttons carry their whole action with a fat fill or a ring. No glass, and the facts block stays on the quiet setting.

## Allowed here

- **All-caps display headlines,** because loud packaging-style type is the family's voice.
- **Whole script lines, in several sections,** one per screen, because the handwritten half of the message is what makes it personal.
- **A percentage loader,** when the opening is a big reveal, because it builds the moment.
- **Jokes** in the copy and small playful details (a sound button, a mascot reacting), off by default where they make noise.

## Avoid

- Two hero colours fighting at full strength in one screen.
- Script on top of script, or script used for information.
- Letting the fun reach the facts. Prices, specs, storage and legal stay in the plain grid.
- Clip-art food. Real photos or well-made renders only.

## Use pages in this family

A game, a kids' app or an order flow: the hero colour as the frame, chunky pill controls, a round heavy display face for numbers and titles, rows that pop in. Keep inputs plain and large. See `use/app.md` or `use/tool.md` for structure.

## Show pages in this family

A brand world (`show/world.md`) for products, or stories (`show/stories.md`) for recaps. The page is a run of screens, each with one huge headline, one object or picture, and the material's edge leading into the next.

## Examples

- `examples/ember-sauce/`: a small-batch hot sauce maker (Show, brand world).
- `examples/library-year/`: a city library's year in reading (Show, stories).

## Checklist

- Does the hero colour come from the product, at full strength, on big areas?
- Is there one shaped edge from the product's material, repeated?
- Is the display type huge and tight, with one script line per screen thrown over it at an angle?
- Is there exactly one set piece, and do objects have weight (drop, land, settle)?
- Do the facts sit in a calm, gridded block untouched by the fun?
- Do numbers roll and land, with a sweep, on first view only?
- Is there no glass, no grey button and no label above a heading?
- Does the page still read top to bottom with reduced motion on?
