---
name: ttm-design
description: A complete web design system for building pages, sites, phone apps, decks and small interactive tools that look designed rather than generated. It asks a few questions, then decides the job (a Use page people work with or read, or a Show page that makes an impression), the family (Cinematic, Editorial, Bold, Luminous, Plain or Chalk, or a new one learned from references) and a direction drawn from the subject. Use this skill whenever the user asks to build, design, restyle or improve anything visual for the web, including brand websites, landing, product and launch pages, phone app screens, year-in-review stories, presentations and slide decks, sections of an existing site, articles, lessons, dashboards, forms, sign-in screens, settings, HTML artifacts, calculators, charts, 3D CAD viewers, stress and FEA results and small engineering or FRC tools, and when the user shares sites, screenshots or videos they like and wants that style, even if they never mention design.
---

# TTM-Design

A design system that works like a designer: it finds out what the page is for, chooses a look that suits the subject, and builds that look from the subject's own material, so a page for an egg brand and a page for a telescope never come out the same.

The feel underneath every family is **calm until it matters**. Most AI-made pages fail by making everything loud at once. Each family is loud in its own way and in its own places, and quiet everywhere else.

## The order of decisions

1. **Brief.** Read `references/brief.md` and do what it says: take in everything the user gave, ask one round of questions, and play back what you will make. Every job, small ones included.
2. **Job: Use or Show.** This decides the structure: how dense, what leads, how the page moves through its content, how much motion. See below.
3. **Family.** This decides the look: palette, type, shapes, material, light and motion personality. Read the one family file you choose in `references/families/`. See below.
4. **Direction.** For Show pages, phone apps and dashboards, read `references/method.md` and write the five-line direction before any code. On Use pages the set piece line is "none": the content leads. Small forms and calculators can skip this step. This step is what keeps pages from looking like templates.
5. **Build** from the family's kit, the moves library (`references/moves.md`) and the interaction library (`references/interaction.md`). Moves give the page its signature; interaction parts decide how every control behaves: menus, tabs, sliders, lists, buttons, numbers, toasts and charts. Read the interaction patterns for the parts the page has, at the setting the family table gives. When a part matches a pattern, open that pattern's catalog file (`references/bencho-catalog/gNN.md`, named at the end of its section) and pick the closest find as a starting point. If the private library is present locally (see the file map), also open that find's `CARD.md` and, if it has one, its reference build or its `build/` folder. Adapt it to the brief and the family; never paste. For any chart, also read `references/charts.md`.
6. **Judge.** Read `references/judge.md`. Check, screenshot, look at scroll and motion frames, score against the family's checklist, fix, look again.

When the user brings sites, screenshots or videos and wants that style, or the subject fits none of the families, read `references/extract.md` first. It turns references into a family sheet or a brand sheet that the rest of the steps then use.

## Job: Use or Show

| | Use | Show |
| --- | --- | --- |
| Job | Get something done or understood | Make an impression: trust, desire, presence |
| Examples | Calculators, dashboards, settings, forms, sign-in, phone apps, docs, articles, lessons, news | Brand and company sites, product and launch pages, portfolios, app showcases, year-in-review stories, presentations |
| Visitor | Comes back, or stays to work or read | Arrives once and decides fast |
| Success | Clear, correct, quick | Remembered, felt before it is read |
| Leads with | The answer, the data or the text | One strong image, video, object or headline |
| Motion | Feedback and continuity: things respond and flow into each other | Story: scroll-tied reveals, sheets, set pieces |
| Read | `references/use/` | `references/show/` |

Signs it is **Show**: a company, product or person is the subject; the user talks about how it should feel; there are renders, photos or video; it is the front door of a site. Signs it is **Use**: there are inputs, data or a lot of text; people will return to it; it answers a question.

Tie-breakers. A presentation given to a room is Show, deck shape, even when it teaches; the same material read alone is a Read page. If the page has inputs or data to work with, it is Use, even when it belongs to a brand. If its main job is to be looked at once, it is Show, even when it carries some text. Ask only when neither settles it.

