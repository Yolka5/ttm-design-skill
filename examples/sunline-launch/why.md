# Sunline launch: why it looks like this

The launch page for the Sunline app. **Show page, app showcase shape, Luminous family.** Same family as `../sunline-app/`, so the two read as one product: the app is the proof, and this page is the pitch.

## The direction, in five lines

1. **Material:** the app itself, warm afternoon light, the roof at sunset, the battery, a question asked in plain words.
2. **Family:** Luminous, because the app is Luminous. A showcase is the app's own family turned up: bigger glows, bigger type, the phone as the hero object.
3. **Moves:** glow fields as grounds, phone with cards breaking out of its edge, rolling numbers.
4. **Set piece:** the hero phone runs **the real app** in an iframe. A visitor can tap the tabs and ask it a question without installing anything.
5. **Voice:** one idea per section, said as a short sentence with a full stop ("Keep enough for the night.").

## Choices and reasons

| Choice | Why |
| --- | --- |
| A live app in the phone, not a screenshot | A screenshot is a promise; a working app is proof. It also costs nothing: the app is one HTML file. When there is no app to embed, use a real screen capture, never a grey placeholder phone. |
| Cards breaking out of the phone's edge | They pull the two things people care about (battery, the assistant) out where they can be read at a glance, and the overlap makes the phone feel like an object in space rather than a picture in a box. |
| The huge wordmark behind the phone, cut by it | Gloock at 22rem in white over the glow. Half-hidden by the phone, it reads as atmosphere, not as a heading; the h1 does the talking. The serif appears only in the wordmark and the closing title, as the family allows. |
| Warm dawn glow as the hero ground | The product is sunlight; the glow is the afternoon. One glow set for the page (sun) plus one per feature card, never more than two in view. |
| Each feature shows a real card from the app, large, on its own soft glow | The features are the app's own parts, so they look exactly like the app. The soft glow behind each takes its colour from the card's meaning: peach for sun, green for the battery, violet for the assistant. |
| A big statement paragraph in light weight, half in soft ink | The first sentence is the claim, the rest is the explanation in grey, so a skimmer reads only the black part. Weight 300 at 3.75rem is Luminous' "showcase headline" voice. |
| A full-bleed real photo of panels at sunset, with a glass note | The one moment the page stops selling and shows the real world. The glass note sits over the photo, which is worth blurring. |
| Glass nav pill, black main action | Same controls as the app, so nothing feels foreign when the visitor moves from page to app. |
| No loader, no smooth-scroll hijack, no uppercase | Luminous never uses them. The page is light and opens instantly. |

## What to take to another showcase

- Put the real thing in the phone if it exists. If it does not, build the one screen the visitor would see first as HTML.
- Break out at most two cards, each carrying a number or a sentence, and overlap the phone by about a quarter of a card.
- One feature per section, card on the left and sentence on the right, alternating.
- End on the wordmark and one action. Two download buttons are fine (one per platform), styled as black and white pills, never as copies of store badges.

## Pictures

`sunset-panels.jpg` (public domain, U.S. Department of Energy) for the band. Credits in `img/credits.md`.
