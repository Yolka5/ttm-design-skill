# TTM-Design

TTM-Design is a skill for Claude that builds web pages, phone app screens, decks and small tools that look designed rather than generated. It asks a few questions, picks a look that suits the subject, and builds every control from a library of 18 interaction patterns and 97 worked examples.

It starts every job by asking a few questions, then makes three decisions in order:

1. **The job.** A **Use** page is for working or reading: calculators, dashboards, phone apps, settings, forms, articles and lessons. A **Show** page is for making an impression: brand sites, product and launch pages, app showcases, year-in-review stories. The two never mix on one page.
2. **The family**, which is the look: **Cinematic** (dark, media-led, glass, heavy motion), **Editorial** (paper and ink, a speaking serif, hand marks), **Bold** (loud colour, big type with a script on top, things that drop and pop), **Luminous** (colour glowing in cards, glass, springy touch), **Plain** (quiet and exact) or **Chalk** (warm black, a speaking serif, flat colour stages and thick drawings). New families can be learned from screenshots and videos the user brings.
3. **A direction** drawn from the subject's own material, so two pages in the same family still come out different.

A checking script catches banned patterns, job mixing and moves that do not fit the family.

## Install

Pick the one that matches where you use Claude. There is nothing to download or unzip.

### In the Claude desktop app, Code tab (or Claude Code in a terminal)

Paste this to Claude and say yes when it asks:

> Install the TTM design skill for me from https://github.com/Yolka5/ttm-design-skill. Follow the "For Claude" section of its README.

Then start a new session. That's it.

### In normal Claude chat (claude.ai or the desktop app)

1. Click **Plugins** in the sidebar, or open [claude.ai/plugins](https://claude.ai/plugins). If you see **Customize** instead, click that, then **Plugins**.
2. Click **Add**, then **Add marketplace**, then **Add from a repository**.
3. Paste `Yolka5/ttm-design-skill` and confirm.
4. Add **ttm-design** from the list, then start a new chat.

Code execution has to be on: Settings, Capabilities, **Code execution and file creation**.

### If neither works

Ask whoever sent you here for `ttm-design.zip`. On the same Plugins page, click **Add**, then **Upload plugin**, and pick that file. Don't use GitHub's green Code button: that zip has the wrong folder name inside.

<details>
<summary>Typing the commands yourself, and updating</summary>

```
/plugin marketplace add Yolka5/ttm-design-skill
/plugin install ttm-design@ttm-design
```

To get a new version later, run `/plugin marketplace update ttm-design`, or ask Claude to update the plugin.

</details>

## Using it

Ask Claude to build or restyle anything for the web; the skill loads by itself and asks its questions first. Some briefs to try:

- "Make a launch page for a small coffee roaster, warm and a bit loud."
- "A phone screen for splitting a dinner bill between four friends."
- "A dashboard for our robotics team's parts stock, quiet and exact."
- "An FRC motor calculator: pick a motor and gear ratio, see speed and current."
- "Show our arm in 3D and colour it by stress as the load goes up."
- "Here are three sites I like. Build my portfolio in that style."

You never need to name a pattern. Say what each part has to do ("let me take it back", "show how far along it is") and the skill finds the matching pattern and catalog entry.

### For Claude, when someone asks you to install this

The person may not be technical. Do the work yourself where you can, and don't hand them commands to run.

**If you can run commands on their computer (Claude Code):** run these, then tell them to start a new session.

```bash
claude plugin marketplace add Yolka5/ttm-design-skill
claude plugin install ttm-design@ttm-design
claude plugin list
```

If the `claude` command is not available, clone the repo instead, unless that folder already exists:

```bash
git clone https://github.com/Yolka5/ttm-design-skill ~/.claude/skills/ttm-design
```

**If you are in a normal chat:** commands you run there happen in a temporary sandbox and install nothing for the person, so don't claim they did. Walk them through the "In normal Claude chat" steps above, one step at a time, and wait for each.

## What is in here

| Path | What it does |
| --- | --- |
| `.claude-plugin/` | Makes the repo a Claude Code plugin, so it installs with `/plugin install`. |
| `SKILL.md` | The entry point: the brief, Use or Show, the shared decisions and the banned list. |
| `references/brief.md` | The questions to ask before any work. |
| `references/shared/` | Type and colour, writing, craft and timing, images. |
| `references/method.md`, `extract.md`, `judge.md` | From subject to direction; learning a style from references; checking your own work. |
| `references/families/` | One sheet per family, and the format for writing a new one. |
| `references/moves.md` | The moves library: edges, marks, rolling numbers, glows, stickers, dot charts, sheets, stories. |
| `references/interaction.md` | The interaction library: 18 patterns for how controls behave, each with family settings and a lookup by what a part has to do. |
| `references/bencho-catalog/` | The catalog: 97 interaction finds written up in our own words, one file per pattern, with credit to each maker. |
| `references/charts.md`, `assets/charts/mebius/` | Which chart for which numbers, the shared chart rules, and three MIT Mebius chart cards with a TTM theme. |
| `references/use/` | Tool, 3D engineering, Read and Phone app shapes. |
| `references/show/` | Scroll story, Brand world, Stories and App showcase shapes, plus art direction, brand and motion. |
| `assets/` | Tokens, family styles, the moves kit, controls, the motion kit, Show parts and starter templates. |
| `examples/` | Worked demos in every family, each with `why.md` explaining every choice. |
| `assets/decision.*` | A decision dialog whose frame previews each choice's outcome on hover. |
| `assets/editor.*`, `assets/sketch.js` | Editor parts modelled on Claude's own tools, and a hand-drawn SVG style. |
| `scripts/check.py` | Checks a page for the banned list, contrast and mixing. Python 3. |
| `scripts/shoot.mjs` | Screenshots a page at desktop and phone width. Node 22 and Chrome. |
| `scripts/find_images.py` | Finds openly licensed photos and writes their credits. Python 3 and Pillow. |
| `scripts/collage.py`, `scripts/ground.py`, `scripts/cutout.py` | Image tools. Need Pillow, and OpenCV for collages and cut-outs. |

## Credits

Full credits, including every maker in the catalog, are in `CREDITS.md`.

- The interaction patterns and the catalog were learned from 97 public demos saved on [Bencho](https://bencho.dev). The skill holds only our own write-ups; each design belongs to its maker, named in its catalog entry.
- Charts adapted from Mebius (mebius.design) by Keitoto Studio, MIT.
- The Show patterns come from the Tomer Tamir Machinery website. Its own colours and fonts stay out of the library.
- `references/shared/craft.md` adapts Emil Kowalski's design engineering skill ([github.com/emilkowalski/skills](https://github.com/emilkowalski/skills), MIT).
- The editor parts (`assets/editor.*`) are modelled on how Claude's own Docs and Design tools look and behave. The code and icons are written from scratch, and no Anthropic fonts or assets are included.
- The demos use openly licensed photos from Wikimedia Commons and Openverse; each demo's `img/credits.md` names the photographers and licences.
- Principles were studied from NRK, Anduril, Scale, B-Egg, Ellipsus, SEBTO, ColorOS and a set of app screens the author collected. This project is not affiliated with any of them and copies none of their fonts, logos or artwork.

## License

MIT. See `LICENSE`.
