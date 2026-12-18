# Phone app

For app screens on a phone: a home screen, a few tabs, sheets that slide up, an assistant, onboarding. People open it many times a day, so it has to be quick to read and pleasant to touch, and it can carry more feeling than a desktop tool, within good taste.

Worked example: `examples/sunline-app/` (Luminous). Start from `assets/templates/app.html`. The tab bar, sheets, glow cards, dot charts, touch light and morph are in `assets/moves/`; the phone frame is `.l-phone` in `assets/families/luminous.css`.

## Where the taste comes from

The eleven app screens the user shared, a fitness tracker, a sleep app, a banking app, an assistant, a smart home app and others, plus ColorOS 17:

- One hero card at the top that glows with the app's colour and holds the day's one number.
- Below it, a grid of smaller cards, each a single fact with a small chart.
- Dot charts instead of bars: hours as rows of dots, a month as a spiral, a level as an arc.
- A floating glass tab bar with a pill that slides to the chosen tab, and one round action beside it.
- Sheets that slide up from the bottom with the screen behind them shrinking back.
- Numbers that roll, cards that press in a little under the finger and spring back.

Leave behind status bars drawn into the page, fake notifications, and charts that are decoration.

## The shape

1. **Top:** a greeting or the screen's name in plain sentence case, and one or two round icon buttons (profile, settings). No logo bar.
2. **Hero card:** the one thing the person opened the app to see. A glow card in the app's colour, a big rolling number, one sentence of meaning, one action.
3. **Cards:** two columns of small tiles, each with one fact. Tap opens its sheet or its tab.
4. **A chart** in dots for the day or the week, with plain labels.
5. **A photo or place card** when the app is about a real place (the roof, the garden, the gym).
6. **The dock:** the floating tab bar with three to five tabs and one round action (add, ask, record).
7. **Sheets** for details and actions. They come up from the bottom, can be dismissed with a swipe, a tap behind or Escape, and keep the screen behind visible.
8. **Assistant,** when the app has one: a sheet with a chat that morphs from the round button, a typed placeholder, an orb that glows while it answers.

## Rules

- **Thumb first.** Actions in the bottom half. Touch targets at least 44px.
- **One glow per screen** in the hero card. Other cards are calm glass or flat. More glow than that stops being good taste.
- **Springs, not bounces.** Cards scale to 0.97 under the finger and spring back. Sheets ease up with a small overshoot. Nothing loops except the orb while it is busy.
- **Tabs swap in place,** sliding sideways in the direction of the tab. The tab bar never scrolls away.
- **Numbers roll** the first time a screen opens, not every time it is scrolled.
- **Dark and light** both work; follow the phone's setting.
- **On a desktop,** show the app inside `.l-phone` on a soft glow stage, sized by the viewport height. At 480px and below the frame goes away and the app fills the screen.
- **Short laptop screens.** At 1366 by 768 the frame shrinks to about 300 by 650 and its scrollbar is hidden, so anything below the fold looks missing. Keep the screen's main action (pay, start, save, the keypad's last row) in a sticky bottom bar inside `.l-phone__screen`, and let only the content above it scroll. Check the first screen at 1366 by 768 before calling it done.
- **Real data or plain sample data,** with a line in the footer saying which.
- **Controls behave by `interaction.md`.** Things open from what was pressed (pattern 2), tabs have one travelling pill (pattern 3), lists fold and undo (pattern 7), saves and sends carry their own progress and success (pattern 13), payments are deliberate (pattern 12). Liquid joins and bloom menus only on one hero control.

## Families

Mostly **Luminous**. **Bold** makes playful apps (games, food, kids) with chunkier type and stickers. **Plain** makes work apps (field service, inventory) with no glow at all. **Cinematic** makes pro apps over dark maps or footage, with thin numbers and glass.

## Checklist

- Can the person see the one number they came for without scrolling?
- Is there exactly one glowing card per screen?
- Do the tabs, sheets and assistant all work with touch, keyboard and Escape?
- Do the dot charts carry real values, with labels?
- Does it look right at 390px wide in light and dark, and inside the frame at 1366 by 768?
