# Judge your own work

A page is not finished when the code is written. It is finished when you have looked at it the way a visitor will: on a laptop and a phone, scrolled, tapped, in light and dark, with motion and without, and it holds up against its family's checklist. Do this every time, for every page.

## 1. Run the checker

```
python scripts/check.py page.html
```

It reads `data-kind` and `data-family` from the `<html>` tag and catches what a script can see: em dashes, small titles above headings, banned words, Title Case buttons, pulsing decoration, `transition: all`, failing contrast between tokens, parts from the other side of the library, and moves the family does not use. Fix everything it prints. If you think a finding is wrong, the page is usually doing something a visitor will read the same way the script did: change the page, not the name.

## 2. Shoot it

`scripts/shoot.mjs` opens the page in Chrome and saves pictures. Every mode also reports problems: sideways scrolling, text under 12px, console errors, images that failed to load.

| What | Command |
| --- | --- |
| Whole page at laptop and phone widths, light and dark | `node scripts/shoot.mjs page.html --widths 1440,390 --themes light,dark` |
| Scroll shots, so reveals and lazy images fire | add `--scroll 0.9 --step-wait 1800` |
| A strip of frames of the opening, to see a loader or an entrance | `--frames 8 --every 150` |
| Frames after a click, to see a sheet or a morph | `--frames 6 --every 120 --click "#ask"` |
| Each step of something a scroll cannot reach (stories, tabs, a carousel) | `--steps 9 --step-js "document.querySelector('.m-stories__nav--next').click()" --step-wait 2400` |

Then tile the shots into one picture and look at it:

```
ffmpeg -i 1440-light-scroll-%02d.png -vf "scale=720:-1,tile=2x4" -frames:v 1 grid.png
```

Full-page shots do not fire scroll reveals or lazy images, so judge reveals from scroll shots. Wait long enough for slow moves to finish: a drawing with `data-draw="200"` and a 1.5s duration needs about 2 seconds after it scrolls in.

## 3. Look, in this order

1. **The first screen at 1366 by 768.** Is the main thing obvious in one second? Does the display type collide with the picture or the phone frame?
2. **The phone at 390.** Nothing scrolls sideways, nothing is cut off, tap targets are at least 44px, text over pictures still passes contrast.
3. **The rhythm.** Scroll shots side by side: loud, quiet, loud, quiet. No two neighbouring sections in the same tone. No more than one full-bleed loud screen in a row.
4. **The moves.** Count them. At most three signature moves and one set piece. Each one does something for the visitor.
5. **The details.** Script readable against what is under it. Numbers with their units. Captions where pictures need them. Credits for every found picture.
6. **Dark mode,** when the page supports it. Pens and accents lifted, pictures not multiplied into black.
7. **Reduced motion.** Everything readable top to bottom, every number at its final value.

## 4. Score against the family

Open the family file and answer its checklist honestly, one line each. Then answer these for every page:

- Would someone who knows the subject recognise it with the words hidden?
- Is anything on the page decoration pretending to be information?
- Is there a part that looks like every other AI-made page? Replace it with something from the subject's material.
- Does it work, not only look right? Press every button, open every sheet, use the keyboard.
- Run the checks at the end of `interaction.md` on every interactive part. Record motion frames (`shoot.mjs --frames`) of the main open, close and confirm, and look at them at a quarter speed: does the thing you pressed persist, does the container lead, does anything overshoot that shouldn't?

## 5. Fix and look again

Fix what you found, shoot again, and compare. Stop when a fresh look finds nothing you would change. Say in the reply what you checked and what you could not check.

## Mistakes these checks have caught

- A reveal clip on the element itself, so the element never counted as in view and never appeared. Clip an inner span instead.
- A relative `url()` inside a CSS variable resolved against the stylesheet's folder, not the page's. Set the picture inline.
- A script line the same colour as the display under it, so it vanished. Give each tone its own script colour.
- White text crossing the brightest part of a glow. Add a scrim on the text side of the card.
- A page rule like `.story p` overriding a family part's size. Exclude the part: `p:not(.b-script)`.
- Two attributes named the same on one move (`data-count` on a glow and on a number). Give each move its own names.
- Percent heights inside a grid cell with no fixed height, so bars had no height at all. Use flex and a fixed parent height.
- A marked phrase that could not wrap, pushing the page sideways on a laptop. Mark two or three words, not a sentence.
