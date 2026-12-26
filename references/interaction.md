# Interaction

How the parts of a page behave when someone touches them: menus, tabs, sliders, lists, buttons, numbers, toasts, charts. Moves (`moves.md`) are about the subject and give a page its signature. Interaction parts are about the controls and give a page its feel. Every family uses them, each at its own setting.

This file is learned from 97 small interface pieces the user saved, rebuilt frame by frame as reference builds. They sort into 18 patterns. A pattern is one technique with dials. Each find is one setting of those dials. **Learn the pattern, then set the dials for the page in front of you.** Never paste a reference build: open it to check timing or construction, then build the part for this page's content, family and shape.

Every find is written up in the catalog, `references/bencho-catalog/` (one file per pattern, named at the end of each section below). If the private library is present locally, the 33 ready reference builds sit in `references/library/interaction/NN-slug/`, each with `index.html` and `notes.md` (the fitted springs), and every find has a card in `references/library/cards/NN-slug/CARD.md`, with a `build/` folder for the partial rebuilds. The public copy of the skill has no library, and every rule below works with the catalog alone.

## How to use this file

1. Go through the brief part by part and write a short list before building: each part the page has, the pattern it takes from the lookup table at the end, and its setting. A request rarely names a pattern ("a filters button", "show that the payment went through"), so read what the part has to do, not what it is called. Common parts: a split or share takes a value control, a history or feed of past items stacks, a photo or file the app reads shows the reading, an empty list gets a small drawing, a month or view switch gets one travelling highlight, a save or send carries its own working and done. **A calm brief changes the setting, not the count:** "quick, clear, nothing flashy" means each of those parts at its quiet setting, not leaving them out. Plain at the quiet setting still has a value slider for each share, a history that stacks, hover actions on rows and chips tinted by what they point to; they are just short and grey with colour only for state.

**Data flows between parts.** On a page with several parts, what one part learns feeds the others, and the person sees it happen. A photo or file the app reads fills the form it belongs to (amount, date, name land in their fields, each with a short highlight, and stay editable). Adding, paying or ticking something updates every total, count, balance and summary that depends on it, in place. A chip or summary line that mentions an item opens that item. A part that collects data no other part uses is a sign the flow is missing.
2. Read that pattern's section: the job, the technique, the dials, when to skip it.
3. Check the family line. The family sheet decides look and personality, so the same pattern comes out different in Plain and in Bold. A pattern marked "no" for the family is not used, and the section says what to use instead.
4. Ask the persisting-object question below, set the dials, build.
5. Open the pattern's catalog file and pick the closest find as a starting point: its timings, dials and the requests it answers. If the private library is present, open that find's `CARD.md` too, and its reference build or `build/` folder when you are unsure how something is built or timed (reference builds have `notes.md` with fitted spring values). Adapt to the brief and the family; never paste.

**Interaction parts don't count toward the three signature moves** in `method.md`. They are how controls behave, and a page can have many. A pattern used as the page's set piece (a liquid island in a showcase opening, a curved gallery that carries a portfolio) does count, as the set piece.

## The rules under every pattern

These hold in every family. The family sheet wins on palette, type, radii and how much bounce is allowed.

**One object persists.** Before animating any change, ask "what is the one thing here that stays the same thing?" and animate that. A trigger grows into its panel. One highlight slides between tabs. Only the digit that changed rolls. Fading one element out and another in is the last resort. This rule is what makes a page feel built rather than generated, and it is the one most often broken.

**Container first, content second.** On open, the shape moves on its spring and the content fades in 80 to 150ms later, with a 4 to 8px slide or a blur from 6 to 10px down to 0. On close, content leaves first, then the shape collapses. Repeating children stagger 20 to 60ms each, never more than about 400ms in total, and never block input.

**Duration follows size.** Measured across 1,600 motion stretches in the finds:

| What moves | Duration |
| --- | --- |
| Small: hovers, highlights, chips, tooltips (under 100px) | 60 to 150ms |
| Medium: tab pills, row collapses, menus (100 to 400px) | 150 to 300ms |
| Large: pill-to-panel morphs, card expands, sheets (400px and up) | 300 to 450ms |
| Scenes: washes, camera zooms, scan sweeps | 600ms and up, rare |

Exits run faster than entrances (about two thirds). Ambient light is the one exception: it arrives fast and lingers.

