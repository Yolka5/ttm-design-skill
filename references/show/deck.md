# Deck

For talks: a presentation clicked through in front of a room, a class or a video call. The whole deck is **one world, and each slide is a camera stop in it.** Going to the next slide moves the camera there: it pans, rises, zooms into a detail or pulls back to the context, and things that belong to more than one slide carry over instead of disappearing. That one idea is what makes a deck feel like a film instead of a stack of slides.

Worked examples: `examples/revolution-deck/` (Bold, the house look below copied from the video it came from, with moving map pieces, rendered stars and a print that turns into a flag), `examples/napoleon-deck/` (Bold, a map deck in two palettes) and `examples/apollo-deck/` (Cinematic). Start from the closest one. The engine is `assets/deck/deck.css` and `deck.js`; every attribute and event it has is listed at the top of `deck.js`.

## Where the taste comes from

- **Three school decks recorded off a TV** (a Russian Revolution template, a First World War Canva template, a Van Gogh PowerPoint built with Morph). A book spins in and its cover opens into the title slide; the camera pans across clouds to a map, zooms into a star on Russia that becomes a cut-out of Lenin, then pulls back until the slide is a polaroid lying on a desk. Planes fly past a title, a torn paper edge sweeps in, the camera moves around a tabletop of flags drawn as postage stamps. The camera rises up a dark gallery wall to the title, and one gilt frame grows and changes its painting from slide to slide.
- **PowerPoint Morph, Keynote Magic Move, Prezi:** the same object on two slides moves between them; slides live on one canvas.

Take the camera, the carry-over, slides that live inside objects, and one material per subject that is both the decoration and the transition. Leave behind a letter-spaced word above the title, body text too small to read from the back, motion blur, pans too fast to read, template filler, and every transition being the same.

## Palette first

Before building a deck, show two to four palettes as real previews (a slide of the actual map, title and a photo in each) and let the user pick. A deck lives or dies on its two or three colours, and they are cheap to change before anything else is built. `examples/napoleon-deck/palettes.html` is the pattern: one page, the same frame in each palette side by side.

## The shape

1. **Opening.** One object from the subject arrives with weight (it spins in, drops, flies past) and the title follows once it has landed. Black or the world's ground before it.
2. **A path through the world.** Lay the slides out along the story's own geography: a timeline left to right, a climb upward, a journey from place to place, a desk of documents, a wall of pictures. Sketch the overview first: it should look like a place.
3. **Six to fifteen slides,** one idea each.
4. **Zooms for depth.** Into a detail when the talk looks closer (a city on the map, a person in the crowd, a landing site on the Moon), out to the context when a chapter ends (the slide turns out to be a photo on a desk, a page in a book, a picture on a wall).
5. **Close.** Carry the opening object back, say thank you, ask for questions, and credit the pictures.

## The house look: a flat map, the camera and cut-outs

This is how decks should look unless the subject clearly asks for something else. It comes from the Revolution deck, and it is the look for every deck that moves through places. `examples/revolution-deck/` is the closest copy; Napoleon shows it in two other palettes.

