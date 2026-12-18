# Luminous

Soft, bright and modern. The interface is calm and white (or deep night), and colour glows inside it: blurred gradients and organic textures live inside the cards, glass floats over them, and everything answers touch with a little spring and a little light. It feels like a good phone: friendly, expensive and alive without being loud.

## References

- **Pulse** (a finance app concept): blurred gradient cards in violet, blue and coral; charts drawn in dots (dot bars, a spiral of dots for months of runway, a dotted arc slider); a black "Ask Pulse" pill with a small glowing orb.
- **Meddrop** (a home blood test): blurred blood cells float behind the app and inside the cards; ember-to-amber and deep-blue-to-sky card fills; a score in a frosted ring; a huge serif wordmark behind the phone on the showcase.
- **Dot** (an assistant): white, airy, a soft 3D cloud mascot, a blue-to-white glow on onboarding, a floating three-icon tab bar, tiles with one small bright icon each.
- **ColorOS 17** (OPPO's phone system, 2026): frosted glass with a contour glow around its edge, light that follows the finger, a comet trail on progress bars, a glow under the music player coloured from the album art, springs whose speed follows the gesture, presses that squish.
- **Duet** (a dark assistant app): near-black with warm grey cards, a floating tab bar whose selected pill slides, text fading under the top bar, an empty state that draws itself while the placeholder types.

## When to choose it

- **Fits:** health and wellbeing, money, assistants and AI tools, home and energy, consumer apps, anything that lives on a phone and should feel personal and modern.
- **Not for:** heavy industry or vehicles (Cinematic), books and culture (Editorial), snacks, kids and sport hype (Bold), dense admin tools (Plain).

## Palette

The ground is neutral. Colour lives **inside** cards, glows and the one accent. Each card or category can own a colour, but the frame around them stays white or night.

| Token | Light | Dark |
| --- | --- | --- |
| Ground | `#F3F4F6` | `#0B0C0F` |
| Card | `#FFFFFF` | `#17191E` |
| Raised card | `#FFFFFF` with soft shadow | `#1E2127` |
| Ink | `#111317` | `#F2F3F5` |
| Soft ink | `#6B7079` | `#9AA0AA` |
| Line | `rgba(17,19,23,.08)` | `rgba(255,255,255,.08)` |
| Main action | `#111317` (black pill) | `#F2F3F5` (white pill) |

**Glow sets.** Each one is a blurred mix of two or three colours, used inside a card or as a field behind content:

| Set | Colours | Suits |
| --- | --- | --- |
| Ember | `#E8412C` `#F5862E` `#F7C35B` | Warmth, urgency, blood, energy use |
| Ocean | `#1C5FD4` `#3BA3F0` `#9AD8FF` | Calm, water, trust, iron and vitamins |
| Violet | `#5B3FD0` `#9B7BF2` `#D9C8FF` | Money totals, night, AI |
| Coral | `#F0604F` `#F6A091` `#FFD9CF` | Spending, people, warnings without alarm |
| Mint | `#2FA86A` `#8ED88F` `#E3F6B8` | Growth, health, done |
| Dawn | `#F59E7B` `#F6D365` `#BFE3C3` | Mornings, gentle progress, onboarding |

**Building a palette for a new subject:** name the subject's light (sunlight, lab light, night mist), pick two glow sets that match it, and give each category one of them. Keep the main action black or white, never a glow colour, so it always stands out against the glows.

Text on a glow card is white at weight 500 or more, and the card's darkest corner sits behind the text. Check contrast on the lightest part behind the text.

## Type

- **Works and speaks:** one clean neutral sans does almost everything. Headings are weight 500 to 600, not bold.
- **Numbers:** large and light, weight 300, tabular, with the unit small beside it (`72 /100`, `14 mo`). An italic light variant suits money (Pulse).
- **Contrast:** a serif only for the wordmark or one showcase headline (Meddrop), never inside the app.
- **Case:** sentence case everywhere. No uppercase at all.

| Pair | Suits |
| --- | --- |
| Geist 300 to 600 + Instrument Serif for the wordmark | Tech, assistants, money |
| Onest 300 to 600 + Fraunces 300 for the wordmark | Health, wellbeing, warm brands |
| Figtree 300 to 700 + Gloock for the wordmark | Friendly consumer apps, home, kids' wellbeing |
| Inter Tight 300 to 600, alone | When the brand has no voice yet |

Sizes on phone: screen title 28 to 32px weight 600; card title 20 to 22px weight 500; body 15 to 16px; big number 56 to 72px weight 300; caption 12 to 13px in soft ink.

## Shape and material

- **Radii:** cards 24 to 32px, inner tiles 16 to 20px, controls and chips are pills. Corners nest: an inner radius is the outer one minus the padding.
- **No borders** on cards. Separation comes from the card on the ground and a very soft shadow (`0 1px 2px rgba(17,19,23,.04), 0 8px 24px rgba(17,19,23,.06)`).
- **Texture inside cards:** blurred shapes of the subject (cells, leaves, mist, sun discs) drifting slowly behind the card's text, made in CSS with blurred radial gradients or a canvas. See "Texture inside cards" in `moves.md`.
- **Dot charts:** data drawn as dots, not bars or lines, where the dots themselves are the content: dot bars, a spiral, an arc of dots for a slider.
- **Mascot (optional):** a soft, rounded 3D-looking character for an assistant, made in SVG with radial gradients for shading, with a speech bubble. One per app, only on onboarding and empty states.

## Light

- **Glass:** frosted white `rgba(255,255,255,.6)` with `backdrop-filter: blur(20px) saturate(160%)`, or night `rgba(23,25,30,.6)`. One rule: glass only floats over something worth blurring (a glow card, a photo, a map). Glass on a plain ground is just grey.
- **Contour glow:** glass and focused cards get a hairline inner light (`inset 0 0 0 1px rgba(255,255,255,.5)`) plus a soft outer glow in the card's colour at 20 to 30% opacity.
- **Touch light:** a soft radial light follows the pointer or finger on cards and progress bars, 120 to 180px wide, eased (it trails the pointer by about 0.15 of the distance per frame).
- **Comet trail:** a progress or seek bar has a bright head with a fading tail.
- **Assistant orb:** a small circle of slowly turning gradient (6 to 8s per turn) that brightens and grows 10% while working or listening. The only thing allowed to move on its own, and only while something really is happening.

## Motion

Springy, responsive and continuous. Nothing jumps; things flow into what they become.

| What | How |
| --- | --- |
| Press | Scale to .96 in 120ms, release over 240ms with `cubic-bezier(.22,1,.36,1)`, which settles without overshoot |
| Selection pill | Slides between tab items, 300ms, the same settling curve. Overshoot (`cubic-bezier(.34,1.56,.64,1)`) only for a reward: a badge popping in, a success tick |
| Sheets | Rise from their trigger (the input, the button), 420ms `cubic-bezier(.32,.72,0,1)`, with the page behind scaling to .96 and dimming |
| Tab swap | Pages slide sideways 320ms with the content fading in the direction of travel |
| Morph | Typed text lifts out of the input and becomes the message bubble; a card expands into its own screen |
| Gesture speed | A slow drag moves gently; a fast flick moves further and settles with more bounce. Map release velocity to duration (fast flick 260ms, slow release 480ms) |
| Numbers | Roll to their value over 900 to 1200ms, expo out, on first view only |
| Glows | Drift slowly (20 to 40s loops) inside cards, and stop under reduced motion |

## Buttons and controls

- **Main action:** a black pill (white in dark mode), full width on phones, 52 to 56px tall. One per screen.
- **Second action:** a white pill on the ground, or a plain text link.
- **Icon buttons:** 40 to 44px circles, white on the ground or glass over colour.
- **Chips and filters:** pills; the chosen one is black with white text, the others white.
- **Tab bar:** a floating pill near the bottom, 3 to 5 icons, glass or white, with the chosen one in a black or grey pill that slides. An assistant pill ("Ask Pulse") can sit in the middle as the one dark element.
- **Inputs:** pill or 16px-radius fields on white, with a soft inner tint, no border.

## Moves

Uses: texture inside cards, glow sets, glass with contour glow, touch light, underglow, comet trail, assistant orb, dot charts, floating tab bar, rising sheet, morph into bubble, squish press, gesture-speed springs, rolling numbers, drawing that draws itself (for empty states), app showcase.

Never: torn or brushed edges, hand marks, script fonts, uppercase, sheet stacks, percentage loaders. Smooth wheel only on Show pages (rate 10), never inside the app itself.

Interaction parts (`interaction.md`): the home family of most of the patterns, at the default settings. Springs, frosted or refractive glass over colour, one glow per screen, liquid joins on a single hero control, rolling numbers, sheets from their trigger, buttons that carry the action. Bent space only on Show pages.

## Allowed here

- **Colour inside the interface.** Cards may be filled with glow colour, because the colour is the content's mood, not decoration on the controls. Controls themselves stay black, white or glass.
- **Glow and bounce in Use pages,** in good taste: one glow area per screen and springs only on things the user touched.

## Avoid

- Hard borders, dense tables, more than one glowing card in view without breathing room.
- Rainbow screens: at most two glow sets in view.
- Neon on black. In dark mode the glows are deep and soft, not electric.
- Gradient text.

## Use pages in this family

A phone app or a dashboard: neutral ground, a header with a greeting or title and one round icon button, then cards. One hero card with a glow fill holds the main number; smaller white cards hold the rest. A floating tab bar at the bottom. See `use/app.md`.

## Show pages in this family

The scroll scene that suits Luminous is the app doing its job: the section pins beside a phone and each scroll step moves the app one screen on (pick, choose, price, done), with the steps listed beside it. Cards breaking out of the phone carry the live facts. A video or photo gets an underglow sampled from its own colours (`m-underglow` plus `Moves.colours(video)`), which reads best on night or colourful footage; in light mode lift the sampled colour to at least 190 in its brightest channel or it vanishes on the white ground.


Usually an app showcase or launch page: glow fields as backgrounds, phones floating on them with cards breaking out of the phone's edge, a huge light wordmark behind, and short statements in large light type. See `show/showcase.md`.

## Examples

- `examples/sunline-app/`: a home solar and battery app (Use, phone app).
- `examples/sunline-launch/`: its launch page (Show, app showcase).

## Checklist

- Is the ground neutral, with colour only inside cards, glows and the one accent?
- Is the main action black or white and the brightest-contrast thing on the screen?
- Does the card texture come from the subject's material, not a generic gradient?
- Is there at most one glowing hero card per screen and at most two glow sets in view?
- Does every press spring back and every sheet rise from where it was triggered?
- Is the glass floating over something worth blurring?
- Are numbers large, light and tabular, with small units?
- Is there no uppercase and no label above a heading?
- With reduced motion on, do glows stop and numbers show their final value?
