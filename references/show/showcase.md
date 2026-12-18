# App showcase

For presenting a phone app: launch pages, app store landing pages, a feature tour. The app itself is the star. It sits in a phone on a field of colour, and its cards float out of the phone and past its edges, so the visitor sees the real interface larger than life.

Worked example: `examples/sunline-launch/` (Luminous), which shows the real `examples/sunline-app/` inside its phone. Start from `assets/templates/showcase.html`.

## Where the taste comes from

- **App store and phone maker launch pages:** a phone on a soft colour field, one feature per screen, cards lifted out of the app.
- **ColorOS and the glow apps:** colour glowing inside cards, glass, springy pops, a tab bar that floats.

Take the habit of showing the real interface. Leave behind fake phone screenshots full of lorem ipsum, ten phones in a fan, and gradients where a feature should be.

## The shape

1. **Nav** as a floating glass pill: the wordmark, two or three links, a "Get the app" button.
2. **Opening.** The app's name very large behind the phone, the phone in front showing the real app (an iframe of the app page, or a screenshot of it), two or three cards breaking out past the phone's edge with tilt on scroll. One line and two buttons under it.
3. **A statement.** One paragraph in large type: what the app does for a person's day.
4. **Features,** three or four. Each is one real card from the app, large, on its own soft glow, with a heading and two sentences beside it. Alternate sides.
5. **A photo band** of the world the app lives in (the roof, the kitchen, the trail), with a glass note.
6. **Get it.** The wordmark again, two store buttons, a QR code on desktops if there is a real link.
7. **Footer.**

## Rules

- **The interface is real.** Build the app screen first (`use/app.md`), then show it. Features use the app's own cards, not new drawings of them.
- **One colour field per feature,** from the app's glow set, soft enough that the card on it stays the brightest thing.
- **Breakout cards** overlap the phone by about a quarter of their width, never cover its main content, and tilt a few degrees with scroll.
- **The phone frame is simple:** a rounded rectangle with a thin bezel, scaled by the viewport height so it fits a laptop screen. No photoreal device mockups with reflections.
- **On phones,** the phone frame goes away and the app's cards stand on the colour fields by themselves.
- **Features show interaction, not only screens.** A feature card can play the app's real interaction once as it scrolls into view (a send becoming "Sent, Undo", a tab pill sliding, a badge budding off an island), built by `interaction.md`, at a size where it reads from across the room.

## Families

Mostly **Luminous**. **Bold** showcases a playful app (a game, a food delivery app) with stickers and a script line. **Cinematic** showcases a pro app (fleet tracking, a camera app) with the phone over dark footage and glass cards.

## Checklist

- Is every interface shown a real, working screen of the app?
- Is the phone readable at 1366 by 768 without scrolling inside the opening?
- Is there one feature per screen, each with a single card?
- Does the page still make sense on a phone, without the frame?
