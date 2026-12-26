# 3D engineering pages: CAD, sims and stress

For any page where a real part or mechanism is the subject: a CAD viewer, a mechanism that moves, a load or stress result, FEA, a drop or motion sim. **For robotics this is the standard look**: an intake, an arm, a gearbox, a climber hook all get this page. It is a Use page, Tool shape, Plain family.

The idea: a dark or light quiet page where the 3D part is the only colourful thing, the finding is the title, and one number is the answer.

Start from `assets/templates/sim3d.html`, a working page that bends an arm tube and colours it by stress. It uses `assets/sim.css` (layout) and `assets/sim.js` (the viewer). Buttons, pickers, sliders and stats come from `assets/controls.css`.

## The page, top to bottom

1. **Page picks,** only when one study has several pages (motion, stress, assembly). Plain `.picks.pages` above the title.
2. **The finding as the title,** in the serif: "The thin arm tube bends for good at 1,700 N", not "Arm FEA results". If it fails, the title says it fails.
3. **One or two soft lines:** what was modelled, from which CAD, and what the visitor can do.
4. **The viewer and the panel,** side by side, 1.6 to 1. Both are `--surface-1` with the shell radius, no borders and no shadows. Under 860px the viewer goes first and the panel under it.
5. **What it means.** Short result cards (`.more`) for a stress page, or an article column (`.sim-prose`) for a mechanism: how it works step by step, what still needs work, how it was checked.
6. **A quiet last line:** whose design it is and who ran the numbers.

## The viewer

- 4:3, rounded, see-through canvas over `--surface-1`, so it sits in the page in light and dark.
- **Save PNG** and **Full screen** as two small pills top left. The hint "Drag to rotate, scroll or pinch to zoom" top right, soft. The colour scale along the bottom.
- Camera: a three-quarter view, 30° field of view, with the part filling about two thirds of the width. **Reset view** always brings it back.
- Light: soft sky light plus one light that rides on the camera. No floor, grid, fog, background scene or spinning.
- **Labels follow the parts:** small pills in the part's own colour, placed on the 3D point. Name three to seven parts, never all of them. Move them when they cover each other or the thing being shown.

## Two ways to colour it

**Parts, for CAD and mechanisms.** Each moving part gets one clear colour: blue, violet, red, amber, in that order. Everything that only holds them, like a frame, plate or housing, is see-through grey at about 25%. The same colour then means that part in its label, its chart line and its bar. Set them as `--c-...` variables with a lighter value for dark mode.

Use real metal materials only when the subject is the look of the machine. For how it works, flat clear colours read better.

**Stress, for loads.** One fixed scale, dark blue to teal to green to yellow, showing stress as a **share of the limit** (yield, or the allowable you chose), not raw MPa. At or over the limit it jumps to one flat magenta that is nowhere else on the scale, so failure is a shape you can point at. Never a rainbow, and never a scale that quietly fits itself to the highest value: then every part looks like it fails.

- The scale is always on the viewer, labelled at both ends: "0", "stress as a share of yield", "over yield".
- Plastic strain: grey where it is still elastic, then the same scale, then magenta.
- Deflection: say how much it is scaled, with presets: "1x (true size)", "5x", "20x". Start at 1x.
- Offer a cut in half when the stress is inside.

## The panel, in this order

1. **What is being compared:** design, material, wall, spring. A segmented picker with the real values on it.
2. **What to show:** which parts, cut or whole, stress or parts.
3. **The one slider that drives it:** load, time or travel, with its value and unit at the right end.
4. **Playback speed** (¼x, ½x, 1x, 2x) for motion, or **bending shown** for stress.
5. **One bright button** that says what happens: "Play the load", "Run the intake", with a grey **Reset view** beside it.
6. **The keys** in one soft line: Space plays, arrows step, Shift for bigger steps, R resets, F is full screen.
7. **The answer:** one big serif number with its unit, and under it one line in words that changes with the state: "Holds, with 29% of its strength to spare", "First stage: the hook is rising".
8. **A small chart** of that answer against the slider, with the limit dashed and named on the line, and a dot at the current value.
9. **Four stats,** the next numbers an engineer asks for: safety factor, deflection, moment, weight.

Picker, slider, chart, numbers and 3D all read from one state, so they can never disagree.

## Motion

- The motion comes from the model. If a position was drawn by hand and not calculated, say so on the page.
- Dragging the slider stops the playback.
- Show a useful still first. Play only when asked, or once on load for a mechanism. With reduced motion, never on load.
- Changing a value jumps straight to the new state. No easing between results.

## Honest results

These matter more than the look. A pretty stress plot makes people trust a wrong number.

- **Say what kind of result it is:** hand calc, FEA, motion sim or test. Never call a hand calc FEA, and never paint made-up stress on a model.
- **Model limits get their own card:** how it is held, what is bonded, friction, sharp corners, what is missing from the CAD.
- **Assumed values are named** where they are used: "Spring (not in the CAD, so it's a variable)".
- **Check it a second way** and show it: a hand calc beside the FEA, or a finer mesh beside the coarse one.
- A single red dot on a sharp inside corner is usually the mesh, not the part. Judge by the size of the area over the limit, and say so.
- Past yield a linear result is wrong. Say that in the state line when the slider goes there.

## Building it

- Load three.js **r128** and its `OrbitControls` as plain scripts, then `sim.js`. Later versions drop the plain-script controls. The template loads them from jsdelivr, which works in an artifact too; put the two files beside the page if it has to run offline.
- In an artifact, **Save PNG** needs the `downloads` capability declared. Without it the button stays hidden.
- `TTMSim({ view, name, camera, play, step })` gives the scene, camera, light, resize, buttons, keys, light and dark, and labels. Call `sim.draw()` after any change: it only draws when something changed, so the page does not drain a laptop. It returns `null` when the browser has no 3D, and the numbers must still work then.
- `TTMSim.paint(geometry, values, limit)` colours a mesh by share of the limit. `TTMSim.legend`, `.line`, `.pick` and `.fill` do the scale, the chart, the pickers and the slider fill.
- From CAD: export STEP, mesh it, and keep each moving part its own mesh, placed on its real pivot. Store points as packed numbers in a JSON file beside the page, and load it with "Loading the parts…" and a line for when it fails.
- Keep it under about 300,000 triangles so phones can turn it.
- Never put someone's CAD on a public page without asking them.

## Checklist

- Does the title say the finding?
- Is the 3D part the only colourful thing?
- Can you tell what fails, and where, in three seconds?
- Is the colour scale tied to a real limit, and is that limit named?
- Do the big number, the chart dot and the 3D agree at both ends of the slider?
- Are the model limits on the page?
- Does it work with keys only, on a phone, and in light and dark?
