"""App icons: the 3D rocket (tools/art/rocket.png, drawn by tools/art/icons.py) on navy. Run: python3 tools/make_icons.py"""
import os
from PIL import Image, ImageDraw
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, "..", "docs"); NAVY = (19, 53, 98)
R = Image.open(os.path.join(H, "art", "rocket.png")).convert("RGBA")
def icon(size, pad=.1, full=False):
    S = max(size * 4, 512); im = Image.new("RGBA", (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    if full: d.rectangle([0, 0, S, S], fill=NAVY)
    else: d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * .235), fill=NAVY)
    w = int(S * (1 - 2 * pad)); im.alpha_composite(R.resize((w, w), Image.LANCZOS), ((S - w) // 2, (S - w) // 2))
    return im.resize((size, size), Image.LANCZOS)
for n, s in (("favicon-16", 16), ("favicon-32", 32), ("icon-192", 192), ("icon-512", 512)): icon(s, .03 if s < 40 else .1).save(f"{OUT}/{n}.png")
icon(180, .12, True).convert("RGB").save(f"{OUT}/apple-touch-icon.png")
for s in (192, 512): icon(s, .2, True).convert("RGB").save(f"{OUT}/icon-maskable-{s}.png")
