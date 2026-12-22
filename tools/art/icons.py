"""3D icons with a clear background -> docs/img/i-<name>.webp, and the rocket for the app icon.   python icons.py [name ...]"""
import subprocess, sys
from things import *; import things
from PIL import Image
OUT = os.path.join(HERE, "..", "..", "docs", "img")
def page():
    paper(2.5, 3.2, 0, "W"); plate(1.7, .42, .1, 0, -.12, 2.6, "Y", .08, .03)
    for i, w in enumerate((1.7, 1.7, 1.1)): plate(w, .22, .1, (w - 1.7) / 2, -.12, 1.85 - i * .52, "S", .08, .03)
def slides():
    plate(3.7, 2.4, .3, 0, 0, 2.1, "N", .16, .06); plate(3.3, 2, .1, 0, -.2, 2.1, "W", .1, .02)
    for i, (h, k) in enumerate(((.6, "M"), (1, "S"), (1.45, "Y"))): plate(.6, h, .16, -.9 + i * .9, -.3, 1.3 + h / 2, k, .08, .03)
    for x in (-1, 1): cyl(.1, 1.1, x * .8, .1, -.1, "S", .03)
def calen(): 
    plate(3.1, 2.9, .5, 0, 0, 1.5, "W", .3, .1); plate(3.1, .85, .56, 0, -.02, 2.55, "S", .25, .08)
    for x in (-.8, .8): cyl(.13, .7, x, -.1, 2.65, "Y", .05)
    for i in range(6): plate(.58, .5, .12, -.85 + i % 3 * .85, -.28, 1.55 - i // 3 * .75, "Y" if i == 4 else "P", .1, .03)
def bars3():
    for i, (h, k) in enumerate(((1.3, "M"), (2.2, "S"), (3.2, "Y"))): box(.95, .95, h, -1.15 + i * 1.15, 0, 0, k, .12)
ICONS = {"home": house, "sessions": calen, "business": shop, "study": bulb, "progress": bars3, "frameworks": puzzle, "quiz": target, "exam": badge, "compass": compass,
  "teacher": person, "help": talk, "glossary": magnifier, "download": tools, "flag": trophy, "slides": slides, "handout": page, "workbook": notebook, "exit": door, "install": phone,
  "cv": idcard, "sheet": dashboard, "mail": envelope, "rocket": rocket}
if __name__ == "__main__":
    for n in sys.argv[1:] or ICONS:
        reset(); ICONS[n](); big = n == "rocket"; png = f"/tmp/icon-{n}.png"
        render(png, "N", *((1024, 1024) if big else (440, 440)), (.5, .5, .94, .94), spp=24, podium=False, clear=True)
        im = Image.open(png).convert("RGBA"); im = im.crop(im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox())   # trim, then centre in a square
        m = max(im.size); q = Image.new("RGBA", (m, m), (0, 0, 0, 0)); q.paste(im, ((m - im.width) // 2, (m - im.height) // 2)); im = q
        if big: im.save(os.path.join(HERE, "rocket.png"))
        else: im.resize((160, 160), Image.LANCZOS).save(os.path.join(OUT, f"i-{n}.webp"), quality=90, method=6)
        print(n, flush=True)