- **A flat silhouette map is the world.** Land in one strong solid colour (a deep blue, a red), the sea pale and nearly white, no borders, rivers, relief or labels. Use real coastlines (Natural Earth, public domain) projected once to world px, at a scale like 1 px per km. The map is the ground, so it never moves on its own.
- **Vivid, not muted.** A strong saturated land (`#e3141d`), a cool pale sea, one enemy or key country in near-black. A soft dark vignette at the frame's edges on map slides makes the colour feel lit, like the video; drop it on the desk.
- **Soft smoke at the frame edges,** never behind the words. Paint it as irregular canvas smoke, never as clean ovals: ovals read as holes in the map. Let it drift slowly, and put one or two banks on a foreground layer (`data-depth` above 1, so they move faster than the slides) that the camera flies through between stops: that is most of the video's sense of depth.
- **Words sit on one flat colour.** Measure it: sample a small PNG of the map under each slide's text box and move the camera frame until the box falls on plain sea or plain land. Drop small lakes and anything that did not exist in the period (Soviet reservoirs in 1917); a few blobs under a paragraph ruin it.
- **Markers are simple:** a red dot with a white ring, or a star. The camera zooms into a marker, the marker grows until it is the whole frame, and the next slide lives inside it (`data-in` on a disc).
- **Cut-outs burst out of that marker:** a person or a painting, cut out, in black and white over the strong colour, overlapping the edge, with a big translucent curved arrow sweeping behind. Every photo in the deck is black and white, so the land and the red are the only colour.
- **Quality is the look.** The source photo has to be at least twice the size it is shown, or a cut-out looks grainy on a projector: look for the large original (a 5000 px scan, not the 600 px thumbnail). Stars and badges are glossy objects, not flat drawings: render them with `scripts/star3d.py` (faceted, lit, with sliding highlights and an optional gold rim). Where the deck shows a thing, use a photo of the real thing (the actual medal, the actual front page of the newspaper) instead of drawing a stand-in.
- **The map moves.** Static arrows feel dead. Each piece is a real event, and each plays once on arrival: a front line that draws itself in and then creeps as a slowly marching dashed line, a burst that pops where a battle was, markers that spin in as they scale, a white arrow that sweeps out from the city as the uprising spreads. White is the one colour that reads first on a red map, so keep it for the arrow that matters.
- **Routes are big arrows drawn in step with the camera.** A thick band that tapers to a solid head for a march, a dashed line with a head for a sea crossing, a black band for a retreat or a defeat. Each leg draws while the camera travels to its slide, from the `deck:move` event's `t`, so the line and the camera arrive together. Older legs turn into pale ghosts, and legs that would show far too thick or too thin at the current zoom fade out (the `deck:camera` event gives the zoom).
- **Titles in bold condensed capitals in the strong red,** body in a plain sans at full contrast, one big counted number where the story has one (400,000+ soldiers, 7,200 km).
- **Words belong to their stop.** Fade a slide's words out as soon as the camera leaves it, or neighbouring stops on the same map show through each other.
- **Paintings go on as polaroids:** a white border, a slight turn and a soft shadow, laid on the map near the place.
- **It ends on the desk.** The camera pulls back from a map stop until it is a print lying on a dark concrete desk, lit by a soft spotlight, among real objects of the period. Once it has landed, the print can turn into the next thing (the uprising becomes the red flag: the star outline draws, the hammer and sickle fly in), and the last slides stay on the desk with the questions and the credits.
- **A big vector map needs help.** Inline the SVG rather than using `<img>`, give it its own sea so no picture shows at the coasts, put a small PNG of the same map underneath for long zoom-outs, and add a small sharp patch of the same paths (`<use>`) over the areas the camera gets closest to, because browsers cap the resolution of one very large layer.

## Camera moves and what they mean

| Move | Means | Build |
| --- | --- | --- |
| **Pan** | The next step at the same level: the next year, the next person, the next room | `data-rel="#prev" data-at="1.15 0"`. A gap of 0.1 to 0.35 slide widths shows the material between slides as the camera passes it. |
| **Rise or fall** | Going up or down in the story: a launch, a climb, digging into the past | `data-at="0 -1.3"` (up) or `"0 1.3"` (down), with a world layer whose colour changes along the way (sky to space, soil to rock). |
| **Zoom in** | A closer look at one part of what is on screen | `data-in="#spot"` on the new slide: it is placed inside that element, and the camera dives into it. Add `data-appear` so it shows only as the camera gets close. |
| **Zoom out** | Stepping back: the end of a chapter, the bigger picture | An element of the new slide gets `data-holds="#previous-slide"`. The new slide is placed around the old one, which becomes a photo, a page or a screen inside it. |
| **Carry-over** | The same thing goes on: a mark shrinking into the corner, a frame that changes its painting, a map that loses its colour, the Earth getting smaller | Give the thing the same `data-key` on both slides. It flies from one place to the other while the camera moves, and cross-fades if its picture or words changed. |
| **Long jump** | Back to an earlier chapter, or across the world | Any placement far away; the camera lifts on the way by itself (`data-arc` to tune it). |

Choose each move for what it means, use at most three kinds in one deck, and do not give every pair of slides the same move. A deck of nothing but pans is a carousel.

## Building

- **Slides are 1600 by 900 stages in px.** Place pictures and objects absolutely. Put each slide's words in **one flowing block** (`.copy`, a column with a gap) so a heading that wraps pushes the rest down instead of running into it.
- **The world between slides** is `.d-layer` elements placed in world px: stars, a sky, a map, a wall, a desk. `data-depth=".35"` makes a far layer drift slower than the slides as the camera pans. Slides themselves usually have no ground of their own, so the world shows through; a slide that needs one (a dark room inside a photo) sets it on the section.
- **Things the engine measures** (`data-key`, `data-holds`, and any element named by `data-in`) are placed absolutely with a fixed width and height, sit directly in the slide or in an untransformed box, and turn or scale only with `--r` and `--s`. Style carried things by their own class, never by the slide's id: their copies fly outside the slide.
- **Slides inside things** get `data-appear`, so they are not visible as a tiny rectangle on the map. Neighbours that belong together get the same `data-group`. A `data-holds` box should be 16:9 so the held slide fills it.
- **Builds:** `data-step="1"`, `"2"`... on list items the speaker talks through, one per click.
- **Entrances** (`data-enter`): `rise` for words, `settle` for a photo put down on a desk, `drop` for a heavy object, `fly` for something that travels in (a plane, a lander), `spin` for the opening object, `write` for a hand-written line, `pop` for a small mark. They play once, after the camera settles.
- **Numbers** count up on arrival with `data-count`.
- **Pictures:** cut-outs with `scripts/cutout.py`; a photo on black (space, a stage) can sit on a dark world with `mix-blend-mode: screen`, after darkening its corners to pure black.
- **Shoot it** with `node scripts/shoot.mjs deck.html --widths 1600 --steps 12 --step-js "Deck.next()" --step-wait 3000`, and look at a move with `--frames 10 --every 180 --click .d-deck`.

