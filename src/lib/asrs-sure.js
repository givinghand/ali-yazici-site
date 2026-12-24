// AS/RS süre motoru: proje süresinin kırılımı, geçmiş hava kaydından kayıp gün ve zamansal sapma.
// Maliyet motorundan bağımsızdır; girdisi hesapla() sonucundaki süreler ve public/data/hava/<plaka>.json arşividir.
// Maliyeti değiştirmez. Katsayılar src/data/asrs-kabuller.js içinde "Süre ve hava" grubundadır (T.*).
import { KABUL_MAP } from '../data/asrs-kabuller.js';

const isN = (v) => typeof v === 'number' && Number.isFinite(v);
const kab = (k) => KABUL_MAP[k].deger;
const top = (a) => a.reduce((s, v) => s + v, 0);
const AY_GUN = 365.25 / 12;

// Kayıp kalemleri: hava arşivden, diğerleri çelik montaj iş gününün yüzdesi olarak
export const KAYIP = [
  ['imalat', 'Hatalı ya da geciken üretim, malzeme', 'Faulty or late fabrication, material'],
  ['saha', 'Mobilizasyon, vinç kurulumu ve söküm', 'Mobilisation, crane set-up and dismantling'],
  ['ariza', 'Vinç arızası ve bakımı', 'Crane breakdown and maintenance'],
  ['tatil', 'Bayram ve resmî tatil', 'Public and religious holidays'],
  ['taseron', 'Taşeron, ekip ve evrak', 'Subcontractor, crew and paperwork'],
];

// Bir günün çalışılamayan payı (0, ½ ya da 1) ve nedeni: y yağış mm, r rüzgâr m/s, a/u en düşük/en yüksek °C (null = ölçüm yok)
export function gunKaybi({ y, r, a, u }) {
  const f = (v, tam, yarim) => (!isN(v) ? 0 : v >= tam ? 1 : v >= yarim ? 0.5 : 0);
  const pay = {
    yagis: f(y, kab('T.yagTam'), kab('T.yagYarim')),
    ruzgar: f(r, kab('T.ruzTam'), kab('T.ruzYarim')),
    soguk: isN(u) && u <= kab('T.sicTam') ? 1 : isN(a) && a <= kab('T.sicYarim') ? 0.5 : 0,
  };
  const kayip = Math.max(pay.yagis, pay.ruzgar, pay.soguk);
  return { kayip, neden: kayip ? Object.keys(pay).find((k) => pay[k] === kayip) : null };
}

// Arşivi gün gün açar
export function havaGunleri(H) {
  const t0 = Date.parse(`${H.bas}T00:00:00Z`), on = (v) => (isN(v) ? v / 10 : null);
  return H.y.map((_, i) => {
    const g = { tarih: new Date(t0 + i * 864e5).toISOString().slice(0, 10), y: on(H.y[i]), r: on(H.r[i]), a: H.a[i], u: H.u[i] };
    return { ...g, olcum: [g.y, g.r, g.a, g.u].some(isN), ...gunKaybi(g) };
  });
}

// Takvim ayı × arşiv yılı özeti. Ölçümü eksik aylar ay uzunluğuna oranlanır; hafta tatiline denk gelen kayıp sayılmaz.
export function havaAylari(H) {
  const isPay = kab('F.isGunu') / AY_GUN, grup = {};
  for (const g of havaGunleri(H)) (grup[g.tarih.slice(0, 7)] ||= []).push(g);
  const out = Array.from({ length: 12 }, () => []);
  for (const [ay, gs] of Object.entries(grup)) {
    const v = gs.filter((g) => g.olcum), k = v.length ? gs.length / v.length : 0;
    const say = (f) => v.filter(f).length * k, kay = (n) => top(v.filter((g) => g.neden === n).map((g) => g.kayip)) * k * isPay;
    const o = { ay, mm: top(v.map((g) => g.y || 0)) * k, yagisli: say((g) => g.y >= 1), ruzgarli: say((g) => g.r >= kab('T.ruzYarim')), donlu: say((g) => isN(g.a) && g.a < 0), enRuz: Math.max(0, ...v.map((g) => g.r || 0)), yagis: kay('yagis'), ruzgar: kay('ruzgar'), soguk: kay('soguk') };
    o.kayip = o.yagis + o.ruzgar + o.soguk;
    out[Number(ay.slice(5)) - 1].push(o);
  }
  return out;
}

// Fazlar: başlangıç ve bitiş, projenin başından ay olarak
export function fazlar(P, M, { makine = 0, konveyor = true } = {}) {
  const disi = Math.max(0, P - M), S = disi * (1 - kab('T.son')), E = Math.min(P, S + M), son = P - E;
  const srm = makine > 0 ? Math.min(makine * kab('T.srmAy'), M * kab('T.srmUst')) : 0;
  const srmSon = E + son * 0.4, srmBas = Math.max(S, srmSon - srm), testBas = srm ? srmBas + (srmSon - srmBas) / 2 : E;
  const f = (k, tr, en, b, s) => ({ k, tr, en, bas: b, son: s, ay: s - b });
  const g = (k, tr, en, alt) => { const a = alt.filter((x) => x && x.ay > 0); return { ...f(k, tr, en, Math.min(...a.map((x) => x.bas)), Math.max(...a.map((x) => x.son))), alt: a }; };
  const L = [
    disi > 0 && g('hazirlik', 'Tasarım ve üretim', 'Design and fabrication', [
      f('tasarim', 'Tasarım, onay ve sipariş', 'Design, approval and ordering', 0, S * kab('T.tasarim')),
      f('imalat', 'Üretim ve sevkiyat', 'Fabrication and delivery', S * kab('T.imalatBas'), S + M * kab('T.imalatSon'))]),
    g('montaj', 'Montaj süresi', 'Installation', [
      f('mob', 'Mobilizasyon ve kule vinç kurulumu', 'Mobilisation and tower crane set-up', Math.max(0, S - kab('T.mob')), S),
      f('celik', 'Çelik montaj', 'Steel erection', S, E),
      srm > 0 && f('makine', 'Ray ve istif makinesi montajı', 'Rail and stacker crane installation', srmBas, srmSon),
      konveyor && f('konveyor', 'Konveyör, elektrik ve otomasyon', 'Conveyors, electrical and automation', srm ? srmBas + (srmSon - srmBas) / 3 : E - M / 4, E + son * 0.7)]),
    P > testBas && g('test', 'Test ve devreye alma', 'Testing and commissioning', [f('devreye', 'Koridor testleri, SAT ve teslim', 'Aisle tests, SAT and handover', testBas, P)]),
  ].filter(Boolean);
  return { P, M, S, E, liste: L };
}

