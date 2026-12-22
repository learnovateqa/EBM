# MY RULES

- Colours: navy #113058, steel blue #2C537F, pale blue-grey #CAD1E1. No pink.
  Accent: yellow #FFB627, only for the next step or the current place. Text on it is navy.
  Font Poppins; 11pt for anything printed.
- Plain, simple English. Keep every concept and definition from the course PDF.
- Quizzes show no answers at the end; students screenshot their score and send it to me.
- E-workbook answers show only after the student presses Send.
- Do not put any answer keys in this repository.
- No batch numbers anywhere. No BSN, RN, RM. Sign everything as "Ms. Maria".
- Real companies only with true facts. Any invented numbers use a made-up
  business, clearly labelled "made-up".

## Slides and pictures
- `tools/deck.js` is the slide design. `node tools/render.js 1 2 …` makes the slides (2560 x 1440 WebP), `slides.pdf` and `handout.pdf`.
- `tools/art/` draws the 3D pictures with Blender (Python module `bpy`): `draw.py hero|panel|wide`. `plan.json` says which picture goes with which idea.
- `python3 tools/make_site_art.py` cuts the pictures to size for `docs/img/`.
- After any change to the website, raise the CACHE number in `docs/sw.js`.
- `tools/art/icons.py` draws the 3D icons (`docs/img/i-*.webp`) and the rocket of the app icon. Then run `python3 tools/make_icons.py`.
