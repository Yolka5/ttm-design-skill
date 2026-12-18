# Editorial

Crafted, human and considered. Paper and ink, a light serif that speaks even at paragraph size, and the brand's own hand on the page: words circled and underlined like an editor's draft, objects sketched in a single line, sections meeting on a torn or inked edge. Calm, intelligent, a little witty. It works because it looks made by a person who cares about words.

## References

- **Ellipsus** (ellipsus.com, a writing tool): "Write like a human." in a light narrow serif on near-black with faint stars and a sketched paper plane. The app rises out of the dark. Sections meet on torn, brushed edges, dark to grey to paper. "Made for [passionate / creative / aspiring] writers" swaps one coloured word. A wavy red underline, a green hand-drawn circle, a purple underline mark the key words. Line-drawn books, a mug on books with steam rising, a desk lamp with flickering rays, paper cranes, a door with pages flying out. Body copy at headline size in the serif. Measured: Roslindale Display Narrow 300 at 60 to 80px, Manrope body 18 to 28px, ink `#282825` on `#F4F4F2`, night `#020203`, green `#529A6A`, red `#EB5B55`. Reveals 0.5s `cubic-bezier(.19,1,.22,1)`.
- **SEBTO** (sebto.media, an independent media outlet): dark `#141414` ground, a huge thin grotesque wordmark, greyscale cut-out photos of people and objects with one small red object stuck on as the brand mark, rounded white cards on black, outlined ellipse buttons, condensed heavy posters for special projects.
- **NRK** (Norway's broadcaster): long reads with confident typography, collage images, colour used for meaning.

## When to choose it

- **Fits:** writing and reading, books, magazines, culture, museums, schools and courses, studios, architecture, research, nonprofits with ideas to explain, personal sites.
- **Not for:** loud consumer products (Bold), phones and health (Luminous), machines and vehicles (Cinematic), admin tools (Plain).

## Palette

Paper, ink and a pen. Colour is used the way a person uses a pen: a few marks, each one meaningful.

| Token | Light | Dark |
| --- | --- | --- |
| Paper | `#F4F3EE` | `#0E0E10` (night) |
| Paper raised | `#FAF9F6` | `#1B1B1E` |
| Grey paper (a quieter section) | `#E6E5E0` | `#2A2A2E` |
| Ink | `#22211E` | `#F1EFEA` |
| Soft ink | `#6E6B63` | `#A5A29A` |
| Line | `rgba(34,33,30,.14)` | `rgba(241,239,234,.14)` |

**Pens** (one or two per site, plus the ink):

| Pen | Value | Suits |
| --- | --- | --- |
| Red | `#E0533F` | Edits, emphasis, a single brand mark (SEBTO's tomato) |
| Green | `#4F9A68` | Approval, nature, "yes" |
| Violet | `#8E5BD9` | Creativity, an alternative voice |
| Orange | `#EE6A1F` | Media, urgency, headlines on black |
| Blue pencil | `#3B6FD8` | Architecture, plans, schools |

**Building a palette for a new subject:** choose the paper's warmth from the subject (warm cream for books and food writing, cool grey-white for architecture and research), then one pen that the subject would really use (a teacher's red, an architect's blue pencil, a gardener's green).

## Type

- **Speaks:** a light, high-contrast serif at weight 300 to 400, used big: headlines at 3.5 to 6rem, and also whole paragraphs at 2 to 3.75rem with line height 1.15. Italic for the turn of a sentence ("That's not us.").
- **Works:** a calm sans for buttons, nav, captions and long small text.
- **Marks:** hand marks are drawn SVG lines, not fonts. A handwriting font is only for short notes next to a mark ("That's us, collaborating!"), never for headings.
- **Case:** sentence case. The wordmark may be anything.

| Pair | Suits |
| --- | --- |
| Instrument Serif 400 + Manrope 400 to 700 | Writing tools, studios, modern culture |
| Fraunces 300 (optical size 144) + Hanken Grotesk | Books, food writing, warm brands |
| Newsreader 300 (optical size 72) + Instrument Sans | Magazines, journalism, research |
| Cormorant Garamond 300 + Work Sans | Museums, history, fine craft |

## Shape and material

- **Edges:** torn paper or a dry-brush ink stroke where sections change tone, drawn as an SVG with a rough path. Dark to grey to paper.
- **Line drawings:** objects from the subject in a single ink line, 1.5 to 2px, round caps, no fill (or filled with paper so they hide what is behind). Placed at the edges of sections, overlapping a boundary, slightly too big.
- **One breathing detail per drawing:** steam rising off a cup, rays of a lamp, a page fluttering. A slow 4s loop. The rest of the drawing stays still.
- **Collage:** greyscale cut-out photos with one coloured object stuck on (SEBTO). Made with `collage.py`.
- **Cards:** paper-raised with 16 to 24px corners and no shadow, or white cards on night.
- **Radii:** buttons are pills or ellipse outlines.

## Light

Almost none. Dark sections feel like night, with a few faint stars or a single sketched light source. No glass, no glow, no gradients.

## Motion

Calm and hand-made. Things draw themselves and settle.

| What | How |
| --- | --- |
| Reveal | Opacity 0.4s linear plus a 16px rise over 0.5s `cubic-bezier(.19,1,.22,1)` |
| Hand marks | Drawn on with stroke-dashoffset over 700 to 900ms, ease-out, when the word scrolls into view, starting 200ms after the text |
| Line drawings | Drawn on stroke by stroke (each stroke 400 to 600ms, staggered 80ms), once |
| Word swap | One word changes every 2.4s, the old word fading up and out, the new one in its own pen colour. Pauses on hover and under reduced motion |
| Breathing detail | 4s ease-in-out loop, translate or opacity only |
| The product rising | A product screenshot rises 80 to 120px out of a dark section as it scrolls into view |
| Hovers | 0.3s colour and underline changes |

## Buttons and controls

- **Main action:** a small ink pill with paper text (paper pill on night), sentence case, 15 to 16px.
- **Second action:** a text link with an underline that draws in on hover, or an outlined ellipse.
- **Nav dropdowns** may carry a small line drawing that draws itself in when opened.
- **Inputs:** an underline field or a paper-raised field with a hairline.

## Moves

Uses: torn or brushed edges, hand marks (underline, circle, arrow, bracket), drawing that draws itself, breathing detail, word swap, big serif paragraphs, product rising from the dark, collage cut-outs, notes in a hand beside a mark.

Never: glass, glows, gradients, bounce, rolling numbers with sweeps, stickers, percentage loaders, all-caps display type.

Interaction parts (`interaction.md`): the ink setting. A travelling highlight is an ink underline that redraws under the current item; menus grow from their trigger with a fade, no blur; rows fade and fold; success is a drawn tick; numbers change with a short fade, no roll. Chips are pale ink tints. No liquid joins, glass, bloom menus, washes or bent space.

## Allowed here

- **Hand-drawn underlines, circles and arrows on key words,** at most one per paragraph and three per screen, because they are the brand's own editing hand.
- **Paragraphs in the display serif,** because in this family the writing is the image.
- **Whole lines in a handwriting font** only for short personal notes beside a mark.

## Avoid

- Decoration that isn't drawn or written: icons in circles, gradient blobs, 3D.
- Marks on every heading. A mark is a decision about which word matters.
- Ornate script for headlines. That turns it into a wedding invitation.

## Use pages in this family

Reading pages, lessons and writing tools: the paper ground, the serif for titles and pull quotes, the sans for the interface, hand marks only on the teaching points. See `use/read.md`.

## Show pages in this family

A scroll story (`show/stage.md`) in paper and ink: a dark opening with a single serif line and a sketch, the product rising, torn edges into paper sections, big serif paragraphs with marks, a drawn closing scene.

## Examples

- `examples/margin-books/`: an independent bookshop and café (Show, scroll story).
- `examples/margin-journal/`: an essay from the bookshop's journal (Use, read).

## Checklist

- Is the paper warm or cool to match the subject, with one or two pens?
- Does the serif speak at large sizes, including at least one big paragraph?
- Are the hand marks on the words that matter, and no more than three per screen?
- Are the drawings single-line, from the subject's world, with at most one breathing detail each?
- Do sections meet on a torn or inked edge or a clean tone change, never a hard rule?
- Is there no glass, glow, gradient, bounce or uppercase display?
- Does every drawing and mark still show, complete, under reduced motion?