**Springs that settle.** Anything that changes position or size moves on a spring with a damping ratio of 0.85 to 1.0 (as CSS-style springs at mass 1, a good middle is stiffness 440, damping 38). Visible overshoot is a reward, kept for a check filling, a badge popping in or satellites landing. Opacity, colour and tiny hovers use ease-out. The common pop curve `cubic-bezier(.34,1.56,.64,1)` overshoots by about 10%: it is a reward curve for a badge or a landing, never for presses, sliders, toggles, tab pills or anything seen often. Use `cubic-bezier(.22,1,.36,1)` there, which settles without overshoot. **Linear is only for things that stand for time or progress:** upload bars, hold rings, countdowns, marquees. Never for something moving between positions.

**Every action has its states.** Press (scale to 0.97 or darken), working (progress inside the control), done (a clear success for 1 to 2s, then reset), undo in place for anything that sends or deletes, and errors explained at the spot that caused them. A confirm dialog is the last resort; undo is better.

**The motion carries the order of importance.** The thing the person touched moves first and most, neighbours make room after. Secondary signals follow the main one: a number counts after its bar lands, a badge recolours after its value settles.

**How often it is seen sets the volume.** This is `shared/craft.md`'s table applied to interaction parts:

| Seen | Setting |
| --- | --- |
| Constantly (a command palette, typing) | No motion |
| Tens of times a day (tabs, list hover) | The quietest setting: the travelling highlight, 150ms morphs, no goo, no glow |
| Now and then (a menu, a toast, a save) | The normal setting from the pattern |
| Rarely (a payment, a first launch, a win) | Room for the loud dials: liquid joins, washes, bursts, overshoot |

**Reduced motion:** every part still works and every value shows its final state. Movement becomes a short fade.

## Family settings at a glance

"Yes" is the pattern as written in the family's own look. "Quiet" is the low setting: no goo, no glass, no glow, shortest durations. "No" means use the named alternative.

Chalk has no column here: it takes the Plain setting, except that the chosen tab or filter is a filled pill that slides.

| Pattern | Cinematic | Editorial | Bold | Luminous | Plain |
| --- | --- | --- | --- | --- | --- |
| 1 Liquid joins | quiet (dark, slow, one per page) | no, use 2 | yes, chunky | yes | no, use 2 |
| 2 Trigger becomes the panel | yes | yes | yes | yes | yes, 150 to 250ms |
| 3 One indicator that travels | yes | yes (an ink underline) | yes | yes | yes |
| 4 Value controls | yes | quiet | yes | yes | yes, no glow |
| 5 Glass | yes, frosted over media | no | no | yes | no |
| 6 Changes in place | yes, thin numbers | quiet (fade, no roll sweep) | yes, with sweep | yes | yes, rarely |
| 7 Rows arrive and leave | yes | yes | yes | yes | yes |
| 8 Stacks and accordions | yes | quiet, paper cards | yes | yes | quiet |
| 9 Moments | quiet, no wash | quiet, a drawn tick | yes, burst | yes | quiet, toast only |
| 10 Machine work made visible | yes | no unless asked | quiet | yes | yes |
| 11 Charts in reading order | yes | quiet, drawn lines | yes | yes, dot charts | yes |
| 12 Money moments | yes | quiet | yes | yes | yes, no glow |
| 13 Buttons that carry the action | yes | quiet | yes | yes | yes |
| 14 Icons that act | quiet | as line drawings | yes | yes | quiet |
| 15 Menus that bloom | quiet, row only | no, use 2 | yes | yes | no, use 2 |
| 16 Bent space and camera | yes, Show only | no | yes, Show only | yes, Show only | no |
| 17 Craft rules | always | always | always | always | always |
| 18 Inline chips by source | yes, deep tints | yes, pale ink tints | quiet | yes | yes |

How each family turns the dials:

- **Cinematic:** dark surfaces, frosted glass over footage and maps, every duration about 1.2 times longer, no overshoot on content. Liquid joins only for one hero control.
- **Editorial:** paper and ink. A travelling highlight is an ink underline that redraws; menus grow from their trigger without blur; success is a drawn tick, not a glow. No glass, no goo, no bloom.
- **Bold:** chunky, quick, physical. Overshoot is allowed on pops and landings, bursts on wins, menus bloom with a bounce. No glass.
- **Luminous:** the home family of most finds. Springs, glass over colour, one glow per screen, liquid joins on a single hero control.
- **Plain:** the quiet setting everywhere. Morphs, travelling highlights, row choreography, undo and the craft rules are all welcome, because they are feedback. No goo, glass, glow, bloom or bent space. Everything finishes within 400ms.

## Shape settings at a glance

