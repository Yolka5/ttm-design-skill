# Tool mode

For anything people operate: apps, settings, forms, sign-in, dashboards, calculators and small visual tools. The interface should disappear so the work is what you see.

The structure below holds in every family; the look comes from the family. Most tools are **Plain** (`examples/plain-calculator/`). A monitoring dashboard can be **Cinematic**: a map or footage as the ground, glass panels, huge thin numbers, one signal colour (`examples/windfarm-ops/`, the `.c-*` parts). A phone app has its own file, `app.md`. Calculators, physics lessons and FRC tools stay Plain, also when the user asks for it to look cool.

**When a tool should look exciting,** the excitement comes from the content, never from a family's effects:

- A live, to-scale drawing of the thing being calculated (the arm, the gearbox, the robot from the side) that redraws as the inputs change. Faint copies at fixed time steps show motion; a "Play" button runs it at real speed.
- The answer set huge, with its unit small, and one honest verdict in words ("Holds with 30% to spare").
- One accent colour for the answer and one warning colour that appears only when something fails.
- A chart that shows how the answer changes across the range, labelled in place.

## The look

- Build depth from `--surface-0` to `--surface-3`, not shadows or borders.
- Use serif for the page title only. Everything you operate is sans.
- Keep buttons sentence case with no border, shadow or gradient.
- Allow one `q-btn--main` per view. Every other button stays grey.
- Use `.picks` and `.pick` for all selection: tabs, sidebars, menus, lists, segmented toggles. Where the family file gives its own control parts (Cinematic's `.c-tabs`, Luminous's chips), use those instead; the family decides the look, this file the structure. Mark the chosen one with `aria-selected`, `aria-current` or `aria-checked`.
- Keep colour for meaning in the content, such as a chart series or a warning. A provider logo on a sign-in button works because it is the only colour on screen.
- Nest radii: `--radius-shell` outside, `--radius-control` inside.

## Small tools and calculators

These are the most common Tool job, and the ones most often over-built.

- Put inputs and results on one screen, with no scrolling on a laptop. Inputs on the left or top, results beside or below them.
- Lead with the answer. The number the person came for is the largest thing on the page, set in the serif or at a large size.
- Update results live as inputs change. A Calculate button only adds a step.
- Always show units, and use `font-variant-numeric: tabular-nums` so digits line up and do not jitter.
- Use `.ctl` sliders for ranges, `.picks--seg` for two to four options and `.stats` for live readouts.
- Use a preset picker for known options, like a motor or a gear ratio, with a way to enter custom values.
- When comparing options, one chart beats a table of numbers. Give each option a meaning colour and label it on the line, not in a legend.
- Use a real scale on charts, with axes, gridlines and units. For a chart with a known technical convention, follow it.
- State your assumptions in one quiet line under the result, such as voltage or efficiency. Engineers need to know what the number depends on.
- Do not invent specifications. If you are unsure of a value, say so on the page and make it editable.
- Do not animate numbers or charts when inputs change. People adjust these repeatedly, and animation makes the tool feel slow.
- A sim is the exception, because its motion is the explanation. Show a useful still frame before it runs, and with reduced motion run it only when the user asks.

## CAD, 3D and stress pages

A 3D part, a moving mechanism or a stress result has its own file with a fixed look: read `sim3d.md` and start from `assets/templates/sim3d.html`.

## Dropdowns

- Four or fewer short choices that sit in the interface (who paid, which view, a split mode) are not a dropdown at all: use a segmented control or a row of avatars or chips with one travelling highlight (`interaction.md` pattern 3).
- A choice list on screen uses `.drop` with `assets/menu.js`, so it grows from its trigger in the page's own type, colour and radius. Never leave a bare native `<select>`: on a laptop it opens the browser's grey system list, which ignores the design and cannot animate. Use a native `<select class="select">` only on phones (`@media (pointer: coarse)`), where the system picker beats anything custom, or deep inside a long form with many options. The same goes for native date and time inputs: on a laptop give them a small calendar or a row of quick choices (today, yesterday, pick a day) in the page's style.
- Use `.drop` also when options need a second line, an icon, groups or an action. Add `.drop--actions` for a menu of commands instead of a choice.
- The chosen option gets the usual selection fill plus a tick, and the trigger shows its name.
- Menus open in 160ms from the trigger, and instantly when opened by keyboard. They flip upward when there is no room below.
- Arrow keys move, Enter picks, Escape closes and returns focus to the trigger, and typing a letter jumps to the first match. `menu.js` does all of this.
- Over about 15 options, add a search field at the top. A long scroll of options is hard to use.
- Put destructive items last, after a separator, with `.drop__item--danger`.

## States

- **No disabled buttons.** Keep the button live and say what is missing when it is pressed: "Add a name first". A disabled button cannot explain itself, and it is unreadable.
- **Status** follows the rules in `references/shared/type-and-colour.md`: pale tint plus text to inform, solid red only on the confirm step of a delete.
- **Empty states** invite the first action. **Errors** say what happened and what to do. See `references/shared/writing.md`.
- **Dense lists and settings** use `.rows`, hairline-split rows. A stack of cards for every item reads as clutter.
- **Floating layers:** at most two at once, for example a panel and a menu inside it. A third means it should be a dialog. Only floating things get `--shadow-float`.

## Decisions that matter

For the rare choice with a real cost: turning on security, skipping a backup, deleting an account, leaving without saving. `assets/decision.css` and `assets/decision.js`, shown in `assets/templates/decision.html`.

