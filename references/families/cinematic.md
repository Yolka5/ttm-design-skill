# Cinematic

Heavy, confident and media-led. Near-black and off-white grounds, real footage and photographs carrying all the colour, frosted glass over them, and slow, weighty motion: sections slide over each other like steel sheets, pictures drift, the product is shown part by part. It is the TTM family. It works because the pictures are strong and everything else gets out of their way.

## References

- **TTM** (Tomer Tamir Machinery): glass pills over video that lift and glow on hover; full-screen sheets that slide over each other, each from its own direction; an order pill that opens into a longer label; a full-bleed photo band that drifts as you scroll, with the copy in the empty part of the picture; a pinned product opening that steps through one product's parts. Exact code in `assets/originals/`.
- **Anduril:** opens on video with no headline. Products as a mosaic of strong pictures, each with only its name. Product names huge and tight. Chapters change by flat colour bands, black to grey to off-white.
- **Scale:** one calm sentence in large light type, centred over dimmed media, then the page turns from dark to light. Confidence comes from size and space, not weight.
- **Traffic management dashboard** (a concept): a desaturated satellite map as the ground, frosted glass cards over it that blur the terrain, thin light type, huge thin numbers ("78.3%"), line drawings of the buses, one warm accent for deviations.

## When to choose it

- **Fits:** machinery, vehicles, aerospace, defence, energy, construction, engineering, architecture photography, outdoor and expedition brands, film, operations and monitoring dashboards.
- **Not for:** calculators, engineering tools and lessons, even about machines (Plain), food and play (Bold), health and personal money (Luminous), writing and culture (Editorial), admin tools (Plain).

## Palette

Pictures carry the colour. The interface is near-black, grey and off-white, with one metal or signal accent.

| Token | Value | Role |
| --- | --- | --- |
| Night | `#0B0C0E` | Openings, sheets, dashboards |
| Ink on night | `#F4F3EF` | Type on dark |
| Soft on night | `#A9A9A3` | Secondary text |
| Steel | `#8E9291` | A middle chapter band |
| Light | `#F1F0EA` | Light chapters |
| Ink on light | `#121212` | Type on light |
| Accent | `#C9A46A` brass (TTM used amber `#B56A20`) | One action, one highlight |
| Signal | `#F0A03C` | Dashboards only: a deviation, a warning |

**Building a palette for a new subject:** take the accent from the product's metal or paint (brass, safety orange, signal yellow, anodised blue), at medium saturation. Everything else stays neutral, so the footage reads.

## Type