### Shapes

| Use | File | When |
| --- | --- | --- |
| Tool | `use/tool.md` | Anything operated: settings, forms, dashboards, calculators, sims |
| 3D engineering | `use/sim3d.md`, after `use/tool.md` | CAD viewers, moving mechanisms, load, stress and FEA results. The standard look for robotics |
| Read | `use/read.md` | Articles, docs, explainers, lessons, news |
| Phone app | `use/app.md` | App screens for a phone: tab bar, cards, sheets, onboarding |

| Show | File | When |
| --- | --- | --- |
| Scroll story | `show/stage.md` | A brand or product told in a sequence of big screens |
| Brand world | `show/world.md` | The product's material runs through every section (packaging, food, consumer brands) |
| Stories | `show/stories.md` | One idea per screen, tapped or swiped: recaps, year in review, onboarding stories |
| App showcase | `show/showcase.md` | Presenting an app: phones on colour fields, cards floating off them |
| Deck | `show/deck.md` | A talk clicked through in front of a room: one world, slides as camera stops, things that carry over |

Show pages also read `show/art-direction.md`, `show/brand.md` and `show/motion.md`. Read your side's files and `references/shared/`. Do not read the other side's files.

State the job and shape in one line, and mark it: `<html data-kind="use">` or `<html data-kind="show">`.

## Family

The family is the look. Any job can take any family: a dashboard can be Cinematic, a brand site can be Luminous.

| Family | Feel | Fits | Read |
| --- | --- | --- | --- |
| **Cinematic** | Heavy, confident, media-led. Dark grounds, glass over pictures, slow weighty motion | Machines, vehicles, places, engineering, defence, energy, film | `families/cinematic.md` |
| **Editorial** | Crafted and human. Paper and ink, a speaking serif, hand-drawn marks and line drawings | Writing, books, culture, magazines, studios, ideas, schools | `families/editorial.md` |
| **Bold** | Loud, funny and physical. Saturated colour, big display type with a script on top, objects that drop and pop | Food and drink, kids, games, sport, celebrations, consumer products | `families/bold.md` |
| **Luminous** | Soft, bright and modern. Colour glowing inside cards, frosted glass, springy touch | Health, money, assistants, wellbeing, phones, consumer apps | `families/luminous.md` |
| **Plain** | Quiet and exact. Grey interface, colour only in content, motion only as feedback | Work tools, settings, admin, calculators, docs | `families/plain.md` |
| **Chalk** | Calm, warm and clever. Warm black, speaking serif, flat colour stages, thick hand-drawn drawings, a day told by the scroll | AI and software products, developer platforms, research labs, services that take work off a desk | `families/chalk.md` |

How to choose:

- **Tools that compute or teach are Plain.** Calculators, engineering and FRC tools, lessons and physics explainers stay Plain, even when the user asks for it to "look cool" and even when the subject is a machine. Cinematic's "engineering" means Show pages and monitoring dashboards, not calculators. Make a Plain tool exciting with its content: a live, to-scale drawing of the mechanism that moves with the inputs, a huge answer, a chart that tells the story (`use/tool.md`).
- **CAD, 3D and stress pages have one fixed look.** For robotics parts and mechanisms, follow `use/sim3d.md` and start from `assets/templates/sim3d.html` instead of inventing a layout.
- **The subject and audience first.** Who is it for and what do they feel about the subject? Breakfast eggs for families want Bold; a blood test wants Luminous; a heavy machine wants Cinematic.
- **The user's references second.** If they showed sites they love, match the family of those sites.
- **When two fit,** pick the one that makes the subject more itself, and offer the other as an alternative in the playback.
- **New projects with a brand:** show the same opening screen in two or three families and let the user pick. Keep that choice for the project.
- **A brand's own identity wins.** Its colours, fonts and voice go into the family's structure. See `show/brand.md`.

Mark it: `<html data-kind="show" data-family="bold">`.

**Two families in one project** is fine: one main family for the brand, and one for the app side, like a Bold site with a Luminous app. One page always keeps one family. A Use part on a Show page keeps the page's family and takes Use structure.

