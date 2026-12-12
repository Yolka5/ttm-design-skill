# Ember sauce: why it looks like this

A brand site for a small farm that makes fermented hot sauce. **Show page, brand world shape, Bold family.** It learns from B-Egg (one loud colour, script thrown over display type, objects with weight, shaped edges) without copying it: different product, different colour, different type, and its own set piece.

## The direction, in five lines

1. **Material:** chillies (fresh, dried, on the plant), a clay crock, salt, glass bottles, hands, heat as a number from 1 to 5.
2. **Family:** Bold. Food, a small maker, a playful voice, a product people buy on impulse.
3. **Moves:** the name filled with a photo of chillies, script over display, sauce dripping from one section into the next.
4. **Set piece:** "How hot do you like it?" Pick 1 to 5; that many chillies fall into the bowl and the whole section heats up from near-black to glowing red.
5. **Voice:** short, cheeky and honest ("Medium, really", "We mean it", "be honest").

## Choices and reasons

| Choice | Why |
| --- | --- |
| Hero colour `#E3261B`, ground `#FFF4EA`, ink `#2A0806` | Bold's rule: the hero is the product at its most saturated (a ripe chilli), the ground is that colour's warm off-white, the ink is the colour pushed nearly to black. All three feel related, so a whole red section never looks foreign. |
| Anton + Caveat Brush + Space Grotesk + Space Mono | Anton is tall and heavy enough to hold a photo inside its letters. The brush script is the warm half. Mono for the facts, because facts on a jar are printed small and neat. |
| "EMBER" filled with a pile of chillies | The name *is* the product. One use only, on the biggest type on the page. Set the picture inline (`style="background-image:url(...)"`); a relative URL inside a CSS variable resolves against the kit's folder. |
| Script in the colour that contrasts with the display under it | Red script on ink display, ink script on cream display. Same colour as the display makes the overlap unreadable. The family file now does this by default. |
| Wave into the red story, drip out of it into the shop, brush into the dark set piece, torn into the farm | Every edge is something sauce or chillies do. The drip is the signature: the red section literally drips into the next one. Each edge is drawn by `moves.js` from a seed, so it is the same on every visit. |
| A real cut-out chilli, with a drawn stem | The cut-out came from a photo with `scripts/cutout.py`; its stem would not come clean, so the stem is a small SVG drawn over it. A real object with weight drops better than a drawing. |
| Bottles drawn in SVG, not photographed | Each sauce needs its own colour and label, and no real bottle photo would match three made-up products. Drawn bottles keep the shop honest and consistent. |
| Each sauce card in its own colour (cream, red, near-black) | Heat goes up left to right, and the cards say so before anyone reads: mild is pale, hot is dark with a yellow label. |
| Heat as small chilli dots plus a plain word ("Medium, really") | The dots compare at a glance; the words give the voice. |
| Stickers for flavour notes | Short, countable words on a food product: exactly what Bold's stickers are for. Tilted by a seeded random, so they look stuck on by hand but never change. |
| The set piece warms the section and drops chillies | Two physical things at once: the number of objects matches the choice, and the colour follows the number (`m-follow`, `--p` from 0 to 1). The verdict below speaks in the brand's voice. |
| A fact grid in mono with numbers that count up | Bold's third voice: calm and gridded. It is the only place the page stops shouting, which is why it is believable. |
| The collage of three tilted photos and two tags | Real pictures of the harvest, market and plant; stuck down at small angles, like a farm-shop wall. |

## What it does not do

- No loader. The hero is type and objects, not a heavy video, so there is nothing worth waiting for.
- No smooth-scroll hijack, no sheet stack (Cinematic moves).
- Only one script line per screen.
- Prices and an "Add to bag" button, but no fake checkout.

## Carrying it to another subject

- **A lemonade stand:** yellow hero, a pour edge, lemons cut out and dropping, the name filled with a photo of lemon slices, a sourness picker.
- **A bakery:** a crust-brown hero, torn edges, bread filled type, a "how dark do you like your crust" picker that toasts the section.
- **A running club:** neon lime hero, brush edges, shoes that drop and bounce, a distance picker.

## Pictures

Six openly licensed photos from Wikimedia Commons, found with `find_images.py`, chosen from contact sheets (one search for "red chillies market" returned a red motorbike). `chilli.png` is cut out with `cutout.py --color red --hull`. Credits in `img/credits.md`.
