# AS/RS yazılarının 3B çizimleri (Blender/Cycles, bpy). Ölçüler metre; x koridor boyu, y en, z yükseklik.
# Çalıştırma: python scripts/asrs-3b/sahne.py <çıktı klasörü> [ad ...]
#   <ad>.png saydam zeminli çizim, <ad>.json numaralı noktaların görsel içindeki yeri (%)
import bpy, sys, json, math, os, random
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

OUT = sys.argv[1]; SEC = sys.argv[2:]
HIZ = os.environ.get('TASLAK')
R = random.Random(4)

def rgb(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]

class Sahne:
    def __init__(s):
        bpy.ops.wm.read_factory_settings(use_empty=True)
        s.sc = bpy.context.scene; s.mats = {}; s.grup = {}; s.kalip = {}; s.nokta = []; s.soluk = False; s.sade = False; s.hepsi = []
    def mat(s, ad, renk, metal=0, puruz=.55, alfa=1):
        if s.soluk: ad, renk, metal = ad + '_s', '#aeb9c4', 0
        if ad not in s.mats:
            m = bpy.data.materials.new(ad); m.use_nodes = True
            b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
            b.inputs['Base Color'].default_value = rgb(renk); b.inputs['Metallic'].default_value = metal
            b.inputs['Roughness'].default_value = puruz; b.inputs['Alpha'].default_value = alfa
            s.mats[ad] = m
        return s.mats[ad]
    # Aynı malzemedeki çubuk ve kutular tek örgüde toplanır
    def _ekle(s, m, vs, fs):
        V, F = s.grup.setdefault(m.name, ([], [])); n = len(V); V += vs; F += [[n + i for i in f] for f in fs]
    YUZ = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    def kutu(s, m, x, y, z, a, b, c):  # köşe + boyut
        s._ekle(m, [(x, y, z), (x + a, y, z), (x + a, y + b, z), (x, y + b, z), (x, y, z + c), (x + a, y, z + c), (x + a, y + b, z + c), (x, y + b, z + c)], s.YUZ)
        s.hepsi += [(x, y, z), (x + a, y + b, z + c)]
    def cubuk(s, m, p, q, k):  # iki nokta arası kare kesit
        p, q = Vector(p), Vector(q); d = (q - p).normalized()
        u = d.cross(Vector((0, 0, 1)) if abs(d.z) < .9 else Vector((1, 0, 0))).normalized() * k / 2; v = d.cross(u).normalized() * k / 2
        c = [-u - v, u - v, u + v, -u + v]
        s._ekle(m, [tuple(p + i) for i in c] + [tuple(q + i) for i in c], s.YUZ)
    # Kopyalanan parçalar (palet, koli, kasa)
    def parca(s, ad, yap):
        ad = ad + ('_s' if s.soluk else '')
        if ad not in s.kalip:
            yedek, s.grup, h = s.grup, {}, s.hepsi; s.hepsi = []
            yap(); me = s._orgu(ad, .012); s.grup = yedek; s.hepsi = h; s.kalip[ad] = me
        return s.kalip[ad]
    def koy(s, me, x, y, z, rz=0):
        o = bpy.data.objects.new(me.name, me); o.location = (x, y, z); o.rotation_euler = (0, 0, rz); s.sc.collection.objects.link(o)
    def _orgu(s, ad, pah=0):
        me = bpy.data.meshes.new(ad); V, F, M = [], [], []
        for i, (mn, (v, f)) in enumerate(s.grup.items()):
            n = len(V); V += v; F += [[n + k for k in q] for q in f]; M += [i] * len(f); me.materials.append(bpy.data.materials[mn])
        me.from_pydata(V, [], F); me.polygons.foreach_set('material_index', M); me.update()
        if pah:
            import bmesh
            b = bmesh.new(); b.from_mesh(me); bmesh.ops.bevel(b, geom=b.edges[:], offset=pah, segments=2, affect='EDGES', clamp_overlap=True); b.to_mesh(me); b.free()
        return me
    def isaret(s, ad, x, y, z): s.nokta.append((ad, Vector((x, y, z))))

    # --- malzemeler
    def M(s, k):
        return s.mat(k, *{
            'dikme': ('#2d6cb5', .3, .4), 'kiris': ('#f08a3c', .2, .45), 'capraz': ('#7fa9d6', .4, .4), 'ray': ('#59636e', .8, .35), 'celik': ('#8d99a6', .6, .4),
            'makine': ('#f6b91e', .1, .4), 'makine2': ('#d99600', .1, .45), 'koyu': ('#2b333c', .2, .5), 'ahsap': ('#c79a62', 0, .8), 'beton': ('#cfd4d8', 0, .9), 'serit': ('#bcd9d5', 0, .9),
            'koli0': ('#d8b283', 0, .8), 'koli1': ('#5bbfb2', 0, .6), 'koli2': ('#e9e4da', 0, .6), 'koli3': ('#ea8f63', 0, .65), 'koli4': ('#7a9fd0', 0, .6),
            'kasa0': ('#2f86c9', 0, .45), 'kasa1': ('#5bbfb2', 0, .45), 'kasa2': ('#ea8f63', 0, .45), 'tepsi': ('#b9c3cc', .7, .35), 'bant': ('#39424c', .1, .5), 'rulo': ('#c8d0d7', .8, .3),
            'deprem': ('#e0383e', .1, .4), 'panel': ('#e8edf1', .1, .5), 'panel2': ('#9db4c6', .1, .5), 'olcu': ('#d81e5b', 0, .5), 'mekik': ('#17a398', .1, .4), 'ankraj': ('#454d55', .8, .3)}[k])

    # --- yükler
    def palet(s, tip='eur', yuk=1.25):
        a = .8 if tip == 'eur' else 1.0
        i = R.randrange(5)
        def yap():
            w = s.M('ahsap')
            for y in (0, .5, 1.1 - .0): s.kutu(w, -a / 2, -.6 + y, 0, a, .1, .1)
            s.kutu(w, -a / 2, -.6, .1, a, 1.2, .045)
            s.kutu(s.mat(f'sade{i}', ['#dfe3e6', '#cfd6dc', '#e9e4da', '#d8d2c4', '#c9d3dc'][i], 0, .7) if s.sade else s.M(f'koli{i}'), -a / 2 + .02, -.58, .15, a - .04, 1.16, yuk)
            s.kutu(s.M('koli2' if i != 2 else 'koli4'), -a / 2 + .012, -.588, .15 + yuk * .45, a - .024, 1.176, .05)
        return s.parca(f'pal{tip}{i}{yuk}', yap)
    def kasa(s, h=.22):
        i = R.randrange(3)
        def yap():
            m = s.M(f'kasa{i}'); s.kutu(m, -.2, -.3, 0, .4, .6, h); s.kutu(m, -.215, -.315, h - .05, .43, .63, .04); s.kutu(s.M('koli2'), -.07, -.32, h * .35, .14, .64, .07)
        return s.parca(f'kasa{i}{h}', yap)
    def tepsi(s, L=2.4):
        i = R.randrange(4)
        def yap():
            t = s.M('tepsi'); s.kutu(t, -L / 2, -.4, 0, L, .8, .03)
            for y in (-.4, .37): s.kutu(t, -L / 2, y, 0, L, .03, .09)
            for x in (-L / 2, L / 2 - .03): s.kutu(t, x, -.4, 0, .03, .8, .09)
            q = random.Random(i + 3); x = -L / 2 + .08
            while x < L / 2 - .35:
                w = q.uniform(.22, .55); w = min(w, L / 2 - .08 - x); h = q.uniform(.1, .34); d = q.uniform(.4, .66)
                s.kutu(s.M(['koli0', 'kasa0', 'koli3', 'koli1', 'koli2'][q.randrange(5)]), x, -d / 2, .03, w, d, h); x += w + .07
        return s.parca(f'tepsi{i}', yap)

    # --- raf: bir sıra. yon: koridora bakan taraf (+1 ise y büyüyen yönde)
    def raf(s, x0, n, goz, y0, d, kat, ara, taban=.35, dk=.1, kk=.1, dolu=.93, yuk='eur', adet=3, tac=.0, derin=1, kapak=True, bosluk=None):
        m, k, c = s.M('dikme'), s.M('kiris'), s.M('capraz'); H = taban + kat * ara + tac
        for i in range(n + 1):
            x = x0 + i * goz
            for y in (y0, y0 + d - dk): s.kutu(m, x - dk / 2, y, 0, dk, dk, H); s.kutu(s.M('celik'), x - dk * 1.1, y - dk * .6, 0, dk * 2.2, dk * 2.2, .025)
            z, u = taban * .5, 0; adim = max(ara, d * .9)
            while z + adim <= H + .01:
                a, b = (y0 + dk / 2, y0 + d - dk / 2) if u % 2 == 0 else (y0 + d - dk / 2, y0 + dk / 2)
                s.cubuk(c, (x, a, z), (x, b, z + adim), dk * .5); z += adim; u += 1
        for j in range(kat):
            z = taban + j * ara
            for y in (y0, y0 + d - dk): s.kutu(k, x0, y + dk * .15, z - kk, n * goz, dk * .7, kk)
            for i in range(n):
                for q in range(adet):
                    for g in range(derin):
                        if R.random() > dolu or (bosluk and bosluk(i, j)): continue
                        x = x0 + (i + (q + .5) / adet) * goz; y = y0 + d * (g + .5) / derin
                        s.koy(s.palet(yuk) if yuk in ('eur', 'std') else s.kasa() if yuk == 'kasa' else s.tepsi(goz - .2), x, y, z)
        return H
    # --- istif makinesi (koridor ekseni y, kaldırma arabası z)
    def istif(s, x, y, H, z, b=1.0, yukle=None, yon=0, cift=True):
        m, m2, k = s.M('makine'), s.M('makine2'), s.M('koyu'); w = .34 * b; u = 1.25 * b + .25
        s.kutu(m, x - u - .45 * b, y - w / 2, .18, 2 * u + .9 * b, w, .34 * b)
        for q in (-1, 1): s.kutu(k, x + q * (u + .15 * b) - .16 * b, y - .09, .1, .32 * b, .18, .3 * b)
        for q in ((-1, 1) if cift else (-1,)): s.kutu(m, x + q * u - .15 * b, y - w / 2, .5 * b, .3 * b, w, H - .5 * b)
        s.kutu(m2, x - u - .2 * b, y - w / 2, H, (2 * u if cift else .3) + .4 * b, w, .26 * b)
        s.kutu(k, x - u - .75 * b, y - w / 2 - .02, .55 * b, .42 * b, w + .04, 1.1 * b)
        G = .62 * b
        s.kutu(m2, x - u + .12 * b, y - G, z - .3 * b, 2 * u - .24 * b, 2 * G, .14 * b)
        for q in (-1, 1): s.kutu(m2, x + q * (u - .22 * b) - .06 * b, y - G, z - .2 * b, .12 * b, 2 * G, 1.0 * b)
        for q in (-.26, .26): s.kutu(k, x + q * b - .06, y - G + (yon * .75 * b), z - .12 * b, .12, 2 * G, .1 * b)
        if yukle: s.koy(yukle, x, y + yon * .75 * b, z - .02 * b)
    def rayli(s, x0, x1, y, H, k=1):
        s.kutu(s.M('ray'), x0, y - .05 * k, 0, x1 - x0, .1 * k, .12 * k); s.kutu(s.M('ray'), x0, y - .05 * k, H + .3 * k, x1 - x0, .1 * k, .12 * k)
    def konveyor(s, x0, y0, L, W=1.3, z=.6, yon='x', r=.16):
        f, u = s.M('bant'), s.M('rulo')
        a, b = (L, W) if yon == 'x' else (W, L)
        if yon == 'x':
            for y in (y0, y0 + W - .08): s.kutu(f, x0, y, z - .16, L, .08, .18)
        else:
            for x in (x0, x0 + W - .08): s.kutu(f, x, y0, z - .16, .08, L, .18)
        n = int(L / r)
        for i in range(n):
            t = (i + .5) * r
            s.kutu(u, *((x0 + t - .035, y0 + .08, z - .08, .07, W - .16, .07) if yon == 'x' else (x0 + .08, y0 + t - .035, z - .08, W - .16, .07, .07)))
        for i in range(max(2, int(L / 1.8) + 1)):
            t = .06 + i * (L - .2) / max(1, int(L / 1.8) if L > 1.8 else 1)
            if t > L: break
            for e in (0, W - .1): s.kutu(f, *((x0 + t, y0 + e, 0, .08, .08, z - .16) if yon == 'x' else (x0 + e, y0 + t, 0, .08, .08, z - .16)))
    def zemin(s, x0, y0, x1, y1, k=.35): s.kutu(s.M('beton'), x0, y0, -k, x1 - x0, y1 - y0, k)
    def olcu(s, ad, p, q, uc=(0, 0, .18), kal=.045, kay=(0, 0, 0)):
        m = s.M('olcu'); s.cubuk(m, p, q, kal); uc = Vector(uc)
        for t in (p, q): s.cubuk(m, Vector(t) - uc, Vector(t) + uc, kal)
        o = (Vector(p) + Vector(q)) / 2 + Vector(kay); s.isaret(ad, *o)

    # --- çekim
    def cek(s, ad, yon=(-1, -1.15, .72), en=1800, boy=1200, pay=1.05, hedef=None, olcek=None):
        for o in [bpy.data.objects.new('orgu', s._orgu('orgu'))]: s.sc.collection.objects.link(o)
        cd = bpy.data.cameras.new('k'); cam = bpy.data.objects.new('k', cd); s.sc.collection.objects.link(cam); s.sc.camera = cam
        cd.type = 'ORTHO'; d = Vector(yon).normalized(); rot = (-d).to_track_quat('-Z', 'Y'); cam.rotation_euler = rot.to_euler()
        sag, ust = rot @ Vector((1, 0, 0)), rot @ Vector((0, 1, 0))
        lo, hi = [min(p[i] for p in s.hepsi) for i in range(3)], [max(p[i] for p in s.hepsi) for i in range(3)]
        P = [Vector(p) for p in s.hepsi]
        P += [Vector((a, b, c)) for a in (lo[0], hi[0]) for b in (lo[1], hi[1]) for c in (lo[2],)]
        us, vs = [p.dot(sag) for p in P], [p.dot(ust) for p in P]
        eu, ev = max(us) - min(us), max(vs) - min(vs); cd.ortho_scale = (olcek or max(eu, ev * en / boy) * pay)
        mer = sag * ((max(us) + min(us)) / 2) + ust * ((max(vs) + min(vs)) / 2)
        if hedef: mer = Vector(hedef)
        cam.location = mer + d * 300; cd.clip_end = 1000
        gn = bpy.data.lights.new('g', 'SUN'); gn.energy = 3.6; gn.angle = math.radians(7); go = bpy.data.objects.new('g', gn); go.rotation_euler = Vector((.55, -.2, -1)).to_track_quat('-Z', 'Y').to_euler(); s.sc.collection.objects.link(go)
        w = bpy.data.worlds.new('w'); w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = rgb('#dfeaf5'); bg.inputs[1].default_value = .75; s.sc.world = w
        r = s.sc.render; r.engine = 'CYCLES'; c = s.sc.cycles; c.samples = 12 if HIZ else 72; c.use_denoising = True; c.max_bounces = 5; c.device = 'CPU'
        r.film_transparent = True; r.resolution_x, r.resolution_y = (en, boy); r.resolution_percentage = 50 if HIZ else 100
        r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; r.filepath = f'{OUT}/{ad}.png'
        s.sc.view_settings.view_transform = 'Standard'; s.sc.view_settings.exposure = -.25
        bpy.context.view_layer.update()
        N = {}
        for a, p in s.nokta: v = world_to_camera_view(s.sc, cam, p); N[a] = [round(v.x * 100, 2), round((1 - v.y) * 100, 2)]
        json.dump(N, open(f'{OUT}/{ad}.json', 'w')); bpy.ops.render.render(write_still=True); print('OK', ad, N, flush=True)

exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cizimler.py')).read())
for ad, f in CIZIM.items():
    if not SEC or ad in SEC: f(ad)