| Shape | Leans on | Keeps away from |
| --- | --- | --- |
| Tool (`use/tool.md`) | 2, 3, 4, 6, 7, 13, 17, 18, and 10 and 11 for dashboards | 1, 15, 16, washes |
| Read (`use/read.md`) | 3 (outline rail), 17, 18 | almost everything else |
| Phone app (`use/app.md`) | 2, 3, 4, 6, 7, 8, 9, 12, 13, 15 | 16 inside the app |
| Scroll story, Brand world (`show/stage.md`, `show/world.md`) | 6 (big numbers), 11, 16, 2 for the nav | dense controls; a Use part goes in its own block |
| Stories (`show/stories.md`) | 6, 8, 9, 11 | controls beyond the tap areas |
| App showcase (`show/showcase.md`) | the app's own parts, shown large: 1, 2, 5, 9, 13 as features | new parts drawn only for the showcase |
| Deck (`show/deck.md`) | 6, 11, 16 as camera moves | anything interactive beyond the clicker |

---

## 1. Liquid joins

**Job:** two shapes that are one substance stay connected while they split or merge, so a control that spawns another feels physical.

**Technique:** an SVG goo filter (blur, then a high-contrast alpha threshold with `feColorMatrix`) on a group holding both shapes, or the neck drawn as a path between two circles. The neck thins and snaps on split, pulls in on join. Text and icons sit outside the filter so they stay sharp, and fade in after the shape settles.

**Size it from the content, never from fixed pixels.** Goo built for one label and one height breaks as soon as the words or the size change. So:
- Height comes from CSS. The blur is about 0.11 of the height, the gap between the two shapes about 0.16, the bud is as tall as the pill, and the side padding about 0.42. The neck then looks the same at 36px and at 92px.
- The width is measured from the text, not typed in. Measure the widest thing the shape will ever show (all of "Sync to my phone", "Syncing 38 of 38" and "Synced"), so a running count never makes it jitter, and animate the width on a spring when the label changes.
- Measure again on `document.fonts.ready` and with a `ResizeObserver`, since a late font or a narrower box changes the widths.
- Keep room for the bud inside the box. If the text is still too long, shrink it to about 78%, then end it in "...". Never let it spill out of the shape.
- Give each instance its own filter id, and a filter region of `x="-50%" y="-50%" width="200%" height="200%"` so the blur is never cut flat at the edges. No `overflow: hidden` on the goo layer.

`assets/goo-progress.js` does all of this for the progress pill that buds a stop button (pattern 13). Use it, or copy its measuring, rather than taking the numbers from a reference build: those are measured for one label at one size.

**Dials:** neck thickness (blur and threshold); spring on the moving shape (stiff snap about 350ms, syrupy about 450ms); neck colour (same colour, or a gradient from old hue to new); direction (blob out of a trigger, bud off a side, stretch along a drag, flow between siblings).

**Choose it when** one control spawns or absorbs another, on a consumer or showcase surface, seen now and then. **Skip it when** it would repeat (every row), text would sit inside the goo, or the product is serious and quiet. Use pattern 2 there.

**Carry it over:** a send button that buds a small "schedule" circle on long press; a map pin whose info bubble pulls out of the pin; a cart icon that swallows a product thumbnail; a voice-note button that buds a "cancel" bubble while recording. Two shapes at a time, 300 to 450ms, content after.

**Reference builds:** 13 (pill menu), 19 (button melts into a menu), 25 (tooltip that flows between sidebar items), 35 (island buds a badge), 68 (dock that reshapes), 32 (chip grows a two-option menu), 82 (stop button buds off a progress pill).

Catalog: references/bencho-catalog/g01.md (finds #02, #13, #19, #25, #32, #68)

## 2. Trigger becomes the panel

**Job:** whatever opens from a trigger is the trigger, grown. The eye never loses the thing it pressed. This is the default for "open something".

**Technique:** one box animates width, height and border-radius together on one spring (350 to 450ms, damping 0.85 to 0.95). Old content fades or blurs out first, new content fades in once the box has mostly settled, rows staggered 20 to 40ms. Plain JS: FLIP (measure, invert with a transform, play). React: a shared layout id.

**Dials:** which axis grows first (width then height, or the reverse); the origin corner; the radius path (pill radius to panel radius, by the concentric rule); how content swaps (fade, blur-in, 4 to 8px slide, sideways slide for drill-in levels); which part keeps its place through every size (a number, a title, an avatar).

**Choose it when** a popover, menu, search, detail view, sheet or expanded card belongs to one trigger. **Skip it when** the content has nothing to do with where it was opened (a global command palette just appears) or the target is far across the screen (a long flight looks floaty). A dropdown is this pattern too: a choice list grows from its trigger in the page's own style, never a bare native `<select>` on a laptop (the browser's grey list cannot be styled or animated). Native pickers only on phones.

**Carry it over:** a "Filters" chip that becomes the filter panel; a mini-player pill that becomes the full player; a notification count that becomes the list; an address field that becomes the address picker; a send button that becomes a "Sent, Undo" pill; a heart-rate badge that grows into a card while its number keeps its spot.