**None fits?** Write a new family sheet with `references/extract.md` and `families/_format.md`, then carry on.

## Never mix structure

The job decides structure, so these hold in every family:

- **A Use page never gets:** sheet stacks, scroll-pinned story beats, letter-by-letter headline reveals, smooth wheel scrolling, a loader before the content, or full-bleed hero media that pushes the work below the fold.
- **A Show page never gets:** dense data rows, tabs or segmented pickers as the main content, stat-tile dashboards, status banners, or a narrow article column for the main story.
- **When a Show page needs a Use part,** like a spec table, an order form or a calculator, give it its own page or a clearly separate block after the story, built by the Use rules in the same family. Mark that block's section with `data-use-part` so `check.py` holds it to Use rules (quiet controls, short transitions) while the rest of the page is checked as Show. A single field and button at the end, like an email sign-up, can stay on the Show page.

## Every pattern is optional

The families and moves came from specific pages where they worked. They show what good looks like. They are not a checklist.

Use a move only when the content calls for it, and treat a calm page as a good result. Before adding one, ask what it does for the visitor. If the answer is "it looks cool" and they will see it often, leave it out. A page gets at most three signature moves and one set piece. Interaction parts (`references/interaction.md`) don't count toward the three, but they follow the same test: each one is set by how often it is seen, quieter the more often.

## Decisions for every family

- **Sizes come from the steps.** Space, font size and timing use the tokens, never one-off values.
- **One object persists.** When something changes, the thing that stays the same thing is what moves: a trigger grows into its panel, one highlight slides between tabs, only the changed digit rolls. Fading one thing out and another in is the last resort. See `references/interaction.md`.
- **Motion is tied to the visitor.** It follows a press, a drag or the scroll position and stops when they stop. Ambient loops are allowed only on small details inside a drawing or a glow, slow and quiet, like steam over a cup.
- **One main action per view,** and it is the brightest thing in that view.
- **Contrast always passes:** 4.5:1 for body text, 3:1 for large text, checked on the brightest part of any picture or glow behind it.
- **Reduced motion is respected:** with it on, the page still reads top to bottom and every number shows its final value.
- **Real content.** Real numbers from the user or a source, never invented specs. Real pictures, found or made with `references/shared/images.md`, never empty gradient placeholders.

## Banned in every family

These read as AI-generated, because they are decoration pretending to be information. No family overrides them.

- Em dashes. Use a comma, a colon or a new sentence.
- Small titles above headings, like "PLATFORM RATIONALE" or "RUNWAY AT CURRENT BURN". Start with the heading. A label inside a card that names the card's number is fine in sentence case, like "Runway at current burn", in normal type.
- Spaced-out mono labels and fake technical readouts, like "TRACK LOCK" or map coordinates used as decoration.
- Tiny numbered labels, unless the order really matters.
- Highlight blocks behind heading words, whether solid, white or gradient. Hand-drawn underlines, circles and arrows are a different thing and are allowed where the family says so.
- Pulsing status dots when nothing is happening, and blinking cursors on text nobody can type in.
- Scrolling that keeps moving after the user stops.
- A green yes button next to a red no button.
- Disabled buttons. Keep them live and explain on press.
- `opacity` on text to make it softer. Use the soft ink token.
- Title Case on buttons, and the words "successfully", "please" and "click here".

## What is in here

