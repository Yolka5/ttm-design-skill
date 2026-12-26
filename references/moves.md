# Moves

A move is one designed thing a page does: an edge, a way of setting type, a drawing, a light, a motion. The library below is grouped by what each move does, not by the site it came from. Each entry gives its job, the families that use it, where it came from, and how to build it.

How controls behave (menus, tabs, sliders, lists, buttons, toasts, charts) is in `interaction.md`, not here. A move is about the subject; an interaction part is about the control.

Rules for using moves are in `method.md`: at most three signature moves per page, each about the subject, repeated rather than multiplied, plus one set piece. A working example of every kit move is in `assets/moves/demo.html`. Open it before using a move you haven't used.

**Kit:** `assets/moves/moves.css` and `moves.js`. Load them after `tokens.css` and the family file. Every move is switched on by a class or a data attribute, plays once when it scrolls into view, and shows its final state under reduced motion. `Moves.play(el)` runs the moves inside an element by hand.

Families: **C** Cinematic, **E** Editorial, **B** Bold, **L** Luminous, **P** Plain, **K** Chalk.

## Edges and transitions

| Move | Job | Families | Build |
| --- | --- | --- | --- |
| **Shaped edge** | Sections flow into each other in the subject's own shape | B, E (torn, brush only) | `<section data-edge="wave">`. Kinds: `wave`, `drip`, `pour`, `torn`, `brush`, `wake`, `horizon`, `tread` (chunky slanted blocks like a tyre tread, for trucks, tractors, tools and building sites). The edge is drawn at the top of the section in its own colour, rising into the section above; `drip` hangs from the section above instead. `data-edge-seed` changes the shape, and `--edge-h` changes the height. |
| **Chapter bands** | A change of tone marks a change of subject | C, E, P | Plain sections in different ground colours, no divider. |
| **Sheet stack** | Full screens slide over each other like heavy plates | C | `motion.css` `.sheets`. See `show/motion.md`. |
| **Sideways swap** | Tabs or steps in an app slide in the direction of travel | L | Translate the outgoing page out by 30% and fade it; bring the new one in from the other side, 320ms. |

**Source:** B-Egg's yolk wave, Ellipsus' torn and inked edges, TTM's sheets, Anduril's bands.
**Translation:** pour for oil and coffee, wake for boats, torn crust for bakeries, horizon for space and travel, tread for anything with wheels.

A parent with `overflow: hidden` cuts the edge off, because it rises above its section. Use `overflow: clip visible` (or no overflow) on sections that carry an edge.

## Type

| Move | Job | Families | Build |
| --- | --- | --- | --- |
| **Script over display** | The warm half of the message, thrown over the loud half | B | A display headline, then `<p class="script" data-write>` rotated -4 to -10 degrees with a negative top margin of about half its size, so it overlaps. It writes on from left to right. |
| **Type filled with a picture** | Big words that show the product inside them | B | `.m-filltype` with the picture set inline: `style="background-image:url(img/food.jpg)"`. (A relative `url()` inside a CSS variable resolves against the kit's folder, not the page, so never pass it as `--img`.) Only on heavy display type at 6rem or more, and only for 2 to 6 words. Keep a text colour in the fallback. |
| **Word swap** | One word changes to show range ("passionate, creative, aspiring") | E, L | `<span data-cycle="one\|two\|three" data-cycle-colors="#E0533F\|#8E5BD9\|#4F9A68">one</span>`. Every 2.4s, it pauses on hover. Three to five words. |
| **Hand mark** | The brand's hand points at the words that matter | E | `<span class="m-mark" data-mark="underline" data-pen="#E0533F">words</span>`. Marks: `underline`, `wavy`, `circle`, `scribble`, `arrow`. Each draws itself on. Keep the marked phrase short (it doesn't wrap). |
| **Big serif paragraph** | The writing itself is the image | E | A paragraph in the display serif at 2 to 3.75rem, line height 1.15, with one phrase in italic. |
| **Rolling number** | A number arrives and its size is felt | B, L, C, P (rarely) | `<b data-count="1339" data-duration="1400">0</b>`. Options: `data-decimals`, `data-prefix`, `data-suffix`, `data-count-from`. Digits blur while they move fast. |
| **Light sweep** | A bright pass over a number or product after it lands | B | Add `.m-sweep` and `style="--sweep-color:#ff7a3c;color:#ff7a3c"` to a counting number. |
| **Huge thin number** | A measurement read from across the room | C, L | Weight 200 to 300, 4 to 6rem, tabular, unit small and grey beside it. |
| **Letters reveal** | One headline arriving letter by letter | C | `motion.css` `.letters`. Show pages only. |