**Reference builds:** 64 (send becomes "Sent | Undo"), 39 (one card in three sizes, the number stays put), 04 (lozenge to streak pill), 79 (gallery item to viewer). Partial builds (private cards only): 44, 45, 81, 93 (pill to panel), 14, 42, 47.

Catalog: references/bencho-catalog/g02.md (finds #39, #44, #45, #81, #93)

## 3. One indicator that travels

**Job:** in a set where one item is current, a single highlight moves to it, instead of each item lighting up on its own.

**Technique:** one element (pill, underline, lens, bar, bulge) animates position and size on a short spring (150 to 250ms, it follows the pointer). Item text changes colour or weight at the same time (about 150ms).

**Dials:** shape (pill behind, underline, magnifying lens, bulge in a line, raised cell that grows to show more, coloured bar); follow mode (snaps to items, or tracks the pointer); spring (tight for hover, looser for a playful wobble); width fits the label; exit (fades when the pointer leaves, or stays on the active item).

**Choose it when** tabs, segmented controls, nav, sidebars, list hover, date strips, a table of contents. **Skip it when** several items can be chosen at once (use per-item states, pattern 7) or the items sit far apart in a grid.

**Carry it over:** a monthly or yearly pricing toggle; a sticky table of contents whose line bends at the current heading; a calendar week header where the chosen day grows to show its events; a range picker whose band slides between preset chips while the theme colour follows.

**Reference builds:** 01 (date range that slides between presets). Partial builds (private cards only): 10, 63, 89 (segmented), 28, 76, 93 (row highlight), 96 (day pill), 07 (lens).

Catalog: references/bencho-catalog/g03.md (finds #06, #10, #55, #63, #76, #89, #96)

## 4. Value controls: sliders, wheels and rulers

**Job:** picking a value, where what happens around the thumb tells you what the value means.

**Technique:** ticks or bars near the thumb grow with a Gaussian falloff; the filled part takes a state colour that changes at a threshold; a label rises above the thumb while dragging and sinks after; release snaps to stops on a spring; on wheels each item's scale and opacity follow its distance from the centre (scale 1 to 0.75, opacity 1 to 0.15), edges fade with a mask.

**Dials:** continuous or stepped; what rides the thumb (value pill, label, a face that changes, a glow); what happens at the threshold (colour, text, the whole track floods); magnifier width; wheel shape (straight drum or arc).

**Choose it when** a number, level, time, budget or one item from a long list. **Skip it when** people type exact values often (add an input) or there are fewer than five choices (a segmented control, pattern 3).

**Carry it over:** a tip slider that turns green inside the suggested range; a sleep timer as a ruler; a font weight wheel; a donation slider that unlocks a reward past a mark; a robot-mechanism angle wheel in an engineering tool (Plain: no glow, the drawing next to it moves instead).

**Reference builds:** 51 (model wheel), 48 (hold ring as a time slider), 01 (range knobs). Partial builds (private cards only): 03 (glass slider), 61 (effort slider), 42 (timer ruler), 83 (flag wheel on an arc).

Catalog: references/bencho-catalog/g04.md (finds #01, #33, #36, #42, #51, #61, #83)

## 5. Glass you can see through

**Job:** controls float over something worth seeing, and the glass shows it.

**Technique:** frosted glass is a backdrop blur of 12 to 20px with a translucent fill and a 1px light border. Refractive glass bends the backdrop near its edges with an SVG displacement map, magnifies slightly in the centre, and adds a rim highlight on the top edge and a soft caustic shadow. Refraction answers motion: the track bulges under a handle, the glass takes the colour of what slides under it.

**Dials:** blur against refraction; magnification (text under a lens about 1.25x); rim strength and tint; jelly squash on resize; what is behind (photo, gradient, coloured interface, text).

**Choose it when** controls float over photos, maps, footage or colour; frosted for panels with text, refractive only for one small focal control (a lens, a knob, a nav pill). **Skip it when** the backdrop is blank (glass shows nothing), the panel is text-heavy (frosted, never refractive), or the family says no.

**Carry it over:** a camera app's shutter row; a map's floating search bar; a photo viewer's bottom toolbar; a video scrubber knob that refracts the frame; a ticket of glass over a coloured ticket.

**Reference builds:** 58 (quick actions over a blurred page), 71 (glass slider of spheres), 86 (views popover). Partial builds (private cards only): 03, 07, 44, 70, 90.

Catalog: references/bencho-catalog/g05.md (finds #03, #07, #70, #90)

## 6. Numbers and words that change in place

**Job:** only the part that changed moves, so the eye goes straight to the change.

**Technique:** digits roll one by one (old slides up and fades, new comes from below, 20 to 40ms per digit, 300 to 350ms in all), sometimes with a short scramble before landing. Words swap with a vertical slide or a blur cross-fade. The container's width animates to the new content so nothing jumps. Always `font-variant-numeric: tabular-nums`.

**Dials:** roll, fade or scramble; direction (up for more, down for less); blur during the change; a colour change at the same moment when it means something (the amount turns green, the unassigned value turns red).

**Choose it when** counters, totals, timers, prices, status words, live stats the person is watching. **Skip it when** the value changes many times a second (just update it) or nobody needs to notice.

**Carry it over:** a cart total that rolls when quantity changes; "3 tasks left"; a score in a match tracker; a status word that slides from "Queued" to "Running"; a headline word that cycles through uses with its own inline icon.

**Reference builds:** 04 (streak count), 09 (discount lands in the total), 20 (tabular numbers), 39 (BPM), 80 (LED timer). Partial builds (private cards only): 22, 63, 21.

Catalog: references/bencho-catalog/g06.md (finds #04, #11)

## 7. Rows that arrive, leave and reorder

**Job:** a list that changes while someone watches never pops.

**Technique:** insert: height grows from 0 while the row fades and slides 4 to 8px (200 to 250ms), neighbours move with layout animation. Remove: content swaps to an undo state or fades, then height collapses (about 250ms), rows below slide up, counts roll. Reorder: rows move to their new slots, a short tint marks the moved row. Drag: lift (scale 1.03, bigger shadow), tilt with velocity (4 to 6 degrees), a placeholder keeps the slot, the target opens a gap.

**Dials:** delete flow (inline undo bar, swipe with full-width commit, hover icons); completion flow (strike-through draws, pause, the row leaves for another tab whose count goes up); selection (chips gathered from rows); dividers hide next to a hovered row.

**Choose it when** any list that changes in view. **Skip it when** the list is huge (animate only rows in view) or a bulk change hits dozens of rows (animate the summary).

**Carry it over:** a shopping list where ticked items slide to "Got it"; a roster where a removed member folds away with Undo; a playlist where dragged songs tilt; attachments in a composer that slide in as chips and show upload progress; a quoted message that lifts out of the thread into the reply box.

**Reference builds:** 41 (upload chips in a composer), 77 (quote a message into the reply). Partial builds (private cards only): 15 (kanban drag), 16, 78 (swipe to trash), 89 (todo motion), 34.

Catalog: references/bencho-catalog/g07.md (finds #15, #34, #41, #43, #75, #77, #78, #91)

## 8. Stacks, fans and accordions

**Job:** several things share one spot; the edges show there are more, and the open one lifts out.

**Technique:** cards behind peek about 6px, at scale 0.95 to 0.97, maybe rotated 1 to 2 degrees. The top card leaves with slide, rotate and fade together, the next scales up into place. Fans spread on an arc (-20 to +20 degrees), each card on its own spring so trailing ones lag. Accordions lift the open item into its own card with gaps above and below and a faint glow or border; the previous one folds back.

**Dials:** peek depth and rotation; exit direction and blur; fan radius and spread; how the open item is set apart (gap, glow colour, border lift).

**Choose it when** one-at-a-time content (digests, receipts, notifications), a group grabbed together, FAQs and settings, a folder preview. **Skip it when** people need to compare items side by side (a grid) or there is only one item.

**Carry it over:** a flashcard deck; a pile of unread messages; saved recipes; a pricing FAQ; a project card that fans out its files on hover.

**Reference builds:** 97 (glow accordion), 79 (remix gallery). Partial builds (private cards only): 14 (trip cards), 40 (event fan), 49 (toast stack).

Catalog: references/bencho-catalog/g08.md (finds #05, #14, #30, #40, #46, #74, #79, #84, #97)

## 9. Moments: toasts, island messages and washes

**Job:** something happened, so the page marks it briefly and gets out of the way.

**Technique:** toasts stack collapsed (scale 0.95, small offset) and spread into a list with 8px gaps on hover. An island grows into a message and gives one glow in the status colour (about 600ms). Big events get an ambient wash: a huge blurred gradient that arrives fast (about 300ms), drifts, and leaves slowly (about 1s). Processing blurs the content behind a drifting glow with a status line that changes every 1.5s, then the result un-blurs into place. Particles can carry a value from one place to another.

**Dials:** weight (toast, island message, ambient wash, full processing scene); glow colour is the meaning (blue info, green success, violet working, red alert); time on screen; a tiny illustration per toast.

**Choose it when** money moved, a teammate joined, a long task finished, something needs approval. **Skip it when** the event is routine and frequent, or it is an error that needs action (keep it on the thing that failed).

**Carry it over:** "Order placed" in a food app with a warm glow; "Backup complete" as an island; a class sign-up confirmation; a stack of build results in a dev tool.

**Reference builds:** 35 (island message), 09 (coupon dust flows to the total), 64 (delivered state). Partial builds (private cards only): 49 (toasts), 21 (money sent), 57 (receipt scan), 66 (page glows).

Catalog: references/bencho-catalog/g09.md (finds #35, #49, #60, #66, #67)

## 10. Machine work made visible

**Job:** long work by an agent, an import or a build is readable in a small space, and the person can step in.

**Technique:** a header with the name, a running cost or count (tabular, rolling) and a status badge (Running blue, Needs you orange, Finished green); a "current step" line that slides up into a list of finished steps with their times; a segmented progress bar, one segment per step or source; a meter of thin ticks coloured by source with chips naming them; live flows on paths whose density shows share; a queue that reorders with layout animation; approval rows with the exact command in a mono chip and clear Allow and Decline with keyboard hints; a collapsed pill that grows into the full view (pattern 2).

**Dials:** density (pill, compact card, full panel); what is metered (steps, items, cost, time, sources); colour map (one hue per source, status colours for state); character (a neutral panel, or a small face that blinks while it works).

**Choose it when** anything long-running and autonomous, especially when the person may need to approve. **Skip it when** the task is instant, or the person cannot act on the detail.

**Carry it over:** a photo-library import panel; "Your report is generating"; a home routine running; a scouting-data sync from several tablets, each a colour.

**Reference builds:** 88 (model router with flows), 41 (uploads in progress). Partial builds (private cards only): 22 (agent monitor), 37 (agent blob), 49.

Catalog: references/bencho-catalog/g10.md (finds #22, #26, #37, #38, #54, #88)

## 11. Charts that build in reading order

**Job:** a chart arrives in the order you should read it, and interaction moves a highlight, not the chart.

**Technique:** the frame fades in, the headline number counts up, then the marks: bars grow from the baseline 30ms apart, lines draw left to right, heatmap cells appear on a diagonal 20ms apart, ring wedges sweep. Hover slides a band between columns with the tooltip value rolling, extends a wedge, or dims everything but the hovered series. New data morphs marks to new values (about 400ms) instead of redrawing.

**Dials:** entry order and stagger; highlight style (band, extended mark, dimming); palette (3 to 5 hues, one per series, the rest grey); headline number size against the chart.

**Choose it when** dashboards, summaries, usage meters, money breakdowns, recap stories. **Skip it when** live data redraws constantly (tween values only) or precise reading matters more than the impression (add the numbers).

**Carry it over:** a weekly fitness summary; a team's match-by-match points; an electricity meter with a budget line that turns the fill orange past it; a split of costs between flatmates.

**Reference builds:** 24 (chart kit), 87 (dashboard cards), 88 (flows). Partial builds (private cards only): 10 (split bar).

Chart types and the numbers behind them: `references/charts.md`.

Catalog: references/bencho-catalog/g11.md (finds #24, #27, #87)

## 12. Money moments

**Job:** high-stakes actions are deliberate, and their results are obvious.

**Technique:** a sentence builder where each value word opens its own picker and only the edited word changes; a confirm view with an inner panel of label and value rows and one big amount; a deliberate gesture to commit (swipe or hold); processing as a calm glow over blurred content; success as the amount turning green with a single Done; a discount that visibly travels into the total and makes it roll; a scanned receipt that morphs into a structured card; a split bar that turns the value red when it doesn't add up.

**Dials:** commit gesture (button, hold, swipe); processing style; success style (green amount, a card rising with a tilt, a check and a line).

**Choose it when** payments, transfers, top-ups, checkouts, splitting costs, expense capture. **Skip it when** the action is trivial and reversible (never make someone hold to save a draft).

**Carry it over:** a school trip payment; paying back a friend; a subscription upgrade; a donation; a checkout where the promo code dissolves into the total.

**Reference builds:** 09 (coupon dissolve). Partial builds (private cards only): 10, 18 (swipe to deposit), 21 (transfer), 57 (receipt scan), 90 (tickets), 96 (bills by day).

Catalog: references/bencho-catalog/g12.md (finds #09, #12, #18, #21, #57)

## 13. Buttons that carry the whole action

**Job:** the button itself shows press, progress, success and undo, so the eyes never leave it.

**Technique:** press darkens and scales to about 0.98. Progress lives inside: a fill sweeping the pill (linear), a wave through the label's letters (about 60ms apart), a ring drawn around the icon (linear over the hold or the undo window). A second action buds off the button (stop, undo). Success swaps label and icon for 1 to 2s, then resets. The width animates to fit each label. For a progress pill with a stop button, start from `assets/goo-progress.js`, which sizes itself from its text and height (see the sizing rules in pattern 1). A reward burst can be randomised so it never repeats.

**Dials:** progress style (fill, ring, wave, dots); the undo window and how it shows; width animation; reset delay.

**Choose it when** save, send, deploy, publish, update, like, anything that takes time or can be undone. **Skip it when** the action is instant and silent (a toggle).

**Carry it over:** a Send button with a 10s undo ring; Publish that shows progress and then "Live"; "Mark all read" with undo; Apply coupon; hold to skip an episode.

**Reference builds:** 64 (send and undo), 73 (wave through the letters), 82 (progress pill), 48 (hold ring), 29 (press states). Partial builds (private cards only): 92 (heart burst), 18.

Catalog: references/bencho-catalog/g13.md (finds #48, #64, #73, #82, #92)

## 14. Icons that act

**Job:** an icon acts out its meaning once, when hovered or when its state changes.

**Technique:** line icons (1.5 to 2px, round caps) play a short literal action: a page flips, a globe turns, an arrow lifts, a folder opens. Status icons become tiny live diagrams (a test grid filling, pipeline dots advancing). LED dot grids sweep a band of light for a timer. 300 to 500ms on hover; loops of 1 to 2s offset so neighbours never sync.

**Dials:** trigger (hover, state change, idle loop while working); how literal; drawing with `stroke-dashoffset`, transforms, or frame swaps.

**Choose it when** nav icons, file icons, empty states, status glyphs. **Skip it when** many icons are visible and would all move (animate the hovered one only).

**Carry it over:** a settings gear that turns a few degrees; a battery icon that fills while charging; a calendar icon whose page flips at midnight; a wrench that turns once when a fix is applied.

**Reference builds:** 08 (icon set that acts), 80 (LED timer). Partial builds (private cards only): 28, 49, 63, 92.

Catalog: references/bencho-catalog/g14.md (finds #08, #28, #59, #80)

## 15. Menus that bloom from a point

**Job:** a few quick actions spring out of one trigger.

**Technique:** options fly out along a ring, cross or arc, each a beat after the last (40 to 60ms), arriving blurred and scaled and settling on a spring, while the trigger icon turns from + to x (45 degrees). Alternatives can slide out from behind the button. Large action cards can rise from below while the page behind blurs and washes out. Closing reverses, faster (about 300ms), in reverse order.

**Dials:** geometry (ring, cross, arc, row); stagger and direction; blur and scale on entry; what happens behind (blur and wash, dim, nothing).

**Choose it when** 3 to 8 quick actions or modes from one trigger, on touch or creative tools. **Skip it when** more than eight options, or labels longer than a word (a menu panel, pattern 2).

**Carry it over:** a camera mode switcher; "New" in a notes app (note, list, voice, photo); a reaction picker; a brush picker in a drawing tool.

**Reference builds:** 29 (radial stagger), 58 (action cards rise over a blurred page). Partial builds (private cards only): 02, 47, 40, 70.

Catalog: references/bencho-catalog/g15.md (finds #29, #31, #47, #58)

## 16. Bent space and camera moves

**Job:** a strip or plane is shaped by position, or the view moves through space, so a gallery or a preview feels physical.

**Technique:** a transform follows position: scaleY grows with distance from the centre (pinch and flare), rotation and scale follow y (a ribbon), size follows x (spheres squash at the edges). A perspective tilt shows another view (a seat map tilts to the view from your seats). Cards tilt under the finger with a moving highlight (up to 10 degrees). A camera zooms into the active area and back (600 to 700ms, ease-in-out).

**Dials:** the position-to-transform function and its strength; perspective (about 600px); tilt limit and highlight; zoom amount and timing.

**Choose it when** galleries, showcases, hero sections, a card or ticket reveal, a preview of a real space. **Skip it when** the content must be read or edited, or on dense app screens. Show pages and showcases only, plus a seat or floor preview inside an app.

**Carry it over:** a portfolio carousel that bends at its edges; a ticket that tilts on reveal; product colours on a curved shelf; a floor plan that tilts into 3D; a deck camera that zooms into one chart.

**Reference builds:** 52 (bending reel), 71 (sphere slider), 56 (seat map that tilts to 3D).

Catalog: references/bencho-catalog/g16.md (finds #50, #52, #56, #71, #95)

## 17. Craft rules

These are rules, not components, and they apply to every page in every family. Run down the list on every build.

- **Concentric corners:** inner radius = outer radius minus the gap (a border counts as gap). A pill inside a pill keeps radius = height / 2. A morph animates the radius with the size so corners never clip.
- **Tabular numbers** on anything that changes, ticks or sits in a column.
- **Hover hides the neighbouring dividers,** so a hovered row reads as one block.
- **Text selection done properly** where people edit text: caret, handles, a loupe, an edit menu that appears after release.
- **No dead buttons:** a button that can't act yet stays live and, when pressed, points to what is blocking it at the spot. (The skill's ban on disabled buttons, made helpful.)
- **Fading edges** with a mask where a strip continues off-screen (rulers, wheels, week strips, chip rows).
- **One highlight that slides** between rows instead of each row lighting up (pattern 3).
- **Undo instead of "Are you sure?".**
- **Counts update** when the list under them changes, and they roll (pattern 6).
- **Multi-select** gathers a floating action pill and group chips; toolbar options toggled off go dashed, not missing.

**Reference builds:** 20 (tabular numbers), 62 (caret, handles and edit menu), 65 (tab groups, multi-select), 86 (toggling what a toolbar shows).

Catalog: references/bencho-catalog/g17.md (finds #17, #20, #53, #62, #69, #86)

## 18. Inline chips coloured by source

**Job:** an entity mentioned in text becomes a chip that stays part of the sentence, coloured by where it came from.

**Technique:** an inline `span` with a tint of the source's colour, the source's small icon at the start, padding about 2px 6px, radius 6 to 7px, `box-decoration-break: clone` so a chip that wraps gets rounded ends on each line. Text colour stays the body colour, so the sentence reads as one. On dark, deep tints at about 10 to 15% lightness; on light, pale tints at 92 to 96% with darker text in the same hue.

**Dials:** tint lightness; icon (logo, type icon, avatar, dot); interaction (none, hover outline, opens the source, remove x, drag).

**Choose it when** AI answers that cite where facts came from, mentions of people, files, tickets or events inside messages, search filters as tokens, and fields that collect people, emails or tags as chips (an invite, a To line, a reviewers picker), where each chip can later join the list it was added to. **Skip it when** every other word would be a chip (one to three per paragraph) or there is only one source (then colour says nothing; use plain links).

**Carry it over:** a meeting summary with people, docs and tickets in their own colours; a search bar where filters become tokens; a recipe where ingredients you have are tinted green; a match report where each scout's note is chipped by who wrote it.

**Reference builds:** 65 (tab group chips), 41 (attachment chips). Partial builds (private cards only): 16 (reviewer chips).

Catalog: references/bencho-catalog/g18.md (finds #16, #23, #65, #72, #85, #94)

---

## Lookup: what the request needs, and where to start

| The part has to... | Start with |
| --- | --- |
| Open a menu, popover, search, detail view or expand a card | 2 (1 if playful and rare, 15 for a few quick actions) |
| Show which tab, section, day or row is current | 3 |
| Let someone pick a number, level, time or one item from many | 4 |
| Float controls over photos, maps or footage | 5 |
| Show a counter, price, timer or status word changing | 6 |
| Add, remove, complete or reorder items | 7 |
| Hold several things in one spot, or open one of many (FAQ) | 8 |
| Show that something happened | 9 |
| Show what an agent, import or build is doing | 10 |
| Summarise numbers | 11 |
| Take money, move money or split costs | 12 |
| Save, send, publish, like, confirm | 13 |
| Make icons, empty states or status glyphs feel alive | 14 |
| Present a gallery, a hero object or a real space | 16 |
| Mention people, files or sources inside text, or collect them as chips in a field (recipients, invitees, reviewers, tags) | 18 (with 7 for chips arriving and leaving) |
| Anything | 17 |

## Checks for the judge step

1. For each changing part: which object persists, and is that the thing that moves?
2. Container first, content after; reversed on close; stagger 20 to 60ms?
3. Durations by size, springs that settle, linear only for time and progress, exits faster?
4. Press, working, done, undo and error covered on every action that needs them?
5. Every pattern used is allowed by the family table, at the family's setting?
6. Frequent controls on the quiet setting; loud dials only on rare moments?
7. Craft rules applied?
8. Nothing pasted: content, layout and labels belong to this page, not to a reference build?
9. Walk the part list from step 1 of "How to use this file": does every part have its pattern, built and working? A part that ended up as a plain list, a plain input or a bare native control is a dropped pattern.
10. Does data flow: does reading a file fill fields, does every action update the totals and summaries that depend on it, do mentions open what they mention?
11. Colour has a job: owed and owing, over and under, done and waiting read by colour; bars, meters and chips carry state, identity or source, never colour for its own sake.