const ayEkle = (yil, ay, n) => { const i = yil * 12 + (ay - 1) + n; return [Math.floor(i / 12), (((i % 12) + 12) % 12) + 1]; };
// Başlangıçtan n ay sonrası, YYYY-MM-DD (kesirli ay gün olarak)
export function tarihEkle(yil, ay, n) {
  const t = Math.floor(n + 1e-9), [y, m] = ayEkle(yil, ay, t);
  return new Date(Date.UTC(y, m - 1, 1) + Math.round((n - t) * AY_GUN) * 864e5).toISOString().slice(0, 10);
}
// Verilen başlangıç ayında çelik montaj penceresine düşen hava kaybı; her arşiv yılı ayrı bir örnek
function pencere(HA, F, ay) {
  const n = Math.max(...HA.map((x) => x.length)), aylar = [], ornek = Array(n).fill(0);
  for (let i = 0; i < Math.ceil(F.P - 1e-9); i++) {
    const m = (ay - 1 + i) % 12, pay = Math.max(0, Math.min(i + 1, F.E) - Math.max(i, F.S)), L = HA[m];
    const ort = (k) => top(L.map((x) => x[k])) / L.length;
    aylar.push({ i, m: m + 1, pay, mm: ort('mm'), yagisli: ort('yagisli'), ruzgarli: ort('ruzgarli'), donlu: ort('donlu'), yagis: ort('yagis') * pay, ruzgar: ort('ruzgar') * pay, soguk: ort('soguk') * pay, kayip: ort('kayip') * pay });
    ornek.forEach((_, j) => { ornek[j] += (L[j] ?? L[L.length - 1]).kayip * pay; });
  }
  return { aylar, ornek, ort: top(ornek) / n };
}

// o = { yil, ay, alan: '' | 'acik' | 'kapali', imalat, saha, ariza, tatil, taseron, telafi } (yüzdeler; boşsa kütüphane), H = il hava arşivi
export function sureAnaliz(R, S, o, H) {
  const P = R?.turetilen?.projeSure, M = R?.turetilen?.sure;
  if (!R || R.anaEksik?.length || !isN(P) || !isN(M) || P <= 0 || M <= 0) return null;
  const LIB = S.kutuphane !== false, akt = (k) => !!R.satirlar.find((x) => x.kod === k)?.aktif;
  const makine = akt('MK-01') || akt('MK-09') ? (akt('MK-01') ? R.turetilen.crane : S.proje.koridor) : 0;
  const F = fazlar(P, Math.min(M, P), { makine: isN(makine) ? makine : S.proje.koridor || 0, konveyor: akt('MK-04') });
  // Rack-clad yapıda cepheyi rafın kendisi taşır, çelik montaj açık havada yapılır; diğer tiplerde raf kapalı binaya kurulur
  const acik = o.alan === 'acik' || (o.alan !== 'kapali' && S.proje.depoTipi === 'rackclad');
  const gunAy = kab('F.isGunu'), isGun = F.M * gunAy;
  const HA = H ? havaAylari(H) : null, W = HA ? pencere(HA, F, o.ay) : null;
  const oran = (k) => (isN(o[k]) && o[k] >= 0 && o[k] <= 100 ? o[k] : LIB ? kab(`T.${k}`) : null);
  const satir = [
    { k: 'hava', tr: 'Hava: yağış, rüzgâr, don', en: 'Weather: rain, wind, frost', gun: !acik ? 0 : W ? W.ort : null },
    ...KAYIP.map(([k, tr, en]) => { const p = oran(k); return { k, tr, en, pay: p, gun: p === null ? null : (isGun * p) / 100 }; }),
  ];
  const brut = top(satir.map((x) => x.gun || 0)), telafiPay = oran('telafi') ?? 0, telafi = (brut * telafiPay) / 100, net = brut - telafi;
  const bitis = (n) => { const d = new Date(Date.parse(tarihEkle(o.yil, o.ay, n)) - 864e5); return d.toISOString().slice(0, 10); };
  // Başka aylarda başlansaydı hava kaybı ne olurdu
  const secenek = HA && acik ? Array.from({ length: 12 }, (_, i) => ({ m: i + 1, gun: pencere(HA, F, i + 1).ort })) : null;
  return {
    ...F, acik, isGun, satir, brut, telafiPay, telafi, net, netAy: net / gunAy, beklenen: P + net / gunAy, celikBas: tarihEkle(o.yil, o.ay, F.S), celikSon: bitis(F.E),
    bitis: { plan: bitis(P), beklenen: bitis(P + net / gunAy) }, hava: W && { ...W, enAz: Math.min(...W.ornek), enCok: Math.max(...W.ornek) }, secenek, uyum: P >= M,
  };
}