| Path | Use |
| --- | --- |
| `references/brief.md` | Questions before starting. Read first, every time. |
| `references/method.md` | From subject to direction: material, family, moves, set piece. |
| `references/extract.md` | Learning a style from references the user brings. |
| `references/judge.md` | Checking your own work: scripts, screenshots, motion frames, the family checklist. |
| `references/moves.md` | The moves library, grouped by what each move does, with the families it suits and how to build it. |
| `references/interaction.md` | The interaction library: 18 patterns for how controls behave (morphs, travelling highlights, value controls, rows, buttons, numbers, moments, charts, chips), each with dials and family settings. |
| `references/bencho-catalog/` | The catalog of 97 saved interaction finds, one file per pattern (`g01.md` to `g18.md`) plus `INDEX.md`: what each find does, measured timings, when to use and skip it, the requests that map to it, and credit to its maker. Pick the closest find as a starting point, then adapt. |
| `references/charts.md` | Which chart for which numbers, and the shared chart rules (entrance order, count-ups, morphs between periods, the plot as a slider, whole-percent shares), learned from the MIT Mebius charts. |
| `references/families/` | One sheet per family, plus `_format.md` for writing a new one. |
| `references/shared/` | Type and colour, writing, craft and timing, images and assets. Every page reads these. |
| `references/use/`, `references/show/` | Structure for each job and shape. |
| `assets/tokens.css` | The shared token structure. Always start here. |
| `assets/families/*.css` | Each family's token values and component looks. Load the one you chose after `tokens.css`. |
| `assets/moves/moves.css`, `moves.js` | Working code for the moves: shaped edges, drawn lines and marks, rolling numbers, light sweeps, glows that follow the pointer, cycling words, dot charts, the floating tab bar, sheets, springs. |
| `assets/controls.css`, `menu.js`, `editor.*`, `decision.*`, `sketch.js` | Use parts: buttons, inputs, menus, editors, decision dialogs, hand-drawn SVG. |
| `assets/motion/`, `assets/show.css`, `show.js` | Show parts: sheets, reveals, parallax, pills, nav, openings, product sequence, carousel, footer. |
| `assets/deck/deck.css`, `deck.js` | The deck engine: slides placed in one world, a camera that pans, rises and zooms between them, carry-over of keyed things, builds, entrances, clicker keys. |
| `assets/sim.css`, `assets/sim.js` | The 3D engineering page: layout, viewer, labels that follow parts, the stress scale, keys, Save PNG, full screen. Needs three.js r128. |
| `assets/templates/` | Starting files for each shape. Copy one instead of starting from nothing. |
| `examples/` | Worked demo pages, one or more per family, each with `why.md` explaining every choice. Open them and screenshot them before building in that family. |
| `references/library/` | Private, only if present locally (in the installed copy, or a `bencho/` folder beside the skill's folder); never in the public repo. `interaction/NN-slug/` holds the 33 ready reference builds, each with `notes.md` giving the fitted springs. `cards/NN-slug/CARD.md` holds a card per catalog find, with `build/` for partial rebuilds (they load `_lib/motion.js`, which sits beside `cards/`). Open them to check timing or construction, never to paste. The skill works without them. |
| `assets/goo-progress.js` | A progress button that buds a stop button through a goo filter, sized from its own text and height so any label or size holds. |
| `assets/charts/mebius/` | Three Mebius chart cards (React, MIT, notice kept in each folder) as reference code, with `ttm-charts-theme.css` mapping their variables to TTM tokens. |
| `assets/originals/` | Exact code from the TTM site. Its colours and fonts stay out. |
| `scripts/check.py` | Scans a page for the bans, contrast, family fit and job mixing. |
| `scripts/shoot.mjs` | Screenshots desktop and phone, light and dark; `--scroll` adds a shot per screen, `--frames` records a motion frame strip, `--steps` shoots each step of stories, tabs or carousels. |
| `scripts/find_images.py` | Finds and downloads openly licensed photos, writes the credits and a contact sheet to look at. |
| `scripts/cutout.py` | Cuts an object out of a photo by its colour or a box, for things that drop and float. |
| `scripts/star3d.py` | Renders a glossy faceted star (ruby, optional gold or steel rim) as a transparent image, for decks and badges. |
| `scripts/collage.py`, `ground.py` | Cut-outs, tints, backing shapes, renders onto the page's ground. |

For a single-file artifact, paste only the CSS and JS the page uses into the file, since artifacts cannot link to these files.

If a private `references/library/` folder exists in the installed copy, it holds the user's own reference screenshots and frame sheets. Look at them when working in the matching family, to compare your result, never to copy logos, mascots or layouts.
