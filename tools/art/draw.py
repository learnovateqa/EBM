"""Draws every picture in plan.json into tools/art/img (only the missing ones).   python draw.py panel|wide|hero|site  [worker  workers]"""
import json, subprocess, sys, time
from things import *; import things
J = json.load(open(os.path.join(HERE, "plan.json"))); OUT = os.path.join(HERE, "img"); os.makedirs(OUT, exist_ok=True)
def jobs(kind):
    out = []
    def add(f, *a):
        if (f, *a) not in out: out.append((f, *a))
    if kind == "hero": [add(f"hero-{n}", "hero", n, J["cover"][n], "N") for n in J["cover"]]
    if kind == "wide":
        for n in J["parts"]: [add(f"wide-{o}", "wide", o, "N") for o in J["parts"][n]]
        for o in ("talk", "clipboard", "rocket"): add(f"wide-{o}", "wide", o, "N")
    if kind == "panel":
        for n in J["concepts"]: [add(f"panel-{o}-{'NP'[i % 2]}", "panel", o, "NP"[i % 2]) for i, o in enumerate(J["concepts"][n])]
        for o, b in (("target", "N"), ("tools", "N"), ("warning", "P"), ("seesaw", "P"), ("trophy", "N")): add(f"panel-{o}-{b}", "panel", o, b)
    if kind == "site":
        objs = sorted({o for n in J["concepts"] for o in J["concepts"][n]} | set(J["cover"].values()) | {"tools", "swot"})
        [add(f"tile-{o}", "tile", o, "L") for o in objs]
    return out
def draw(o):
    g = o.split(":"); getattr(things, g[0])(*[int(a) if a.isdigit() else a for a in g[1:]])
if __name__ == "__main__":
    kind = sys.argv[1]; w, m = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (0, 1)
    from PIL import Image
    for i, j in enumerate(jobs(kind)):
        f = os.path.join(OUT, j[0].replace(":", "_") + ".jpg")
        if i % m != w or os.path.exists(f): continue
        t = time.time(); reset(); png = f"/tmp/art-{os.getpid()}.png"
        if j[1] == "hero": hero(int(j[2]), j[3]); render(png, "N", 2560, 1440, (.735, .5, .49, .8), spp=12, podium=False)
        elif j[1] == "wide": draw(j[2]); render(png, j[3], 2560, 1440, (.76, .5, .36, .62), spp=12)
        elif j[1] == "panel": draw(j[2]); render(png, j[3], 880, 1440, (.5, .40, .80, .46), spp=12)
        else: draw(j[2]); render(png, j[3], 720, 540, (.5, .5, .82, .8), spp=12)
        Image.open(png).convert("RGB").save(f, quality=90, subsampling=0); print("T", j[0], round(time.time() - t, 1), flush=True)
