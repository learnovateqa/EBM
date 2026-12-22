"""Small 3D toy kit for the slide pictures. Needs:  pip install bpy   (Blender as a Python module)
Objects stand on z=0, face -y, and are about 3 units tall."""
import bpy, math, os
from math import pi, sin, cos, radians as rad
from mathutils import Matrix, Vector
from contextlib import contextmanager
HERE = os.path.dirname(os.path.abspath(__file__))
HEX = dict(N="113058", S="2C537F", M="7F97B8", P="CAD1E1", L="EEF1F7", W="FFFFFF", Y="FFB627", D="0B2140", G="DCE6F5")
def lin(h):
    f = lambda c: c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
    return [f(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4)] + [1]
THREADS, BOUNCE = 4, 4
MATS, STACK, FONT = {}, [Matrix()], None
def mat(k):
    if k in MATS: return MATS[k]
    m = bpy.data.materials.new(k); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    g = k.endswith("g"); b.inputs["Base Color"].default_value = lin(HEX[k[0]])
    b.inputs["Roughness"].default_value = .18 if g else .42
    if k == "Gl":
        b.inputs["Base Color"].default_value = (.78, .86, .97, 1); b.inputs["Roughness"].default_value = .04
        b.inputs["Transmission Weight"].default_value = .9; b.inputs["IOR"].default_value = 1.12
    if k.endswith("f"): b.inputs["Specular IOR Level"].default_value = 0; b.inputs["Roughness"].default_value = 1
    MATS[k] = m; return m
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); MATS.clear(); del STACK[1:]
    global FONT; FONT = bpy.data.fonts.load(os.path.expanduser("~/.fonts/poppins-700.ttf"))
@contextmanager
def at(x=0, y=0, z=0, s=1, rz=0, rx=0, ry=0):
    STACK.append(STACK[-1] @ Matrix.Translation((x, y, z)) @ Matrix.Rotation(rad(rz), 4, "Z") @ Matrix.Rotation(rad(ry), 4, "Y") @ Matrix.Rotation(rad(rx), 4, "X") @ Matrix.Scale(s, 4))
    yield; STACK.pop()
def put(data, k, m=Matrix(), bevel=0, smooth=True):
    o = bpy.data.objects.new("o", data); bpy.context.scene.collection.objects.link(o)
    o.matrix_world = STACK[-1] @ m; data.materials.append(mat(k))
    if hasattr(data, "polygons") and smooth: data.polygons.foreach_set("use_smooth", [True] * len(data.polygons))
    if bevel:
        b = o.modifiers.new("b", "BEVEL"); b.width = bevel; b.segments = 5; b.limit_method = "ANGLE"; b.angle_limit = rad(40); b.harden_normals = True
    return o
def raw(vs, fs):
    me = bpy.data.meshes.new("m"); me.from_pydata(vs, [], fs); me.update(); return me
def T(x, y, z, rx=0, ry=0, rz=0): return Matrix.Translation((x, y, z)) @ Matrix.Rotation(rad(rz), 4, "Z") @ Matrix.Rotation(rad(ry), 4, "Y") @ Matrix.Rotation(rad(rx), 4, "X")
def box(w, d, h, x=0, y=0, z=0, k="W", b=.08, **r):
    """z is the bottom"""
    a, c, e = w / 2, d / 2, h / 2
    v = [(-a, -c, -e), (a, -c, -e), (a, c, -e), (-a, c, -e), (-a, -c, e), (a, -c, e), (a, c, e), (-a, c, e)]
    return put(raw(v, [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]), k, T(x, y, z + e, **r), min(b, a * .95, c * .95, e * .95))
def smooth(P, n=7):
    out = []
    for i in range(len(P) - 1):
        a, b, c, d = P[max(i - 1, 0)], P[i], P[i + 1], P[min(i + 2, len(P) - 1)]
        for j in range(n):
            t = j / n; out.append(tuple(max(1e-4 if q == 0 else -99, .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3)) for q in (0, 1)))
    return out + [P[-1]]
def lathe(pts, x=0, y=0, z=0, k="W", b=0, n=72, **r):
    """pts: (radius, height) from bottom to top"""
    v, f = [], []; m = len(pts)
    for i in range(n):
        t = 2 * pi * i / n; v += [(p[0] * cos(t), p[0] * sin(t), p[1]) for p in pts]
    for i in range(n):
        for j in range(m - 1): a, c = i * m + j, ((i + 1) % n) * m + j; f.append((a, c, c + 1, a + 1))
    f += [tuple(i * m for i in reversed(range(n))), tuple(i * m + m - 1 for i in range(n))]
    o = put(raw(v, f), k, T(x, y, z, **r), b); return o
