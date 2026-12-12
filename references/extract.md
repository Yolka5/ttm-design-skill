# Extract: learning a style from references

Use this when the user shares sites, screenshots or videos and says "like this", or when a subject fits none of the families. The goal is to come away with the reasons a design works, written so they can be used on a different subject. A list of what it looks like is not enough.

## 1. Look properly

You cannot judge a design from a description. Get pixels.

- **Screenshots:** read them at full size. Zoom in on buttons, type and edges with a crop if they are small.
- **Videos:** you cannot watch them, so turn them into frames. One frame per second across the whole video gives the story:
  ```
  ffmpeg -i in.mp4 -vf "fps=1,scale=480:-1,tile=6x5" -frames:v 1 sheet.png
  ```
  Then go denser (6 to 10 frames per second) around each transition, because that is where the motion lives:
  ```
  ffmpeg -ss 12.5 -t 2 -i in.mp4 -vf "fps=8,scale=320:-1,tile=8x2" -frames:v 1 transition.png
  ```
  A crop on one element (`crop=w:h:x:y` before `scale`) shows small animations like an icon or an orb.
- **Live sites:** open them in a browser and scroll slowly. Then measure with a script in the page:
  - fonts: `[...document.fonts].filter(f=>f.status==='loaded')`
  - computed styles of headings and body (family, size, line height, letter spacing, weight, case)
  - background colours of each section
  - transitions and animations (`getComputedStyle(el).transition`)
  - libraries (`gsap`, `Lenis`, `THREE`, Lottie players) and inline scripts, for eases and timings

## 2. Describe each reference by part

One line for the whole thing ("a loud breakfast brand whose yolk drips off the packaging onto the page"), then:

| Part | What to write down |
| --- | --- |
| Palette | Every ground and ink colour as hex, the accents, and how much of each |
| Type | Each face, its weight, size, line height, case, and its job (speaks, works, marks) |
| Material | What the subject's stuff becomes on the page: edges, textures, drawings, objects |
| Light | Glows, gradients, shadows, where light comes from |
| Motion | What moves, on what trigger (load, scroll, press, loop), how long, what curve, how bouncy |
| Layout | Grid, density, scale contrast, how sections change |
| Signature moves | The two or three things you would point at to describe it |
| Set piece | The moment people remember |
| Voice | How the words sound |

## 3. Separate the brand from the moves

Some things belong to the brand and never move to another subject: logos, mascots, custom fonts that aren't free, illustrations, product photos, exact layouts. Other things are moves anyone can use: a shaped edge, script over display type, a count-up with a light sweep.

For each brand-owned thing, name its job and find a free way to do that job:
- Their custom script font becomes a free brush font of similar energy.
- Their hen mascot means "a drawn character who reacts", which on another subject becomes something else.
- A paid serif like Roslindale Display Narrow becomes a free light, narrow display serif.

## 4. Find the reasons

For each signature move, write why it works in one sentence. This is the part that transfers.

- "The wave edge works because it is the same shape as the packaging, so the site and the product feel like one object."
- "The editing marks work because the product is for editing, so the decoration is the product's own action."
- "The background warms as the number rolls up, so you feel how big the number is before you read it."

A move without a reason is a trend. Don't keep it.

## 5. Check against the bans

Read the banned list in `SKILL.md`. References often contain banned things: small uppercase titles over headings, spaced mono labels, fake readouts. Leave those out even when the reference uses them, and say so. If a reference does something the family sheets forbid but it clearly works (a percentage loader, all-caps headlines, whole script lines), ask the user before allowing it, and record the decision in the new sheet.

## 6. Write it down in the standard format

- **The style fits an existing family:** write a **brand sheet** (see `show/brand.md`) with the brand's colours, fonts, voice, material and moves, and build in that family.
- **The style fits none:** write a **new family sheet** with `families/_format.md`, save it in `references/families/`, and add a row for it to the family table in `SKILL.md`. Give it two to four references, the measured values, at least three free font pairs, the moves it allows and forbids, and its checklist.

## 7. Prove it on a different subject

Before using a new family for the user's real project, sketch one screen of it for an unrelated subject, in your head or as a quick page. If it only works for the reference's own subject, you copied the reference instead of learning from it. Go back to step 4.

## Gaps in the references

References never cover everything. When the user's job needs a part the references don't show, like a form in a Bold site or a long article in a Luminous app, build it from the family's principles: its palette, type roles, shapes and motion personality. Don't borrow the look of another family. Ask what this family's designer would do. The answer is usually the reference's quietest part, used plainly.
