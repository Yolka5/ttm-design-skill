# Sunline app: why it looks like this

A phone app for a home with solar panels and a battery. **Use page, phone app shape, Luminous family.**
Open `index.html` on a desktop (it shows inside a phone frame) and on a phone (it fills the screen).

## The direction, in five lines

1. **Material:** sunlight, the roof, panels, the battery, the house, the grid, evening, clouds, kilowatts.
2. **Family:** Luminous, because the subject *is* light, and the user checks it daily like a health app.
3. **Moves:** texture inside cards (sun discs), comet trail (the battery filling), dot bars (the day's sun hour by hour).
4. **Set piece:** the hero card. A warm field of drifting sun discs, the number rolling up to what the roof makes right now.
5. **Voice:** short and warm, in the user's terms ("Enough for the whole house"), never in the installer's ("PV yield").

## Choices and reasons

| Choice | Why |
| --- | --- |
| Neutral grey ground, white cards, colour only in two places | Luminous keeps the frame quiet so the colour means something. Orange is the sun, green is stored energy. Nothing else is coloured. |
| Two glow sets: a custom sun set (orange and yellow) and Mint | At most two sets in view. The sun set is Ember shifted lighter, because midday sun is yellow, not red. |
| Sun discs, not generic blobs | The texture comes from the subject. Soft round discs read as sunlight through a lens; blobs would read as "a gradient". For a blood test app this would be `cells`, for a sleep app `mist`. |
| A scrim of the card's own colour on the left | White text must never cross a bright disc. The glow lives in the far corner and the text sits on solid colour. The family file does this for every glow card. |
| Big light numbers with small units (`4.6 kW`, `78 %`) | Read from arm's length, the number is the answer and the unit is a footnote. Weight 300, tabular, so digits do not jump while rolling. |
| Battery as a comet bar | A battery fills; a bright head with a fading tail shows both "how full" and "it is moving". A ring would say "score", a plain bar would say "progress of a task". |
| Today as dot bars, each dot 100 Wh | Dots can be counted, which makes "how much sun" concrete. The caption says what a dot is, so the chart needs no axis. |
| The roof as a real photo with a glass chip | It is *your* roof: a photo makes the app feel like it belongs to a real house. The glass chip floats over the photo, which is worth blurring. Glass on the grey ground would just be grey. |
| Black pill for the one action per card | The main action is black (white in dark mode), never orange, so it never competes with the sun. |
| Floating tab bar with a sliding pill, plus a separate round assistant button | Four places to go, one thing to ask. The assistant is the one dark element in the dock, holding the orb. |
| Orb that only turns while answering | The only thing allowed to move on its own, and only while something is really happening. At rest it is still. |
| The question lifts out of the field and becomes the bubble | Continuity: the user sees their words travel, so the reply feels connected to what they typed. |
| Reserve as an arc of dots with a slider | Setting a reserve is choosing "how much of the tank to keep". The arc reads like a fuel gauge and redraws as the slider moves. |
| Sheets rise from the bottom and the app falls back | The user stays oriented: the page they came from is visibly behind the sheet. |
| Figtree alone inside the app | Figtree is friendly and round, right for a home. The launch page adds Gloock for the wordmark; inside the app there is no serif at all. |
| Sentence case everywhere, no labels above headings | Luminous has no uppercase, and the label-above-heading pattern is banned everywhere. Captions sit under or beside what they describe. |

## What it does not do, on purpose

- No second glowing hero card on the home screen. One per screen.
- No gradient text, no neon in dark mode (the dark glows are the same colours on a night card, and the ground stays near-black).
- No animation on the energy list: the comets simply show their values. Motion is saved for the first view and for what the user touches.

## Carrying it to another subject

- **A blood test app:** same layout. Hero card in Ember with `cells`, the score as a frosted ring, biomarkers as tags with comet bars. Main action still black.
- **A sleep tracker:** Violet and Dawn, `mist` texture, the night as dot bars per hour, dark mode first.
- **A budget app:** Violet for totals, Coral for spending, the runway as a dot spiral, money in italic light numbers.

## Pictures

Three openly licensed photos found with `scripts/find_images.py`, checked on its contact sheet, shrunk to 1600px. Credits in `img/credits.md`. Only `roof.jpg` is used in the app; the other two are for the launch page.
