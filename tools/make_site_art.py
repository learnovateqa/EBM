"""Cuts the 3D pictures (tools/art/img) into small WebP files for the website (docs/img)."""
import json, os
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); I = os.path.join(H, "art", "img"); O = os.path.join(H, "..", "docs", "img"); os.makedirs(O, exist_ok=True)
J = json.load(open(os.path.join(H, "art", "plan.json")))
def save(im, n, q=84): im.save(os.path.join(O, n + ".webp"), quality=q, method=6)
for f in sorted(os.listdir(I)):
    p = f[:-4].split("-", 1); im = Image.open(os.path.join(I, f)).convert("RGB")
    if p[0] == "hero":
        save(im.resize((1920, 1080), Image.LANCZOS), "s" + p[1])                       # wide, words go on the left
        save(im.crop((1240, 160, 2520, 1240)).resize((800, 675), Image.LANCZOS), "c" + p[1])   # only the picture
    if p[0] == "panel":
        n, bg = p[1].rsplit("-", 1); t = im.crop((40, 176, 840, 976)).resize((480, 480), Image.LANCZOS); 
        if bg == "P" or not os.path.exists(os.path.join(I, f"panel-{n}-P.jpg")): save(t, "t-" + n)
    if p[0] == "wide" and p[1] in ("shop", "chat", "tools", "compass", "climb", "puzzle", "bars", "notebook", "target", "clipboard", "phone", "badge", "key", "talk", "gears", "bulb", "org", "team", "coins", "funnel", "laptop"):
        save(im.crop((1240, 0, 2560, 1440)).resize((880, 960), Image.LANCZOS), "w-" + p[1])
print(len(os.listdir(O)), "files", sum(os.path.getsize(os.path.join(O, f)) for f in os.listdir(O)) // 1024, "KB")
