"""App icons: three rising bars on navy. Run: python3 tools/make_icons.py"""
import os
from PIL import Image, ImageDraw
OUT = os.path.join(os.path.dirname(__file__), "..", "docs")
NAVY, STEEL, PALE, WHITE = (17, 48, 88), (127, 151, 184), (202, 209, 225), (255, 255, 255)
def icon(size, pad=.235, full=False):
    S = size * 8; im = Image.new("RGBA", (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    if full: d.rectangle([0, 0, S, S], fill=NAVY)
    else: d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * .235), fill=NAVY)
    p = S * pad; w = S - 2 * p; gap = w * .125; bw = (w - 2 * gap) / 3; base = S - p - w * .03
    for i, (h, c) in enumerate(zip((.44, .7, 1), (STEEL, PALE, WHITE))):
        x = p + i * (bw + gap); d.rounded_rectangle([x, base - w * .94 * h, x + bw, base], radius=bw * .28, fill=c)
    return im.resize((size, size), Image.LANCZOS)
for n, s in (("favicon-16", 16), ("favicon-32", 32), ("icon-192", 192), ("icon-512", 512)): icon(s, .2 if s < 40 else .235).save(f"{OUT}/{n}.png")
icon(180, full=True).convert("RGB").save(f"{OUT}/apple-touch-icon.png")
for s in (192, 512): icon(s, .3, True).convert("RGB").save(f"{OUT}/icon-maskable-{s}.png")
