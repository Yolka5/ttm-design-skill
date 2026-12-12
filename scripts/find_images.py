#!/usr/bin/env python3
"""Find openly licensed photos for a page, download them, and write the credits.

    python find_images.py "olive grove" "olive oil pour" --out site/img --each 3
    python find_images.py "ferry harbour night" --out img --min-width 2000 --orient wide
    python find_images.py --list "espresso cup"          # show results, download nothing

It searches Openverse first (Flickr, Wikimedia and other open collections, with license
data) and then Wikimedia Commons. It keeps only licenses that allow reuse with credit
(CC0, public domain, CC BY, CC BY-SA), skips anything smaller than --min-width, saves each
picture as <query>-<n>.<ext> in --out, and appends a line per picture to credits.md there.

Look at every picture before using it. Search results are often off-subject, watermarked,
or the wrong mood; reject them and search again with different words. A page credits
its pictures in the footer or on a credits page, linking to credits.md's sources.
Needs only the Python standard library. Search terms go to the services, so never put
a person's name or anything private in them.
"""
import argparse
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

UA = "ttm-design-image-finder/1.0 (design demo tool)"
OK_LICENSES = {"cc0", "pdm", "by", "by-sa"}


def get(url, binary=False, tries=3):
    for k in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=30) as r:
                data = r.read()
                return data if binary else json.loads(data.decode("utf-8"))
        except Exception as e:  # rate limits and flaky hosts: wait and retry
            if k == tries - 1:
                print(f"  could not fetch {url[:80]}: {e}", file=sys.stderr)
                return None
            # Openverse allows only a few anonymous searches a minute: wait it out
            time.sleep(15 * (k + 1) if "429" in str(e) else 1.5 * (k + 1))


def openverse(q, n, min_w, orient):
    params = {"q": q, "license": ",".join(OK_LICENSES), "page_size": min(50, n * 6), "mature": "false"}
    if orient == "wide":
        params["aspect_ratio"] = "wide"
    elif orient == "tall":
        params["aspect_ratio"] = "tall"
    if min_w >= 1600:
        params["size"] = "large"
    data = get("https://api.openverse.org/v1/images/?" + urllib.parse.urlencode(params))
    out = []
    for r in (data or {}).get("results", []):
        w = r.get("width") or 0
        if w and w < min_w:
            continue
        out.append({
            "url": r["url"], "title": r.get("title") or q, "creator": r.get("creator") or "unknown",
            "license": (r.get("license") or "").upper(), "license_url": r.get("license_url") or "",
            "source": r.get("foreign_landing_url") or r["url"], "width": w, "height": r.get("height") or 0,
        })
    return out


def commons(q, n, min_w, orient):
    params = {
        "action": "query", "format": "json", "generator": "search", "gsrsearch": f"filetype:bitmap {q}",
        "gsrnamespace": 6, "gsrlimit": min(50, n * 6), "prop": "imageinfo",
        "iiprop": "url|size|extmetadata", "iiurlwidth": 2400,
    }
    data = get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params))
    out = []
    for p in ((data or {}).get("query", {}).get("pages", {}) or {}).values():
        ii = (p.get("imageinfo") or [{}])[0]
        meta = ii.get("extmetadata", {})
        lic = (meta.get("LicenseShortName", {}).get("value") or "").lower()
        key = "cc0" if "cc0" in lic else "pdm" if "public domain" in lic else "by-sa" if "by-sa" in lic else "by" if "cc by" in lic else ""
        if key not in OK_LICENSES:
            continue
        w, h = ii.get("width") or 0, ii.get("height") or 0
        if w < min_w or (orient == "wide" and w < h * 1.2) or (orient == "tall" and h < w * 1.1):
            continue
        artist = re.sub("<[^>]+>", "", meta.get("Artist", {}).get("value") or "unknown").strip()
        out.append({
            "url": ii.get("thumburl") or ii.get("url"), "title": p.get("title", q).replace("File:", ""),
            "creator": artist, "license": meta.get("LicenseShortName", {}).get("value") or key.upper(),
            "license_url": meta.get("LicenseUrl", {}).get("value") or "", "source": ii.get("descriptionurl") or "",
            "width": w, "height": h,
        })
    return out


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:40]


