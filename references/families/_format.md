# Writing a family sheet

Every family sheet has the same sections in the same order, so a new family made with `extract.md` slots in next to the others. Keep it under about 200 lines: short rules, real values, and a reason for each choice.

```
# <Name>

One paragraph: the feel, and the kind of subject it serves.

## References
Two to four, each with one line on what it teaches. Measured values go in the sections below.

## When to choose it
Subjects and audiences it fits, and two or three it does not fit, with the family to use instead.

## Palette
How colour is used here (where it lives, how much), then a starting set of values for light and dark,
and how to build a palette for a new subject in this family.

## Type
The roles (what speaks, what works, what marks), sizes and line heights, case rules,
and at least three free font pairings with the kind of subject each suits.

## Shape and material
Radii, edges, borders, surfaces, textures, drawings, objects.

## Light
Glows, gradients, shadows, glass, and where the light comes from.

## Motion
Personality, durations, curves, springs, what triggers motion, what loops (if anything).

## Buttons and controls
What the main action looks like, the second action, selection, inputs.

## Moves
The moves from `moves.md` this family uses, and the ones it never uses.

## Allowed here
Exceptions to the general rules that this family is allowed, each with the reason.

## Avoid
What breaks the family.

## Use pages in this family
How a tool, app or reading page looks here.

## Show pages in this family
How a brand page, story or showcase looks here.

## Examples
The worked demos in `examples/` and what each shows.

## Checklist
Six to ten yes or no questions the judge step asks of every page in this family.
```

Then add a CSS file at `assets/families/<name>.css` that sets the token values and any family-only component looks, starting from a copy of the closest family's file.