- **Display:** one face, big and tight: line height 0.95 to 1.05, tracking about -0.02em. Heavy for force (Anduril's product names) or light for calm authority (Scale's statements). Never the medium weights at display size.
- **Numbers:** in dashboards, huge and thin (weight 200 to 300), tabular, with the unit small and grey.
- **Body:** a plain sans.
- **Case:** sentence case. Uppercase only on pills and on names written that way, like a model number.
- **Handwritten:** one word per page at most, and only for a brand with a personal voice (TTM's "Change").

| Pair | Suits |
| --- | --- |
| Archivo 700 (width 100 to 125) + Instrument Sans | Machinery, vehicles, TTM |
| Inter Tight 300 for statements and numbers + Inter | Energy, aerospace, dashboards |
| Schibsted Grotesk 800 + Schibsted Grotesk 400 | Defence, construction, hard products |
| Newsreader 300 for statements + Archivo | Architecture, film, expeditions |

Display sizes are set against the viewport height as well as the width (`--show-display` in `assets/show.css`), or they collide with the picture on short laptop screens.

## Shape and material

- **Media runs full-bleed.** Content sits on a wide grid, up to about 80rem.
- **Sheets:** full screens that slide over each other.
- **Glass panels and pills:** dark or light frosted glass over media.
- **Line drawings of the machine:** for dashboards, a thin-line side view of each vehicle or unit.
- **Maps and terrain:** satellite or relief imagery, desaturated and darkened, as the ground of a dashboard.
- **Radii:** media 14px or full bleed; cards 20 to 24px; pills.

## Light

- Glass: `rgba(20,20,22,.6)` with `backdrop-filter: blur(24px)`, a hairline inner light at 8 to 12%.
- A glow that follows the pointer on glass pills.
- Dark products on dark pages need a little light around them: a soft glow or a lighter floor.
- No colour glows. The light comes from the pictures.

## Motion

Slow and weighty. Big things move as if they are heavy.

| What | How |
| --- | --- |
| Sheets | Slide over the previous screen, each from its own direction, tied to scroll, `cubic-bezier(.77,0,.175,1)` |
| Parallax | Photo bands drift 8 to 15% against the scroll |
| Product sequence | Pinned section; the product picture changes in place (whole, inside, one part) while hairlines fill |
| Reveals | 600 to 900ms, expo out, 40px rise |
| Pills | Lift 3px and grow 2% on hover with a springy curve; a glow follows the pointer |
| Loader | Allowed only when the opening is heavy video: a thin line or a percentage that resolves into the footage, 1.5s at most |
| Smooth wheel | Allowed on Show pages, short duration, never on Use pages |

## Buttons and controls

- **Show:** glass pills, uppercase with wide tracking, over media; solid pills on light sections. The order pill can open into a longer label on hover.
- **Use (dashboards):** dark glass chips and pill tabs, the chosen one filled white with dark text, icon buttons as 40px glass circles.

## Moves

Uses: sheet stack, parallax band, product sequence, glass pills and panels, pointer glow on pills, letters reveal for one headline, mosaic, atmosphere band, chapter colour bands, map ground with glass cards, line drawing of the machine, huge thin numbers.

Never: stickers, script over display, hand marks, colour glows, bounce on content, dot-matrix charts as decoration.

Interaction parts (`interaction.md`): dark and slow, about 1.2 times the default durations, no overshoot on content. Frosted glass over media for menus and panels; morphs, travelling pills, rolling thin numbers, charts in reading order, machine-work panels and chips with deep tints all fit. Liquid joins only on one hero control. No bloom menus with bounce, no washes, no bent space on Use pages.

## Allowed here

- **Uppercase on pills,** because they read as labels on equipment.
- **A loader before heavy footage,** because the footage needs to arrive whole.
- **Dark only, on Use pages too.** Cinematic is a night family: its dashboards stay dark and do not offer a light theme, an exception to the both-themes default in `brief.md`. Say so in the playback.

## Avoid

- Empty gradients where a picture should be. Without strong media, use a calm page with strong type.
- Fake readouts, coordinates and spaced mono labels on dashboards. The data is real or it is not there.
- More than one full-bleed loud screen in a row.

## Use pages in this family

Dashboards and control rooms: the map or footage as ground, glass cards over it, huge thin numbers, line drawings of the units, one signal colour. See "Control-room dashboards" in `use/tool.md` for how to make one look as good as the best references.

## Show pages in this family

The scroll story in `show/stage.md`: nav, an opening (media, statement or product), a sheet stack or product sequence, proof, an atmosphere band, chapters, a closing, a footer. Give it one long pinned scene where the scroll drives the subject's own scale, such as a huge thin clock running through a night while the footage cross-fades and a route line fills (see "Control the scroll" in `show/motion.md`).

## Examples

- `examples/foil-ferry/`: an electric hydrofoil ferry builder (Show, scroll story).
- `examples/windfarm-ops/`: an offshore wind farm operations dashboard (Use, tool).
- The TTM Beaver section and the systems demo in the demo hub.

## Checklist

- Do pictures carry the colour, with the interface neutral and one accent?
- Is the display type big and tight, sized against the viewport height?
- Do big things move slowly, as if heavy?
- Is the glass over media, never over a plain ground?
- On Show pages, is there one set piece (sheets, product sequence or a footage opening)? Use pages have none.
- On dashboards, is every number real and every label plain, with no fake readouts?
- Does text over media sit in the empty part of the picture and pass contrast?
- Does the page work at 1366 by 768 without type colliding with the picture?
