# Swerve drive calculator: why it stays plain

An FRC robotics calculator: pick a motor and a gear ratio, see the robot's top speed and how it changes. **Use page, tool shape, Plain family.** It is here to show the family that the other families must not overrun.

## The direction, in one line

The answer is the biggest thing on the screen; everything else is a quiet control or a plain chart.

## Choices and reasons

| Choice | Why |
| --- | --- |
| Grey interface, colour only in the chart lines | Students come back to it between matches. Nothing should compete with the number. |
| Inputs on the left, the answer and chart on the right; stacked on phones | The classic tool layout: change something on the left, see it on the right. |
| A serif only for the big answer | One voice moment, so the result reads as a result and not as another label. |
| Motion only as feedback (under 300ms) | The chart and number update as you change a field, with no entrance animation. |
| Assumptions written out under the answer | A tool for engineers says what it assumed. |

## What it does not do

No glows, glass, edges, stickers, script, parallax or loaders (`families/plain.md`). A physics lesson or an FRC tool stays Plain even when another family would look more exciting, because the person came to get an answer.

## Carrying it to another subject

- A mortgage calculator, a unit converter, a robot arm reach tool, a recipe scaler: the same layout, the same quiet.