## Gotchas

- **A held slide is drawn above the slide that holds it.** Anything the holder puts over the print is hidden under it. To change what the print shows (the flag appearing on it), put that layer inside the held slide and switch it on from the deck's current slide (set `data-on` on the deck from `deck:move`, and a class on the held slide), and give the held slide `overflow: hidden` so its cut-outs stay inside the print.
- **An entrance that animates `filter` can keep a slide's things visible after the camera leaves.** An animation with fill that ends on `filter: none` overrides the rule that hides the words of slides the camera is not on. Wrap the animated element in a plain div, so the hide rule and the animation sit on different elements.
- **Browsers cache the map.** After rebuilding `map.svg` or its PNG, reload with a cache-busting query or `fetch(url, {cache: 'reload'})`.

## Rules

- **Readable from the back of the room.** Body text at least 36 stage px, nothing under 28 except the credits, headings 96 or more. At most about 40 words on a slide: the speaker says the rest.
- **Words arrive after the camera settles,** never during a move. Pictures and the world are already there, because the world is continuous.
- **Moves take 1 to 2.6 seconds,** eased in and out, and only when the presenter clicks. No auto-advance, no loops, nothing moving while someone talks.
- **Projectors wash colour out.** Aim for 7:1 contrast on body text, and never set coloured text on a saturated ground (the red on red in the Revolution deck).
- **The clicker works:** page down and up, arrows, space, a click or a swipe. F for full screen, O for the whole world, Home and End. The address keeps the slide, so a refresh does not lose the place.
- **Reduced motion** turns camera moves into cuts and entrances into short fades; `deck.js` does this.
- **No scroll.** The camera is the deck's scene, so the scroll rules in `show/motion.md` (pinned scenes, smooth wheel) do not apply here.
- **Credit the pictures** on the last slide.
- **When the user needs a PowerPoint file,** this shape is the wrong tool: make a .pptx, where Morph gives the carry-over, and keep the same world, material and moves.
- **Charts and numbers on slides** build in reading order (`interaction.md` pattern 11) and change in place between slides (pattern 6), so a keyed number carries over and only its digits roll.

## Families

| Family | How the deck looks |
| --- | --- |
| Cinematic | A dark world (space, a night city, a studio), photographs carrying all the colour, heavy slow moves of 1.6 to 2.6s, big light numbers. Machines, space, film, engineering, history with strong photos. |
| Editorial | Paper and a tabletop: documents, stamps, photos and torn edges between areas of the world, a speaking serif, hand marks on the key word. Carry-over of documents and photos. History, literature, art, most school projects. |
| Bold | The house look above: a flat map or one colour field per chapter, cut-outs over strong colour, condensed red capitals, moves of 1.2 to 2s. History told through places, campaigns, journeys, and pitches for food, games, sport and events. |
| Luminous | Soft glow fields as the world, glass cards, springy pops. Product and app talks, health. |
| Plain | A white or grey stage, mostly pans, and carry-over for diagrams and charts that change between slides. Technical talks, data reviews, lessons given to a class. |

A lesson that people read alone is a Read page (`use/read.md`). The same lesson given to a room is a deck, in the subject's family.

## Checklist

- Does the overview (press O) look like a designed place whose shape follows the story?
- Does every move mean something, with at most three kinds?
- Does something carry over at least once, so the eye has a thread to follow?
- Can the back row read every word, and is every slide under about 40 words?
- Do words arrive only after the camera has settled?
- Do keys, clicks, going back through zooms and a refresh on any slide all work?
- Are the pictures real, cut out where they float, and credited?
- On a map deck: is the map flat with real coastlines, does each route draw while the camera travels, does something move on the map at each stop, and does the map stay sharp at the closest stop?
- Were palettes shown as previews before building, and is every photo, star and object sharp at full screen?