## Drawings and marks

| Move | Job | Families | Build |
| --- | --- | --- | --- |
| **Drawing that draws itself** | A line drawing builds stroke by stroke, once | E, L (empty states), P (empty states) | Inline SVG with `data-draw="0"` (the number is a delay in ms). `data-draw-dur` and `data-draw-gap` set the speed. Strokes only, `fill: none` or the ground colour. Turn any SVG hand-drawn first with `sketch.js` if it looks too clean. |
| **Breathing detail** | One small part of a drawing stays alive: steam, rays, a flutter | E | Give that one path `.m-breathe` (rises and fades) or `.m-flicker`, with `--2` and `--3` variants to offset them. 4s loop. |
| **Line drawing of the machine** | A thin, exact side view of a vehicle or unit in a dashboard | C | Inline SVG at 1 to 1.5px stroke, ink at 70%. Draw it from the real outline, never a generic icon. |
| **Mascot** | A character who reacts | B (ink drawing), L (soft 3D) | B: an ink illustration, black and white, bursting over a section edge. L: an SVG blob with radial gradients for shading, two dot eyes, a speech bubble. One per site, never on every screen. |
| **Notes in a hand** | A short personal remark beside a mark ("That's us, collaborating!") | E | A handwriting font at body size, with an `arrow` mark pointing at the thing. |

## Light and glow