def cyl(r, h, x=0, y=0, z=0, k="W", b=.06, n=72, **q): return lathe([(r, 0), (r, h)], x, y, z, k, min(b, h * .45, r * .9), n, **q)
def disc(r, d, x=0, y=0, z=0, k="W", b=.05): return cyl(r, d, x, y + d / 2, z, k, b, rx=90)      # coin standing up, faces the front
def sph(r, x=0, y=0, z=0, k="W", sz=1):
    n = 28; return lathe([(max(r * sin(pi * i / n), 1e-4), -r * sz * cos(pi * i / n)) for i in range(n + 1)], x, y, z, k)
def cone(r, h, x=0, y=0, z=0, k="W", r2=.02, b=.05, **q): return lathe([(r, 0), (r2, h)], x, y, z, k, b, **q)
def tor(R, r, x=0, y=0, z=0, k="W", a0=0, a1=360, rx=90, **q):
    n = 72; pts = [(R * cos(rad(a0 + (a1 - a0) * i / n)), R * sin(rad(a0 + (a1 - a0) * i / n)), 0) for i in range(n + (a1 - a0 < 360))]
    return tube(pts, r, k, T(x, y, z, rx=rx, **q), closed=a1 - a0 >= 360)
def tube(pts, r, k="W", m=Matrix(), closed=False, balls=True):
    c = bpy.data.curves.new("c", "CURVE"); c.dimensions = "3D"; c.bevel_depth = r; c.bevel_resolution = 8; c.use_fill_caps = True
    s = c.splines.new("POLY"); s.points.add(len(pts) - 1); s.use_cyclic_u = closed; s.use_smooth = True
    for p, q in zip(s.points, pts): p.co = (*q, 1)
    o = put(c, k, m)
    if balls and not closed:
        for q in (pts[0], pts[-1]):
            with mtx(m): sph(r, *q, k=k)
    return o
@contextmanager
def mtx(m): STACK.append(STACK[-1] @ m); yield; STACK.pop()
def ext(polys, d, x=0, y=0, z=0, k="W", b=.05, **r):
    """flat shape (x,z points; extra polys are holes) with thickness d, front at y"""
    if not isinstance(polys[0], list): polys = [polys]
    c = bpy.data.curves.new("c", "CURVE"); c.dimensions = "2D"; c.fill_mode = "BOTH"; b = min(b, d * .45); c.extrude = d / 2 - b; c.bevel_depth = b; c.bevel_resolution = 4; c.offset = -b
    for P in polys:
        s = c.splines.new("POLY"); s.points.add(len(P) - 1); s.use_cyclic_u = True
        for p, q in zip(s.points, P): p.co = (*q, 0, 1)
    return put(c, k, T(x, y + d / 2, z, **r) @ Matrix.Rotation(pi / 2, 4, "X"))
def txt(t, size, x=0, y=0, z=0, k="N", d=.1, **r):
    c = bpy.data.curves.new("t", "FONT"); c.body = t; c.font = FONT; c.size = size; c.extrude = d / 2; c.bevel_depth = .012; c.align_x = "CENTER"; c.align_y = "CENTER"
    return put(c, k, T(x, y, z, **r) @ Matrix.Rotation(pi / 2, 4, "X"))
def circ(r, cx=0, cz=0, n=64, a0=0, a1=360): return [(cx + r * cos(rad(a0 + (a1 - a0) * i / n)), cz + r * sin(rad(a0 + (a1 - a0) * i / n))) for i in range(n + (a1 - a0 < 360))]
def rr(w, h, r, cx=0, cz=0):
    p = []
    for sx, sz, a in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)): p += circ(r, cx + sx * (w / 2 - r), cz + sz * (h / 2 - r), 10, a, a + 90)
    return p
def plate(w, h, d, x=0, y=0, z=0, k="W", r=.2, b=.05, **q): return ext(rr(w, h, min(r, w / 2 - .001, h / 2 - .001)), d, x, y, z, k, b, **q)
def check(s=1, x=0, y=0, z=0, k="Y", r=.09): tube([(x - .45 * s, y, z), (x - .12 * s, y, z - .33 * s), (x + .5 * s, y, z + .36 * s)], r * s, k)
def cross(s=1, x=0, y=0, z=0, k="N", r=.09):
    for q in (1, -1): tube([(x - .32 * s, y, z - .32 * s * q), (x + .32 * s, y, z + .32 * s * q)], r * s, k)
