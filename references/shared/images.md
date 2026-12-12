# Images

Real pictures make a page look like a real website. Never ship an empty gradient where a picture should be. Use the user's own pictures first; when there are none, find openly licensed ones, cut out what needs to float, and credit every one.

## Finding pictures

```bash
python scripts/find_images.py "red chillies" "chilli farm" --each 4 --orient wide --out examples/ember-sauce/img
```

It searches Openverse, then Wikimedia Commons, keeps only licences that allow reuse (CC0, public domain, CC BY, CC BY-SA), downloads and shrinks the pictures, writes a line per picture to `credits.md`, and builds `_sheet.jpg`, a contact sheet of everything it saved.

- **Look at the contact sheet every time.** Searches return off-topic results (a red motorbike for "red chillies"), real shop names and faces. Keep only what fits, then delete the rest and the sheet.
- Search for the subject's material, not for the page part: "chilli farm rows", not "hero image".
- `--source commons` skips Openverse when it refuses (a 401 or 429 error) and is often faster.
- `--min-width 1000` (the default) keeps pictures big enough for full-bleed use. `--skip N` gets different results for the same search.
- Copy the keepers into the page's `img/` folder with plain names (`opening.jpg`, `deck.jpg`), shrink them to 1400 to 1920px wide, and keep a `credits.md` beside them listing only those files. Link it from the footer.
- Do not use a stranger's portrait as a made-up person. Use a letter in a circle or a drawing instead.

## Cut-outs

```bash
python scripts/cutout.py chilli.jpg chilli.png --color red --hull --size 600 --preview
```

For objects that drop, float or sit on colour. `--color red|orange|yellow|green|blue|purple` keeps the pixels of that colour (with `--min-sat` and `--min-val` to tighten it), `--hull` fills holes, `--rect x,y,w,h` uses GrabCut around a box instead. Look at the preview: a stem or a thin part is often lost, and is easier to draw in SVG than to rescue.

## Pictures in CSS

Set a picture used by a move inline on the element, `style="background-image:url(img/food.jpg)"`. A relative `url()` inside a CSS variable resolves against the stylesheet's folder, not the page's, and the picture never loads.

## Collages

Collage images are what lift a page from clean to memorable. They are real pictures cut out, tinted to one colour and set on a simple backing shape.

### The collage tool

```bash
python scripts/collage.py in.png out.webp --dark 0A2343 --accent 1767CE --backing grid,circle --bg EEF5FF
```

Needs Python with Pillow, NumPy and OpenCV.

- `--dark`, `--light`, `--accent`: shadow, highlight and midtone colours. Use the section's meaning colour.
- `--backing`: any of `grid`, `circle`, `strips`.
- `--bg`: canvas colour. Leave it out for a transparent image.
- `--mono`: keep the picture black and white with colour only in the backing.
- `--original`: keep the picture's real colours. Use this for finished renders and good photos, since tinting them throws quality away.
- `--anchor bottom`: for subjects that run off the bottom of the frame.
- `--triptych A,B,C`: three bars with the subject on each. Better with three different pictures than one repeated.
- `--cut none`: use a file that is already cut out.

See `assets/image-examples/overview.png` for what it produces.

### What works

| Source | Result |
| --- | --- |
| Renders or product shots on a plain background | Clean, ready to use |
| One clear subject in a photo | Usually good, check the edges |
| Crowds or busy backgrounds | Poor. Ask for a hand-made cut-out and use `--cut none` |
| Screenshots with interface or overlays on the subject | Do not use |

Crop screenshots of CAD software first, so interface pieces do not end up in the cut-out.

A cut-out from a black background keeps a faint dark edge, so place it on a dark surface. Cut-outs from white or flat grey work on anything.

Always look at the output before using it. Check for leftover background, holes in dark objects and missing thin parts.

## Sketches

A hand-drawn look for diagrams, like a quick whiteboard drawing: wobbly double lines, and a fill laid down slightly off the line, as if coloured in with a marker. Use `assets/sketch.js`: draw a normal SVG and add `data-sketch` to it.

- Good for lessons, explainers and informal brands, where a sketch says "this is the idea" better than a precise drawing.
- Not for anything someone will measure from, like a part drawing or a chart with values. Precise things should look precise.
- Use `stroke="currentColor"` so lines follow the text colour in light and dark, and one warm fill per drawing.
- `data-rough`, `data-spill` and `data-seed` change how loose the hand is. The same drawing always comes out the same.

## Art direction

The tool handles the treatment. The idea is the hard part.

- Pair two objects to make a point, rather than decorating with one.
- Keep one image per section, tied to that section's colour.
- Tint everything on a page with the same few colours, so it reads as one set.
- Use only pictures the user owns or has the rights to.