**Consequence glow.** The dialog's thin frame, its soft glow, the ring and badge on its avatar, and its warning line all take the colour of the choice under the pointer or keyboard focus. The visitor feels what a choice means before they make it.

- At rest it shows the situation: amber when something needs checking, grey when nothing does.
- The costly choice previews red. Its button fills red and the warning line turns red, only while it is hovered or focused.
- The main action previews blue, the accent, with a halo on its button.
- The buttons stay a quiet one and a bright one at rest. That is why this does not break the rule against a red no next to a green yes: no button wears a status colour until the visitor leans toward it.
- The warning always says the cost in words, and the badge changes icon (!, a no-sign, a tick), so nothing depends on colour alone.
- Mark each choice with `data-mood="risk"` or `"good"`, and the card with its resting mood. After a step, `ttmDecide.setRest(card, mood)`.
- Never on everyday dialogs. If it shows up daily, it stops meaning anything.

**Preview before asking.** When asking someone to turn something on, show a small working sample of what they will get instead of a paragraph about it. The 2FA dialog shows three live codes, each with a small brand tile, a soft label, a big number split in two halves ("719 284") and a ring that empties as the code runs out. Mark sample content as examples, and never show the visitor's real secrets.

## Editors and canvases

For tools people write or draw in: documents, boards, diagrams, editable tables. The parts are in `assets/editor.css` and `assets/editor.js`, modelled closely on Claude's own Docs and Design tools. `assets/templates/editor.html` shows all of them working.

**The dock.** One floating toolbar, centred at the bottom of the screen.

- Icon buttons only, in groups split by a thin line: moving around (select, pan), then making things (text, frame, sticky, draw, shape), then talking (reaction, comment). One labelled button at the end for the main action, such as "Ask AI".
- The chosen tool gets the selection fill, tinted with `--meaning-a`.
- Every tool has a one-letter key, shown in its tooltip: "Draw P". The key works whenever the cursor is not in a text field.
- A tool's options open *above* the bar, never over it: a five-wide grid of shapes, or pen and arrow plus five colour dots with a tinted square around the chosen one.
- The prompt bar ("Describe a change") stacks above everything, with a microphone and a round send button. The send button stays live and only darkens once there is text.
- Escape closes options, then the prompt. Clicking outside closes them too.

**Tooltips.** Short labels in the ink colour, flipped against the page. The first waits about half a second, and the next ones along the same bar show instantly. A tooltip never covers an open menu. Use `data-tip` and `data-key`.

**Hover handles on tables.** `[data-etable]`. Nothing shows until the pointer is over the table.

- A six-dot grip appears left of the row under the pointer, and a small pill appears over the column's header. One handle does two things: a click opens its menu, and a drag moves the row or column. The tooltip says both: "Click for row options · drag to move".
- A "…" button waits just outside the table's top-right corner for actions on the whole table.
- Menus list the safe actions first, then a divider, then the destructive one in red at the bottom: "Delete row", "Delete table".
- Keyboard: the grips take focus, Enter opens the menu, and Alt with the arrow keys moves the row or column. On touch screens the handles stay visible.
- The table is quiet: hairline lines, a slightly tinted header, 10px corners, generous padding.

**The bar over selected text.** `[data-selbar]`. Selecting text in an editable area raises a small bar just above it, with the same buttons and look as the dock in a smaller size: text size, table, image, checklist, toggle, a divider, comment, and one labelled action. It never takes focus away from the text.

**Menus anywhere.** `ttmEditor.menu(button, items)` opens the same small menu from any button: items, `'sep'` for a divider, and `danger: true` for the red last item.

Hide these parts on a page people only read. They belong to editing.

## Control-room dashboards

A dashboard over a map or a picture of the real place (a wind farm, a fleet, a rail line) can look like a product shot or like a spreadsheet with a background. What makes the difference:

- **The place is the ground.** A real aerial or satellite picture fills the screen, shifted so the things being watched sit in the open part beside the cards, not under them. Draw the units, lines and routes as SVG on top, in the picture's own coordinates, so they stay attached when it zooms.
- **Two materials.** A column of solid cards on one side holds the work (filters, totals, the chart, a grid of units). Glass appears only over the picture: the title, a card floating beside the selected unit, zoom buttons, a timetable, a small credit note.
- **Every card has a drawing.** A line drawing of the unit, a tiny map of where it is, a tick timeline of its day. Cards with only numbers look generated.
- **The selected thing has a card attached to it,** positioned from the unit's real place on screen (`getScreenCTM`), so picking a unit in the list and on the map are the same act.
- **Layer chips** switch groups of the map on and off (cables, vessels, wind), and a few round glass buttons zoom.
- **Charts at their real width.** Draw them with the container's measured width (`ResizeObserver`) rather than stretching a fixed SVG, so lines and labels stay crisp.
- **Real numbers and plain labels,** one signal colour for what needs attention, and the usual Use limits: transitions of 300ms or less, no scroll effects.

Example: `examples/windfarm-ops/`.

## Sign-in

Use `.shell`. Stack provider buttons, then an "or" divider, an input and one main button. Keep the provider buttons grey.

## Motion

Press feedback and small state changes, under 200ms; a panel that grows out of its trigger, up to 250ms. Use the quiet setting of each pattern in `interaction.md`: morphs, a travelling selection, rows that fold away with undo, totals that change in place, buttons that show working and done. No scroll effects. A search palette or anything opened by keyboard never animates, because people use it constantly and any delay reads as lag.
