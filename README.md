# TTM-Design

A design skill for Claude that builds web pages that look designed rather than generated.

It starts every job by asking a few questions, then makes three decisions in order:

1. **The job.** A **Use** page is for working or reading: calculators, dashboards, phone apps, settings, forms, articles and lessons. A **Show** page is for making an impression: brand sites, product and launch pages, app showcases, year-in-review stories. The two never mix on one page.
2. **The family**, which is the look: **Cinematic** (dark, media-led, glass, heavy motion), **Editorial** (paper and ink, a speaking serif, hand marks), **Bold** (loud colour, big type with a script on top, things that drop and pop), **Luminous** (colour glowing in cards, glass, springy touch) or **Plain** (quiet and exact). New families can be learned from screenshots and videos the user brings.
3. **A direction** drawn from the subject's own material, so two pages in the same family still come out different.

A checking script catches banned patterns, job mixing and moves that do not fit the family.

## Install

**The easy way:** open Claude Code (the terminal, or the Code tab in the Claude desktop app) and say:

> Install the TTM design skill from github.com/Yolka5/ttm-design-skill

Claude runs the two commands below for you. Start a new session afterwards and the skill is there.

**By hand in Claude Code:** type these two lines in the message box.

```
/plugin marketplace add Yolka5/ttm-design-skill
/plugin install ttm-design@ttm-design
```

To get new versions later, run `/plugin marketplace update ttm-design`.

**Claude.ai (the website or chat app):** click the green Code button on this page, choose Download ZIP, then upload that zip under Settings, Capabilities, Skills.

Then ask Claude to build or restyle anything for the web. The skill loads by itself.

### For Claude, when someone asks you to install this

Run these in a shell, then tell the person to start a new session:

```bash
claude plugin marketplace add Yolka5/ttm-design-skill
claude plugin install ttm-design@ttm-design
```

If the `claude` command is not available, clone the repo instead:

```bash
git clone https://github.com/Yolka5/ttm-design-skill ~/.claude/skills/ttm-design
```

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
| `references/use/` | Tool, Read and Phone app shapes. |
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

- The Show patterns come from the Tomer Tamir Machinery website. Its own colours and fonts stay out of the library.
- `references/shared/craft.md` adapts Emil Kowalski's design engineering skill ([github.com/emilkowalski/skills](https://github.com/emilkowalski/skills), MIT).
- The editor parts (`assets/editor.*`) are modelled on how Claude's own Docs and Design tools look and behave. The code and icons are written from scratch, and no Anthropic fonts or assets are included.
- The demos use openly licensed photos from Wikimedia Commons and Openverse; each demo's `img/credits.md` names the photographers and licences.
- Principles were studied from NRK, Anduril, Scale, B-Egg, Ellipsus, SEBTO, ColorOS and a set of app screens the author collected. This project is not affiliated with any of them and copies none of their fonts, logos or artwork.

## License

MIT. See `LICENSE`.
