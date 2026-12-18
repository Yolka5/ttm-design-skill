# Brand world

For brands whose product has a material you can almost touch: food, drink, cosmetics, toys, packaging, farms and makers. Instead of a sequence of big screens, the product's own stuff runs through every section: it pours, drips, tears and drops between the parts of the page.

Worked example: `examples/ember-sauce/` (Bold). Start from `assets/templates/world.html`. The edges, drops, fill type and stickers are in `assets/moves/`.

## Where the taste comes from

- **B-Egg:** a tall condensed wordmark with a script line written over it, sections in the yolk and shell colours, objects that drop into the frame and bounce, the egg itself as the button.
- **SEBTO:** product photos cut out and placed on flat colour, greyscale photos with one coloured mark, captions written by hand.
- **Ellipsus and the paper sites:** edges that are torn, brushed or drawn instead of straight.

Take the idea that the page is made of the product. Leave behind making every section shout: a world still has quiet rooms.

## The shape

1. **Opening.** The brand's name very large, made of or filled with the product (fill type with a photo of it), a script line over it, and the product itself arriving: dropping, pouring, falling. One sentence and one button.
2. **Story.** Why it is made the way it is, in the brand's colour, with one real photo of the making. The edge into this section is the product's own shape: a wave for liquids, a drip for sauces and honey, a tear for paper and packaging, a brush for paint and powder.
3. **The range.** Each product as an object on its own colour, with a name, one line, a sticker or two and the price. Drawn objects are fine when there are no packshots; never empty cards.
4. **Set piece.** One playful thing the visitor does with the product: choose a heat and watch chillies fall into the bowl, crack an egg, mix a colour. It should teach something true about the product.
5. **Where it comes from.** A collage of real photos of the farm, kitchen or workshop, with tags and a few real numbers that count up.
6. **Join or buy.** One field and one button for a newsletter, or a link to the shop page. The shop itself is a Use page.
7. **Footer** in the darkest product colour, with the last edge.

## Rules

- **The edges are the product, not decoration.** Pick one or two edge shapes that come from the material and keep them for the whole page. A sauce page drips and waves; it does not also tear and brush and pour.
- **Each section has a tone from the brand's palette:** ground, paper, hero colour, ink. Never two neighbours in the same tone. The edge between them takes the colour of the section it belongs to.
- **Real photos of the real thing,** cut out where they need to float (`scripts/cutout.py`), whole where they show a place.
- **Script on display type** only where the family says so, once or twice per page, in a colour that contrasts with the display under it.
- **Physical motion:** drops, bounces and pops are tied to arriving in view or to a press, and they settle. Nothing loops except a small detail, like steam.
- **Quiet rooms.** Between the loud sections, at least one section of plain text on the ground colour.
- **Controls in a brand world** (the nav, an order block, a flavour picker) behave by `interaction.md` at the family's setting, and take the world's material where it fits: a flavour picker's travelling highlight can be a drip, not a pill.

## Families

Mostly **Bold**. **Editorial** makes a quieter world for books, tea, stationery and crafts, with torn paper and drawn objects. **Luminous** can do a soft world for skincare with glows instead of edges. Cinematic and Plain do not use this shape.

## Checklist

- Could someone tell what the product is made of with the words hidden?
- Is there exactly one set piece, and does it teach something true?
- Do the edges come from the product's material, and are there no more than two kinds?
- Is there at least one quiet section?
- Do the playful parts still work on a phone, with taps instead of hovers?
