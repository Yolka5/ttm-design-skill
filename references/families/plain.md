# Plain

Quiet and exact. A grey interface where colour belongs only to content, depth comes from tone instead of shadows, and motion only answers what the user did. It is the right family for tools people use every day, where anything extra gets in the way on the hundredth visit. It works because it gets out of the way.

## References

- **Claude's own tools** (Docs, Design, the desktop app): grey quiet buttons, one bright action, a rounded fill for the selection, tooltips with shortcut keys, small menus.
- **Manifest** (a car rental operations app): a plain white booking app with status chips carrying a coloured dot, one violet button, clean detail cards. Shown off as an app on a dark violet glow, which is a Show choice around a Plain app.
- The FRC motor calculator and the physics lesson built with this skill.

## When to choose it

- **Fits:** settings, admin, back offices, forms, sign-in, calculators, engineering tools, documentation, internal dashboards, anything used daily for work.
- **Not for:** anything that has to make an impression (another family), consumer apps that should feel alive (Luminous).

## Palette

Neutral tone steps, with colour only in content: data, topics, status. The values are the defaults in `assets/tokens.css`.

- Four surfaces from page to selected, plus ink, soft ink and a line colour.
- Up to three meaning colours, only in content.
- Status colours that say one thing each: red is delete or error, green is done, yellow is check this.

## Type

The default pair in `tokens.css`: Newsreader for the voice (page titles, big numbers in a lesson) and Instrument Sans for work. Sentence case everywhere. See `shared/type-and-colour.md`.

## Shape and material

Rounded everywhere: controls 10px, panels 16px, shells 24px, pills. Depth from tone steps; only floating things (menus, popovers, dialogs) get a shadow.

## Light

None, beyond the shadow on floating things.

## Motion

Feedback only, and short: presses 120ms, hovers 160ms, panels 220ms, ease out. Nothing moves on its own.

## Buttons and controls

Quiet grey buttons on solid surfaces with no border, shadow or gradient; one bright button per view. One selection style: a rounded fill one step lighter. See `use/tool.md` and `assets/controls.css`.

## Moves

Uses: almost none. A rolling number for a result that matters, a drawing that draws itself in an empty state, the decision dialog's consequence glow on a rare important choice.

Interaction parts (`interaction.md`) are feedback, so Plain takes them at the quiet setting: panels that grow from their trigger (150 to 250ms), a highlight that slides between tabs and rows, rows that fold away with undo, counts and totals that change in place, buttons that show working and done, value controls with threshold colour, and every craft rule. No liquid joins, glass, glows, bloom menus, washes or bent space. Everything finishes within 400ms.

Never: glass, glows, edges, stickers, script, sheets, parallax, loaders.

## Allowed here

The consequence glow in a decision dialog (`use/tool.md`, "Decisions that matter"), because it previews an outcome instead of decorating.

## Avoid

Colour in the interface, shadows on cards, gradients, anything that moves without being asked.

## Use pages in this family

Everything in `use/tool.md` and `use/read.md` applies as written.

## Show pages in this family

Rare: a quiet studio or personal site that is mostly type. Use the Stage structure with this palette and no media effects.

## Examples

- `examples/plain-calculator/`: the FRC motor calculator.
- The editor, decision dialog, article and lesson pages in the demo hub.

## Checklist

- Is the interface grey with colour only in content?
- Is there exactly one bright button per view?
- Does depth come from tone, with shadows only on floating things?
- Does every motion answer something the user did, and finish within 400ms?
- Are status colours used only for what they say?