def arrow(pts, r=.1, k="Y", head=3.2):
    a, b = Vector(pts[-2]), Vector(pts[-1]); d = (b - a).normalized(); L = r * head * 1.35
    tube([*pts[:-1], tuple(b - d * L * .5)], r, k)
    m = Matrix.Translation(b - d * L) @ d.to_track_quat("Z", "Y").to_matrix().to_4x4()
    with mtx(m): cone(r * head * .8, L, k=k, b=r * .35)
def star(r, r2, n=5): return [((r if i % 2 == 0 else r2) * sin(pi * i / n), (r if i % 2 == 0 else r2) * cos(pi * i / n)) for i in range(2 * n)]

def render(path, bg="N", w=920, h=1440, box_=(.5, .47, .74, .6), az=26, el=20, spp=48, podium=True, clear=False):
    sc = bpy.context.scene; dg = bpy.context.evaluated_depsgraph_get(); pts = []
    for o in list(sc.objects):
        e = o.evaluated_get(dg); pts += [o.matrix_world @ Vector(c) for c in e.bound_box]
    if podium:
        r = max(math.hypot(p.x, p.y) for p in pts if p.z < 1.2) * .84 if any(p.z < 1.2 for p in pts) else 1.6; r = min(max(r, 1.2), 3.4)
        kk = {"N": "S", "P": "L", "L": "P", "Y": "L"}[bg]; cyl(r + .22, .22, z=-.22, k=kk, b=.08, n=128)
        pts += [Vector((r * cos(t), r * sin(t), -.2)) for t in (0, 1.57, 3.14, 4.71)]
    zf = -.22 if podium else 0
    if not clear: fl = raw([(-90, -90, zf), (90, -90, zf), (90, 90, zf), (-90, 90, zf)], [(0, 1, 2, 3)]); put(fl, bg + 'f')
    d = Vector((sin(rad(az)) * cos(rad(el)), -cos(rad(az)) * cos(rad(el)), sin(rad(el)))); q = d.to_track_quat("Z", "Y"); R = q.to_matrix()
    X, Y = R.col[0], R.col[1]; xs = [p.dot(X) for p in pts]; ys = [p.dot(Y) for p in pts]
    bw, bh = max(xs) - min(xs), max(ys) - min(ys); u = max(bw / (box_[2] * w), bh / (box_[3] * h))        # units for each pixel
    cx = (max(xs) + min(xs)) / 2 - (box_[0] - .5) * w * u; cy = (max(ys) + min(ys)) / 2 + (box_[1] - .5) * h * u
    cam = bpy.data.cameras.new("c"); cam.type = "ORTHO"; cam.ortho_scale = u * max(w, h); cam.clip_end = 400
    co = bpy.data.objects.new("c", cam); sc.collection.objects.link(co); co.matrix_world = Matrix.Translation(X * cx + Y * cy + d * 60) @ R.to_4x4(); sc.camera = co
    sun = bpy.data.lights.new("s", "SUN"); sun.energy = 2.5; sun.angle = rad(16); so = bpy.data.objects.new("s", sun); so.rotation_euler = (rad(44), rad(-8), rad(-32)); sc.collection.objects.link(so)
    rim = bpy.data.lights.new("r", "SUN"); rim.energy = .9; rim.angle = rad(30); ro = bpy.data.objects.new("r", rim); ro.rotation_euler = (rad(58), 0, rad(135)); sc.collection.objects.link(ro)
    wd = bpy.data.worlds.new("w"); sc.world = wd; wd.use_nodes = True; b = wd.node_tree.nodes.get("Background") or wd.node_tree.nodes.new("ShaderNodeBackground"); b.inputs[0].default_value = (.86, .91, 1, 1); b.inputs[1].default_value = .55
    sc.render.engine = "CYCLES"; c = sc.cycles; c.samples = spp; c.use_denoising = True; c.max_bounces = BOUNCE; c.use_adaptive_sampling = True; c.adaptive_threshold = .04
    sc.render.resolution_x, sc.render.resolution_y = w, h; sc.view_settings.view_transform = "Standard"; sc.view_settings.look = "None"
    sc.render.film_transparent = clear; sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA" if clear else "RGB"; sc.render.filepath = path; sc.render.threads_mode = "FIXED"; sc.render.threads = THREADS
    bpy.ops.render.render(write_still=True)
