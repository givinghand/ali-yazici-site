# Türkiye il sınırlarını Natural Earth 1:10m admin-1 GeoJSON'undan (kamu malı) üretir: src/data/tr-iller.js
# Kullanım: python3 scripts/tr-iller.py ne_10m_admin_1_states_provinces.geojson
# Kaynak: https://github.com/nvkelso/natural-earth-vector/tree/master/geojson
import json, math, sys
FIX = {'Adiyaman': 'Adıyaman', 'Agri': 'Ağrı', 'Aydin': 'Aydın', 'Balikesir': 'Balıkesir', 'Diyarbakir': 'Diyarbakır', 'Elazig': 'Elazığ', 'Eskisehir': 'Eskişehir', 'Gümüshane': 'Gümüşhane', 'Istanbul': 'İstanbul', 'Izmir': 'İzmir', 'Iğdir': 'Iğdır', 'K. Maras': 'Kahramanmaraş', 'Kinkkale': 'Kırıkkale', 'Kirklareli': 'Kırklareli', 'Kirsehir': 'Kırşehir', 'Mugla': 'Muğla', 'Mus': 'Muş', 'Nevsehir': 'Nevşehir', 'Nigde': 'Niğde', 'Sanliurfa': 'Şanlıurfa', 'Sirnak': 'Şırnak', 'Tekirdag': 'Tekirdağ', 'Usak': 'Uşak', 'Zinguldak': 'Zonguldak', 'Çankiri': 'Çankırı'}
LON0, LAT1, LAT0, K = 25.6, 42.2, 39.0, 50
C = math.cos(math.radians(LAT0))
P = lambda lon, lat: ((lon - LON0) * C * K, (LAT1 - lat) * K)
def dp(pts, eps):  # Douglas–Peucker sadeleştirme
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]; dmax = 0; idx = 0
    for i in range(1, len(pts) - 1):
        p = pts[i]; dx, dy = b[0] - a[0], b[1] - a[1]; L = math.hypot(dx, dy)
        d = abs(dy * p[0] - dx * p[1] + b[0] * a[1] - b[1] * a[0]) / L if L else math.hypot(p[0] - a[0], p[1] - a[1])
        if d > dmax: dmax, idx = d, i
    return dp(pts[:idx + 1], eps)[:-1] + dp(pts[idx:], eps) if dmax > eps else [a, b]
src = [f for f in json.load(open(sys.argv[1]))['features'] if f['properties'].get('iso_a2') == 'TR']
out = []; W = H = 0
for f in src:
    g = f['geometry']; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    parts = []
    for poly in polys:
        s = dp([P(*c) for c in poly[0]], 0.35)
        if len(s) < 4: continue
        for x, y in s: W = max(W, x); H = max(H, y)
        parts.append('M' + 'L'.join(f'{x:.1f},{y:.1f}' for x, y in s[:-1]) + 'Z')
    out.append([FIX.get(f['properties']['name'], f['properties']['name']), ''.join(parts)])
out.sort(key=lambda o: o[0])
js = '// Türkiye il sınırları — Natural Earth 1:10m admin-1 (kamu malı), sadeleştirilmiş. Üretici: scripts/tr-iller.py\n'
js += f'// İzdüşüm: x = (boylam − {LON0}) × cos({LAT0}°) × {K}, y = ({LAT1} − enlem) × {K}.\n'
js += f'export const PROJ = {{ lon0: {LON0}, lat1: {LAT1}, c: {C:.6f}, k: {K}, w: {math.ceil(W)}, h: {math.ceil(H)} }};\n'
js += 'export const ILLER = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n'
open('src/data/tr-iller.js', 'w').write(js)
print(len(out), 'il,', len(js), 'bayt')
