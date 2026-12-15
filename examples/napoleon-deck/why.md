# Napoleon: why it looks like this

A school-style talk about Napoleon's life, clicked through in front of a room. **Show page, deck shape, Bold family, in the house map look** taken from the Russian Revolution deck in Yoni's videos. It comes in two palettes that Yoni chose from four previews: **Ink and bone** (the default) and **Imperial night** (`?palette=night`, or press P).

## The direction, in five lines

1. **Material:** a flat map of Europe and the Atlantic with France in its own colour, red routes and star markers, black and white paintings, cloud sprites at the edges, and a desk at the end.
2. **Family:** Bold. Two flat fields (land and sea), one key country, one accent.
3. **Moves:** the camera flies from place to place along his route, dives into the Alps where a painting bursts out of the Legion of Honour star, and pulls back at the end until the last slide is a polaroid on a desk.
4. **Set piece:** David's horse bursting out of a giant Legion of Honour star, with the true story beside it (he crossed on a mule).
5. **Voice:** short, plain facts with one turn in each.

## Choices and reasons

| Choice | Why |
| --- | --- |
| Ink: bone sea `#ece5d6`, near-black land `#1e1c1a`, France and accent red `#c62a2a` | The Revolution deck's logic: two flat fields and one key country, so the map says "this is France" without a label. |
| Night: navy sea `#0d1322`, gold land `#c39a4b`, France in cream | The same map as an imperial gold and navy. Both palettes are only CSS variables, so the P key swaps every colour, the arrows and the emblem at once. |
| Text sits straight on the sea or the land, never on a blurred patch | Yoni found the earlier smoke banks messy. Each slide's camera frame was measured so that the words fall on one flat colour: sea text uses the sea's ink, land text uses the land's ink. |
| France coloured by a clip path over the land | One land shape and one hand-drawn France outline make the key country without a full borders dataset. |
| Clouds only at the frame edges | Depth and the video's photographic feel, without anything behind the words. |
| The Legion of Honour star as the symbol | Napoleon founded the order in 1802, so it is his own mark rather than a borrowed one. It frames the title and becomes the Alps burst. |
| Routes drawn while the camera travels, bands for marches, dashes for sea crossings, white for the retreat | You follow him, and three kinds of journey read apart from the back of the room. Past legs fade so the map never fills with red. |
| Real coastlines from Natural Earth, equal-area at 1 px per km | The camera goes from Elba (224 km²) to the whole Atlantic, so the map has to be true at every zoom. |
| Every painting in black and white | The palette stays the only colour, and paintings made 80 years apart sit together. |
| Counted numbers: 400,000+ soldiers, 224 km², 7,200 km | One number per chapter that the speaker can point to. |
| Oswald capitals for the title, condensed Archivo for headings and body | Poster type like the video, still readable on a projector. |
| The end: the St Helena slide as a polaroid on a concrete desk | The Revolution deck's ending. |

## What it does not do

- No letter-spaced word over a title, no red text on red, no blur behind words.
- No auto-advance and nothing moving while the speaker talks.
- No invented facts: every date and number on the slides was checked.

## Carrying it to another subject

- **Magellan:** the same map world turned to the whole globe, Spain as the key country, a dashed sea route around it.
- **The Silk Road:** sand land on a deep blue sea, China as the key country, a caravan bursting from Samarkand.
- **A school trip:** the class's own route on a map of the country, photos as polaroids at each stop.
