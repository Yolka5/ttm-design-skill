# Chalk

Calm, warm and clever. A near-black room, a speaking serif, grey sans beneath it, one cream button, flat colour stages that hold the real product, and thick hand-drawn drawings in chalk white. It feels like a smart person explaining their work at a blackboard. It is for things that do work for people: assistants, developer tools, software, research and services.

## References

- **claude.com** (studied December 2026): a neutral warm black with depth from small tone steps and hairlines; serif headlines over grey sans; colour kept inside pastel stages; loose hand drawings; a "day with the product" scene where the scroll moves a clock, types each request and lights the tools it used; a field of small task tiles drifting around one still headline.
- Take the reasons, never the brand: not its fonts, logo, mark, orange, drawings or copy.

## When to choose it

- **Fits:** AI and software products, developer platforms, research labs, consultancies, services that quietly take work off someone's desk.
- **Not for:** writing, books and culture as the subject (Editorial), food, kids and sport (Bold), health and money on a phone (Luminous), machines and vehicles (Cinematic), tools that compute (Plain). A product made *for* a bookshop can be Chalk; the bookshop's own site is Editorial.

Chalk or Editorial: both have a serif and drawings. Editorial is a writer's page, with ink on paper and marks on words. Chalk is a product's page: nothing is ever drawn on the words, the drawings are thick and stand alone, and colour comes as large flat stages with working interface on them.

## Palette

Neutral warm black and cream. No blue in the darks.

| Token | Dark (the home of the family) | Light |
| --- | --- | --- |
| Ground | `#161513` | `#f8f5ee` |
| Raised band | `#23211e` | `#efeadf` |
| Card | `#1d1b19` | `#fffdf8` |
| Ink | `#f6f2ea` | `#191815` |
| Soft ink | `#a9a398` | `#625e55` |
| Line | cream at 11% | ink at 12% |

**Stages** are flat pastels with dark ink on them, the same in both modes: clay `#e8c6b0`, iris `#c7c7e2`, sage `#bcd4c3`, butter `#ebdca6`. Three or four per site, one per idea, never as text colour or gradient.

**Accent:** one, from the subject (the demo uses book-cloth ochre `#dba13c`), only on the send button, one shape in a drawing and focus rings.

**For a new subject:** keep the black and cream. Take the stages from the subject's own materials (a farm: hay, leaf, clay, sky) at the same light value, and the accent from its one strongest object.

## Type

- **Speaks:** a sturdy text serif at weight 400, tight (-0.015em), line height 1.06, 2.5 to 4.75rem. Also card titles and questions.
- **Works:** a friendly sans for body in soft ink, controls and the product interface.
- **Case:** sentence case. No label over a heading.

| Pair | Suits |
| --- | --- |
| Source Serif 4 + Figtree | Assistants and software (default) |
| Newsreader (optical 72) + Instrument Sans | Research, journalism, policy |
| Literata + Hanken Grotesk | Education, services |

## Shape and material

- Controls 10px corners, cards 16px, stages 24px. No shadows except under a card sitting on a stage, and that one is faint.
- **Chalk drawings:** 5 to 6px cream strokes with round caps, a little wobbly, drawn from the subject's objects, with one flat accent shape slipped behind, slightly off register. One drawing per section at most.
- **Stages** carry a few faint hand-drawn loops, so they do not look like empty boxes, and always hold real interface or a real picture.

## Light

None. No glass, glow or gradient. Depth is tone steps.

## Motion

Quiet, and mostly driven by the scroll.

| What | How |
| --- | --- |
| Reveal | Fade and 16px rise, 0.6s `cubic-bezier(.2,.7,.2,1)`, once |
| Drawings | Draw themselves once, 700ms a stroke, staggered 120ms |
| Day scene | Scroll position types the request, sends it, brings in the result, then slides the next stage up over the last. Scroll back and it rewinds |
| Tile field | Tiles float 10px on 12 to 20s loops; the scroll spreads them apart |
| Hovers | 160 to 250ms colour; buttons press to 0.97 |

## Buttons and controls

- **Main action:** solid cream on black (ink on cream in light), 10px corners, one per view.
- **Second:** the quiet raised-grey button.
- **Selection:** a filled pill in the raised tone.
- **Inputs:** a card-tone field with a hairline, send button in the accent.

## Moves

Parts in `assets/families/chalk.css` and `assets/chalk.js`.

| Move | What it does | How |
| --- | --- | --- |
| **Day scene** (set piece) | Shows what the product does over one day, one request at a time | `<section class="k-day" data-day>` holding one `<article class="k-task">` per request. See the example |
| **Tile field** | Shows the range of jobs before any is explained | `<div class="k-field-wrap">` of `.k-tile`, a picture or a drawn tile with a two-word name |
| **Chalk drawing** | Gives a section a face | `<svg class="k-chalk" data-draw>` |
| **Stage** | Holds one piece of product on a flat colour | `.k-stage` with `--stage` set |

Also uses chapter bands and drawing that draws itself. Never: glass, glow, gradient, shaped or torn edges, marks on words, script, stickers, bounce, loaders.

Interaction parts (`interaction.md`): Plain's quiet setting for controls, with one difference: the chosen tab or filter is a filled pill that slides.

## Allowed here

- **A drifting tile field in the opening.** An ambient loop, allowed because it is slow, sits at the edges, never passes behind text, and stops under reduced motion and when off screen.
- **A clock rail in the day scene,** because the order is real.

## Avoid

- Status dots under or beside tool icons. A used tool brightens and lifts.
- A stage with nothing on it, or two stages side by side shouting.
- Typing that runs on a timer. The visitor's scroll types it.
- Thin line icons pretending to be chalk drawings.

## Use pages in this family

Docs and app screens: the warm black or cream ground, serif page titles only, sans for everything operated, flat cards with hairlines, no tile field, no scene. A stage may frame one diagram.

## Show pages in this family

A scroll story (`show/stage.md`): tile field or one chalk drawing to open, the day scene, a calm band of three cards, a short list of questions, one closing action. `<html data-smooth-wheel="10">`.

## Examples

- `examples/shelfhand-chalk/`: a made-up assistant for independent bookshops (Show, scroll story).

## Checklist

- Is the black warm and neutral, with depth from tone steps only?
- Is there exactly one cream button per view?
- Does every stage hold real interface or a real picture?
- Are the drawings thick, from the subject, and never on top of words?
- Does the scroll drive the day scene both ways, and do the words match what the product would really do?
- On a phone and under reduced motion, does every task show complete, in order?