| Move | Job | Families | Build |
| --- | --- | --- | --- |
| **Glow field** | Soft colour fills a card or a ground, drifting slowly | L, B (stories) | `<div data-glow="ember" data-base="#E8412C">`. Sets: `ember`, `ocean`, `violet`, `coral`, `mint`, `dawn`, `teal`, `gold`, `night`, or your own `data-glow="#hex,#hex,#hex"`. |
| **Texture inside cards** | The subject's material floats inside the card | L | The glow field with `data-shape`: `cells` (blood, biology), `discs` (sun, light, bubbles), `mist` (sleep, weather, calm), `blobs` (generic). `data-blobs` sets how many. |
| **Colour that follows a number** | The ground warms as the number grows | B, L | `.m-follow` on the screen with `--from-base`, `--to-base`, `--from-glow`, `--to-glow`, and `data-follow="#id"` on the counting number. |
| **Glass with contour glow** | A floating layer you can see the colour through | L, C | `.m-glass` over a glow, a photo or a map. `--glass-bg`, `--glass-rim`, `--glass-glow` tune it. Never over a plain ground. |
| **Touch light** | A soft light follows the finger or pointer | L, C (pills) | `.m-touchlight` on a card or bar. `--tl-color` and `--tl-size` tune it. |
| **Underglow** | The glow under a card takes its colours from the picture on it, and slides to the new colours when the picture changes (ColorOS's music player) | L, C | `<div class="m-underglow" data-underglow="#cover">` around the card. The kit reads the picture's two strongest colours into `--ug-1`, `--ug-2` and `--ug-solid`; use `--ug-solid` for the progress bar or the play button so they match. `data-underglow-on="#sel"` also tints other elements; `--ug-inset`, `--ug-blur`, `--ug-strength` tune it. The picture must come from the same site (or allow CORS), or the glow stays grey. |
| **Comet trail** | A progress bar with a bright head and a fading tail | L | `<div class="m-comet" style="--value:.62;--comet:#F5862E">`. |
| **Assistant orb** | Shows that the assistant is working or listening | L | `<span class="m-orb">`; add `.is-active` only while something is happening. Still at rest. |
| **Sparkles** | A small burst when something wins or lands | B | `data-sparkle="5"` on a dropping or counting element, or `Moves.sparkle(el)`. Only on the set piece or a real win. |

## Objects

| Move | Job | Families | Build |
| --- | --- | --- | --- |
| **Drop and land** | Objects with weight fall in, bounce and settle | B | `data-drop` with `--roll-x`, `--roll-deg` (to roll in from the side), `--drop-from`, `--bounce`, `--m-delay`. Use cut-out photos or renders. |
| **Tilt as it passes** | A product turns slightly as it scrolls past | B, C | `data-tilt-scroll="8"` (degrees at the edge of the screen). |
| **Pop in** | An icon or object springs into place | B, L | `data-pop`. |
| **Stickers and tags** | Short words scattered like stickers | B | `<span class="m-tag" data-tilt="auto">Calcium</span>`; `.m-tag--pill` for a pill shape. Four to ten per cluster. |
| **Phone with cards breaking out** | An app shown with real parts of it floating beyond the phone | L, P | See `show/showcase.md`. |

## Data

| Move | Job | Families | Build |
| --- | --- | --- | --- |
| **Dot bars** | A series where each dot is a unit | L | `<div data-dots="bars" data-values="3,5,2,7" data-rows="8" data-color="#5B3FD0">`. |
| **Dot spiral** | Months, days or steps left, as a spiral to its end | L | `data-dots="spiral" data-total="120" data-values="14" data-ramp="#2FA86A,#E9A90C,#F5862E"`. |
| **Dotted arc** | A slider or gauge made of dots | L | `data-dots="arc" data-total="36" data-values="14"`. |
| **Frosted score ring** | One score inside a glass ring over a glow | L | A circle with `.m-glass`, the number large and light inside, over a `data-glow` card. |

Always give a dot chart `data-label` describing its value in words.

## Openings

| Move | Job | Families | Build |
| --- | --- | --- | --- |
| **Loader with a counter** | Builds the first moment before a big reveal | B, C | `.m-loader` holding `.m-loader__num` and `.m-loader__bar`, plus `data-loader-reveal` on the hero picture. It runs 1.5s on a stuttering ease, or 1.0s from 85 on a return visit, then blurs the hero to sharp. Only when the opening is worth waiting for. |
| **Product rising from the dark** | The product appears out of the opening as you scroll | E, C | A screenshot in a dark section with `data-reveal` and `--m-rise: 100px`. |
| **Stories** | One idea per screen, tapped through | B, L | `.m-stories` holding `.m-story` screens. Progress bars, tap zones and arrow keys are added for you. `data-auto="6000"` advances on its own and pauses while held. Moves inside each screen replay when it is shown. See `show/stories.md`. |

## App feel

These are the app-scale moves. The full rules for morphs, travelling pills, sheets and presses are in `interaction.md` patterns 2, 3 and 13; the rows below are the kit's ready-made versions.

| Move | Job | Families | Build |
| --- | --- | --- | --- |
| **Floating tab bar** | Three to five sections, the chosen one in a sliding pill | L, P | `<nav class="m-tabbar m-glass"><button aria-selected="true">…</button>…</nav>`. Listens to arrow keys and fires `tabchange`. `--tab-pill`, `--tab-on` and `--tab-ink` set the colours. |
| **Press that squishes** | A press feels physical | L, B | `.m-press`. |
| **Rising sheet** | A sheet comes up from its trigger, with the page behind falling back | L | Put `.m-scene` on the page wrapper and `<div class="m-sheet" id="x" hidden>` beside it. Open it with `data-sheet-open="x"` on the trigger and close it with `data-sheet-close`. Escape and a click outside also close it. |
| **Morph** | One thing becomes the next (typed text becomes the message bubble) | L | `Moves.morph(inputEl, bubbleEl)`, called after inserting the bubble. |
| **Typed placeholder** | An empty input suggests what to write, typing it out | L | `data-type-placeholder="A booking page for my bike shop\|A menu for a ramen bar"`. It fires a `typing` event with progress, which can drive a drawing beside it. It stops on focus. |
| **Fade under the top bar** | Content fades out under a floating header instead of cutting off | L | `.m-fadetop` on the scroll area, `--fade` for the distance. |
| **Gesture speed** | A fast flick moves further and springs more; a slow drag moves gently | L | On release, set the duration from the speed: `clamp(260, 480 - velocity * 120, 480)` ms, with the overshoot spring. |

## Moves that are not in the kit yet

Build these by hand, following the description, when a page needs them:

- **Objects rolling across the page as you scroll** (B-Egg's eggs). Translate cut-out pictures with the scroll position and rotate them in proportion to the distance travelled (`rotation = distance / radius` in radians), so they roll rather than slide.
- **Brand world pour or drip that follows the scroll.** An SVG path whose `stroke-dashoffset` follows scroll progress through a pinned section.
- **Map ground with glass cards.** A desaturated, darkened satellite or relief image as the background, with `.m-glass` cards on top using a night `--glass-bg`.

## Chalk moves

In `assets/families/chalk.css` and `assets/chalk.js`. Build notes in `families/chalk.md`, worked in `examples/shelfhand-chalk/`.

| Move | What it does | Families | How |
| --- | --- | --- | --- |
| **Day scene** | One request at a time over one day; the scroll types it, answers it and brings the next stage | K | `<section class="k-day" data-day>` with `.k-task` articles |
| **Tile field** | Small task tiles drift around one still headline and spread as you leave | K | `.k-hero` with `.k-field-wrap` of `.k-tile` |
| **Chalk drawing** | A thick drawing of the subject that draws itself, with one flat accent shape | K | `<svg class="k-chalk" data-draw>` |