def main():
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("queries", nargs="+")
    ap.add_argument("--out", default="img")
    ap.add_argument("--each", type=int, default=3, help="pictures to keep per query")
    ap.add_argument("--min-width", type=int, default=1000)
    ap.add_argument("--orient", choices=["any", "wide", "tall"], default="any")
    ap.add_argument("--list", action="store_true", help="print results without downloading")
    ap.add_argument("--skip", type=int, default=0, help="skip the first N results (to get different ones)")
    ap.add_argument("--max-width", type=int, default=2000, help="shrink larger pictures to this width (needs Pillow)")
    ap.add_argument("--no-sheet", action="store_true", help="do not write the contact sheet")
    ap.add_argument("--source", choices=["any", "openverse", "commons"], default="any",
                    help="where to search; commons is faster when Openverse is rate-limiting")
    a = ap.parse_args()

    os.makedirs(a.out, exist_ok=True)
    credits = os.path.join(a.out, "credits.md")
    if not os.path.exists(credits) and not a.list:
        with open(credits, "w", encoding="utf-8") as f:
            f.write("# Picture credits\n\nEvery picture here is openly licensed. Keep this file with the pictures.\n\n")

    for q in a.queries:
        found = openverse(q, a.each, a.min_width, a.orient) if a.source != "commons" else []
        if len(found) < a.each + a.skip and a.source != "openverse":
            found += commons(q, a.each, a.min_width, a.orient)
        found = found[a.skip:]
        print(f"{q}: {len(found)} usable result(s)")
        if a.list:
            for r in found[: a.each * 3]:
                print(f"  {r['width']}x{r['height']}  {r['license']:<10} {r['title'][:50]}  {r['source']}")
            continue
        kept = 0
        for r in found:
            if kept >= a.each:
                break
            data = get(r["url"], binary=True)
            if not data or len(data) < 20000:
                continue
            ext = ".png" if data[:4] == b"\x89PNG" else ".webp" if data[8:12] == b"WEBP" else ".jpg"
            name = f"{slug(q)}-{kept + 1}{ext}"
            with open(os.path.join(a.out, name), "wb") as f:
                f.write(data)
            shrink(os.path.join(a.out, name), a.max_width)
            with open(credits, "a", encoding="utf-8") as f:
                lic = f"[{r['license']}]({r['license_url']})" if r["license_url"] else r["license"]
                f.write(f"- `{name}`: \"{r['title'][:80]}\" by {r['creator'][:60]}, {lic}. Source: {r['source']}\n")
            print(f"  saved {name} ({r['width']}x{r['height']}, {r['license']})")
            kept += 1
            time.sleep(0.4)
    if not a.list and not a.no_sheet:
        sheet(a.out)


def shrink(path, max_w):
    """Large originals make slow pages: shrink to max_w and re-save as a good JPEG."""
    try:
        from PIL import Image
        im = Image.open(path)
        if im.width <= max_w:
            return
        im = im.convert("RGB")
        im.thumbnail((max_w, max_w * 4))
        im.save(path, "JPEG", quality=84, optimize=True, progressive=True)
    except Exception:
        pass


def sheet(folder):
    """Write _sheet.jpg: every picture in the folder as a labelled thumbnail, to look at in one go."""
    try:
        from PIL import Image, ImageDraw
    except ImportError:
        print("(install Pillow to get a contact sheet)")
        return
    files = sorted(f for f in os.listdir(folder) if f.lower().endswith((".jpg", ".jpeg", ".png", ".webp")) and not f.startswith("_"))
    if not files:
        return
    tw, th, cols = 320, 220, 4
    rows = (len(files) + cols - 1) // cols
    out = Image.new("RGB", (cols * tw, rows * (th + 22)), "white")
    d = ImageDraw.Draw(out)
    for i, f in enumerate(files):
        try:
            im = Image.open(os.path.join(folder, f)).convert("RGB")
            im.thumbnail((tw - 8, th - 8))
        except Exception:
            continue
        x, y = (i % cols) * tw, (i // cols) * (th + 22)
        out.paste(im, (x + 4, y + 4))
        d.text((x + 6, y + th + 4), f[:44], fill="black")
    path = os.path.join(folder, "_sheet.jpg")
    out.save(path, quality=82)
    print(f"contact sheet: {path} (look at it, then delete the pictures you will not use and this file)")


if __name__ == "__main__":
    main()
