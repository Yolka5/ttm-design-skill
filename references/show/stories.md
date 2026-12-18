# Stories

For pages told one idea per screen, tapped or swiped: a year in review, a recap after a game or a season, a product's onboarding told as screens, a report that people will screenshot and share. The visitor moves at their own pace, and every screen is a thing worth keeping.

Worked example: `examples/library-year/` (Bold). Start from `assets/templates/stories.html`. The engine is `.m-stories` in `assets/moves/moves.css` and `moves.js`.

## Where the taste comes from

- **The chess recap** (Bold, friendly): a dark base glowing into one colour per screen, a big number that rolls up while a light sweeps across it, the background colour following the number, rows that arrive one by one, a badge with sparkles.
- **App onboarding stories:** progress bars along the top, tap the right side to go on and the left to go back, hold to pause.

Take the rhythm (one fact, one picture, one reaction per screen) and the controls people already know. Leave behind confetti storms, sound that plays by itself and screens that advance before anyone could read them.

## The shape

1. **Frame.** On a phone the stories fill the screen. On a desktop they sit in a phone-shaped frame in the middle of the window, and the room around the frame takes each screen's colour. Arrows sit beside the frame; arrow keys work everywhere.
2. **Bars.** One bar per screen across the top, filling with time when the stories play by themselves (`data-auto`, 6 to 7 seconds), or at once when the visitor taps.
3. **Screen one: who and what.** The person's name and the period, over a picture of the place. One line in the family's hand, one quiet sentence, and a hint to tap.
4. **Three to eight fact screens.** One fact each. The number is the biggest thing on the screen. Under it, what it means in words, and a reaction line in the hand. Then the fact made physical: a shelf of spines, a stack of photos, a calendar of dots, a drawn object, rows that grow.
5. **A rank or badge screen.** Where the person stands, with two or three sticker tags.
6. **The last screen.** Thanks, a share action and "watch it again". Real actions, not decoration.

## Rules

- **One idea per screen.** If a screen needs two numbers, it is two screens.
- **The number is real.** It comes from the person's data. In a demo, say plainly that it is sample data.
- **Every screen's colour means something.** Choose a mood per subject (gold for totals, a warm colour for growth, a cool one for places, violet for time) and keep it for the whole set. Bold's story moods are in `families/bold.md`; Luminous uses its glow sets.
- **Text sits low,** above the thumb, and the top 60px stay free for the bars and the name.
- **Reading time first.** Auto-advance waits long enough to read the screen twice. Holding pauses. Reduced motion stops auto-advance and shows every number at its final value.
- **Controls people know:** tap right for next, left for back, hold to pause, arrows and space on a keyboard, and visible arrows beside the frame on a desktop.
- **Moves replay per screen.** Counting, drawing and popping run each time a screen arrives, not once per page. `moves.js` does this for anything inside `.m-story`.
- **Numbers, stacks and moments** come from `interaction.md` patterns 6, 8, 9 and 11: the screen's number rolls on arrival, a stack of cards gives one up per tap, a win gets one moment.

## Families

| Family | How the stories look |
| --- | --- |
| Bold | A dark base glowing into one saturated colour per screen, a heavy friendly display, a script reaction line, stickers. |
| Luminous | Soft glow fields per screen, glass cards with the facts, springy pops, thin rounded type. |
| Editorial | Paper screens, one serif fact per screen, a hand mark on the number, a line drawing. |
| Cinematic | Full-bleed footage per screen, a statement in light type, no stickers. Suits a season recap for a team or a vehicle's year. |
| Plain | Rarely. A plain report becomes a Read page instead. |

## Checklist

- Can the whole set be understood with the sound off, at the visitor's own pace?
- Does every screen have exactly one fact, and is it the biggest thing on it?
- Is each fact also shown as something physical or drawn?
- Do tap zones, keys, hold to pause and the desktop arrows all work?
- Is the last screen a real share and replay, not a dead end?
