#!/usr/bin/env python3
"""Cut an object out of a photo, for pages where objects drop, roll and float (Bold, showcases).

    python cutout.py chilli.jpg chilli.png --color red          # keep the strongly red parts
    python cutout.py lemon.jpg lemon.png --color 20-35          # keep a hue range (OpenCV hue, 0-180)
    python cutout.py mug.jpg mug.png --rect 0.2,0.1,0.6,0.85    # GrabCut inside a box (fractions of x, y, w, h)
    add --hull to smooth a ragged outline, --size 600 to set the longest side, --preview to see it on light and dark

Colour mode works best when the object is one saturated colour against a different one (a red chilli on
green leaves, a lemon on blue). Box mode suits objects on a plain, even background. Neither is perfect:
always open the preview, and when the edge is ragged either use --hull, crop the photo tighter,
or draw the missing part (a stem, a handle) in SVG on the page. A badly cut object looks worse than
a plain rectangular photo, so fall back to the photo with rounded corners if it will not come clean.
Needs opencv-python, numpy and Pillow.
"""
import argparse
import os

import cv2
import numpy as np
from PIL import Image

NAMED = {"red": [(0, 10), (165, 180)], "orange": [(8, 22)], "yellow": [(20, 35)], "green": [(35, 85)], "blue": [(90, 130)], "purple": [(130, 160)]}


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("src"); ap.add_argument("out")
    ap.add_argument("--color", help="red, orange, yellow, green, blue, purple, or a hue range like 20-35")
    ap.add_argument("--rect", help="x,y,w,h as fractions of the picture, for GrabCut")
    ap.add_argument("--min-sat", type=int, default=150)
    ap.add_argument("--min-val", type=int, default=80)
    ap.add_argument("--hull", action="store_true")
    ap.add_argument("--size", type=int, default=640)
    ap.add_argument("--preview", action="store_true")
    a = ap.parse_args()

    img = cv2.imread(a.src)
    if img is None:
        raise SystemExit(f"cannot read {a.src}")
    h, w = img.shape[:2]
    if a.color:
        hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
        H, S, V = cv2.split(hsv)
        ranges = NAMED.get(a.color) or [tuple(int(x) for x in a.color.split("-"))]
        m = np.zeros((h, w), bool)
        for lo, hi in ranges:
            m |= (H >= lo) & (H <= hi)
        m = (m & (S > a.min_sat) & (V > a.min_val)).astype(np.uint8) * 255
        m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((25, 25), np.uint8))
    elif a.rect:
        x, y, rw, rh = [float(v) for v in a.rect.split(",")]
        mask = np.zeros((h, w), np.uint8)
        bg, fg = np.zeros((1, 65)), np.zeros((1, 65))
        cv2.grabCut(img, mask, (int(x * w), int(y * h), int(rw * w), int(rh * h)), bg, fg, 6, cv2.GC_INIT_WITH_RECT)
        m = np.where((mask == 1) | (mask == 3), 255, 0).astype(np.uint8)
    else:
        raise SystemExit("give --color or --rect")

    n, lab, stats, _ = cv2.connectedComponentsWithStats(m)
    if n < 2:
        raise SystemExit("nothing found: loosen --min-sat / --min-val or try --rect")
    m = np.where(lab == 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA]), 255, 0).astype(np.uint8)
    cnts, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    c = max(cnts, key=cv2.contourArea)
    m = np.zeros_like(m)
    cv2.drawContours(m, [cv2.convexHull(c) if a.hull else c], -1, 255, -1)
    m = cv2.GaussianBlur(cv2.erode(m, np.ones((5, 5), np.uint8)), (5, 5), 0)

    rgba = cv2.cvtColor(img, cv2.COLOR_BGR2BGRA)
    rgba[:, :, 3] = m
    ys, xs = np.where(m > 10)
    crop = cv2.cvtColor(rgba[ys.min():ys.max() + 1, xs.min():xs.max() + 1], cv2.COLOR_BGRA2RGBA)
    im = Image.fromarray(crop)
    im.thumbnail((a.size, a.size))
    im.save(a.out, optimize=True)
    print(f"saved {a.out} {im.size}")
    if a.preview:
        pv = Image.new("RGB", (im.width * 2 + 20, im.height), (250, 249, 244))
        pv.paste(im, (0, 0), im)
        dark = Image.new("RGB", im.size, (20, 18, 16)); dark.paste(im, (0, 0), im)
        pv.paste(dark, (im.width + 20, 0))
        p = os.path.splitext(a.out)[0] + "_preview.jpg"
        pv.save(p, quality=85)
        print(f"preview {p}: check the edge on both grounds, then delete it")


if __name__ == "__main__":
    main()
