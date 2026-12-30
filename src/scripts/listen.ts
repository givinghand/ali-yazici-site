// Yazıları sesli dinleme (Listen.astro). Sayfanın hazır ses dosyası varsa (/ses/…, scripts/ses) o çalınır:
// her cihazda aynı ses, atlamasız. Dosya yoksa ya da metin değiştiyse cihazın konuşma sentezi (Web Speech API) okur.
// - Metin, sayfadaki sırayla paragraf/başlık/madde bloklarına, bloklar da kısa cümle parçalarına bölünür
//   (Chrome uzun tek parçayı ~15 sn sonra kesiyor).
// - Duraklatma, tarayıcıların pause/resume hatalarından kaçınmak için iptal + aynı parçadan yeniden başlatmadır.
// - Okunan blok vurgulanır; ekran dışındaysa ortaya kaydırılır, ekrana sığmayan uzun blokta okunan yer izlenir.
//   Okur kendisi kaydırdıysa sayfa geri çekilmez: okunan yer yeniden görününce, bir düğmeye basınca ya da
//   15 sn hareketsizlikten sonra takip sürer.
// - Yalnız kadın sesi: metni değişip dosyası henüz yenilenmemiş sayfada eski dosya çalınır; dosyası hiç olmayan
//   sayfada cihazın kadın sesi okur, o da yoksa "ses hazırlanıyor" notu çıkar (erkek sesiyle okunmaz).
// - Birim, kısaltma, formül ve sayılar lib/seslendir.js'teki konuşma karşılıklarıyla okunur.
// - Tablo önce tek cümleyle özetlenir, sonra satır satır okunur.
// - Dinleme açıkken bir paragrafa tıklamak oradan devam ettirir.

import { m, virgul, yerel } from './dil';
import { seslendir, tabloOzet } from '../lib/seslendir.js';

type Clean = () => void;
type Chunk = { t: string; b: number; c: number; s?: number; e?: number }; // metin, blok sırası (dosyada karşılığı olmayan kesitte -1), öncesindeki karakter (ses dosyasında saniye) sayısı, dosyadaki başlangıç ve bitiş
// Hazır ses dosyasında bir bloğun yeri, okunan metnin özetiyle bulunur (scripts/ses/metin.mjs aynı işlevi kullanır)
const ozet = (t: string) => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x01000193); return (h >>> 0).toString(36) + '.' + t.length; };

const BLOCKS = 'h1,h2,h3,h4,h5,p,summary,li,blockquote,dt,dd,table,.kn,.tbl-cap';
const SKIP = 'figure,pre,nav,.ptoc,.chips,[aria-hidden="true"],.listen,.kicker,.czt';
const RATES = [1, 1.25, 1.5, 1.75, 2, 0.8];

const metin = (el: HTMLElement) => {
  const c = el.cloneNode(true) as HTMLElement;
  c.querySelectorAll('.hlink,sup,svg,[aria-hidden="true"]').forEach((n) => n.remove());
  return (c.textContent || '').replace(/\s+/g, ' ').trim();
};
function clean(el: HTMLElement, lang: string) {
  if (el.matches('table')) {
    const bas = [...el.querySelectorAll('thead th, thead td')].map((h) => (h.textContent || '').replace(/\s+/g, ' ').trim());
    return seslendir(tabloOzet(bas, el.querySelectorAll('tbody tr').length, lang), lang);
  }
  if (el.matches('tr')) { // "Süre: 0,5 saat" biçiminde, sütun başlığıyla birlikte
    const bas = [...(el.closest('table')?.querySelectorAll('thead th, thead td') || [])].map((h) => (h.textContent || '').trim());
    return seslendir([...el.children].map((c, i) => { const v = (c.textContent || '').replace(/\s+/g, ' ').trim(); return v && (i && bas[i] ? `${bas[i]}: ${v}` : v); }).filter(Boolean).join('; ') + '.', lang);
  }
  const c = el.cloneNode(true) as HTMLElement;
  c.querySelectorAll('.hlink,sup,svg,script,style,[aria-hidden="true"],ul,ol').forEach((n) => n !== c && n.remove());
  if (c.matches('.kn, .dt-orn')) c.querySelector(':scope > b:first-child')?.append('. '); // "Örnek" etiketi metne yapışmasın
  let t = (c.textContent || '').replace(/\s+/g, ' ').trim();
  t = t.replace(/[→⟶➝]/g, ', ').replace(/[#*_|]/g, ' ').replace(/\s+([,.;:!?])/g, '$1').replace(/\s{2,}/g, ' ');
  if (t && (/^H\d$/.test(el.tagName) || el.matches('.tbl-cap')) && !/[.!?:…]$/.test(t)) t += '.';
  return seslendir(t, lang);
}

// Bir bloğu ~160 karakteri geçmeyen parçalara böler: önce cümleler, uzun cümle noktalı virgül,
// iki nokta ve virgüllerden, gerekirse boşluklardan; kısa parçalar sınırı aşmadan birleştirilir.
const MAX = 160; // yavaş hızda da tarayıcının ~15 sn kesme sınırının altında kalır
function greedy(parts: string[], out: string[]) {
  let cur = '';
  for (const p of parts) {
    if (cur && (cur + ' ' + p).length > MAX) { out.push(cur); cur = p; } else cur = cur ? cur + ' ' + p : p;
  }
  if (cur) out.push(cur);
}
function pieces(t: string) { // "2. ölçüm" gibi sıra sayılarındaki nokta cümle sonu sayılmaz
  const sent = (t.match(/(?:[^.!?…]|(?<=\d)\.(?=\s\p{Ll})|[.!?…](?![.!?…]*(?:\s|$)))+(?:[.!?…]+|$)/gu) || [t]).map((x) => x.trim()).filter(Boolean);
  const flat: string[] = [];
  for (const x of sent) {
    if (x.length <= MAX) { flat.push(x); continue; }
    const sub: string[] = [];
    for (const c of x.split(/(?<=[;:,])\s+/)) {
      if (c.length <= MAX) sub.push(c);
      else greedy(c.split(/\s+/), sub);
    }
    greedy(sub, flat);
  }
  const out: string[] = [];
  greedy(flat, out);
  return out;
}

const KADIN = /emel|yelda|seda|sonia|libby|maisie|aria|jenny|michelle|samantha|serena|kate|martha|zira|hazel|susan|female|salma|zariyah|hoda|laila|katja|amala|anna|petra|elvira|helena|m[oó]nica|paulina|denise|hortense|amelie|audrey|svetlana|irina|milena|katya/i;
const ERKEK = /tolga|ahmet|cem\b|eddy|reed|rocko|grandpa|fred\b|albert|ralph|junior|aaron|gordon|rishi|maged|tarik|yannick|markus|martin|diego|juan|carlos|nicolas|yuri|ryan|thomas|george|david|mark|daniel|arthur|guy\b|\bmale|hamed|shakir|naayf|conrad|killian|stefan|alvaro|pablo|jorge|henri|paul\b|claude|dmitry|pavel|yuri/i;
function pickVoice(lang: string) {
  const vs = speechSynthesis.getVoices();
  const base = lang.slice(0, 2).toLowerCase();
  const pref = base === 'tr' ? 'tr-tr' : base === 'en' ? 'en-gb' : '';
  const score = (v: SpeechSynthesisVoice) => {
    const l = v.lang.replace('_', '-').toLowerCase(), n = v.name;
    let s = 0;
    // Kadın sesi tercih edilir; tarayıcı cinsiyet bildirmediği için bilinen ses adlarına bakılır
    if (KADIN.test(n)) s += 10; else if (ERKEK.test(n)) s -= 5;
    if (/natural|neural|online/i.test(n)) s += 6;
    if (/google/i.test(n)) s += 4;
    if (/premium|enhanced|siri/i.test(n)) s += 3;
    if (l === pref) s += 2; else if (l === 'en-us') s += 1;
    if (v.localService === false) s += 1;
    if (/compact|eloquence|espeak/i.test(n)) s -= 4;
    return s;
  };
  // Erkek olduğu bilinen sesler hiç kullanılmaz; adı tanınmayan Microsoft sesleri de (Windows'ta çoğu erkek) elenir
  return vs.filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith(base) && (KADIN.test(v.name) || (!ERKEK.test(v.name) && !/microsoft/i.test(v.name))))
    .sort((a, b) => score(b) - score(a))[0] || null;
}

const voicesReady = () => new Promise<void>((res) => {
  if (speechSynthesis.getVoices().length) return res();
  const t = setTimeout(res, 1200);
  speechSynthesis.addEventListener('voiceschanged', () => { clearTimeout(t); res(); }, { once: true });
});

export function listen(): Clean {
  const box = document.querySelector<HTMLElement>('[data-listen]');
  if (!box) return () => {};
  const tts = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  const synth: any = tts ? window.speechSynthesis : { cancel() {}, speaking: false, pending: false };
  const lang = document.documentElement.lang || 'tr';

  // Okunacak bloklar, sayfa sırasıyla
  const blocks: HTMLElement[] = [];
  const seen = new Set<HTMLElement>();
  (box.dataset.read || '').split('|').forEach((sel) => {
    document.querySelectorAll<HTMLElement>(sel.trim()).forEach((root) => {
      const list = root.matches(BLOCKS) ? [root] : [...root.querySelectorAll<HTMLElement>(BLOCKS)];
      for (const el of list) {
        if (seen.has(el) || el.closest(SKIP) || (!el.matches('table') && el.closest('table'))) continue;
        // Başka bir bloğun içindeki blok (alıntıdaki p, maddedeki p) bir kez okunur; iç içe maddeler ayrı okunur
        const up = el.parentElement?.closest(BLOCKS);
        if (up && up !== root && root.contains(up) && !(el.matches('li') && up.matches('li'))) continue;
        seen.add(el); blocks.push(el);
        if (el.matches('table')) blocks.push(...el.querySelectorAll<HTMLElement>('tbody tr'));
      }
    });
  });
  const chunks: Chunk[] = [];
  const first: number[] = []; // her bloğun ilk parça sırası
  let chars = 0;
  const live: HTMLElement[] = [];
  const sec: string[] = []; // her bloğun bağlı olduğu başlık (çubukta gösterilir)
  // Ses dosyası üretimi okunacak metni buradan alır (tablo satırları dahil)
  (box as any).ayMetin = () => blocks.map((el) => clean(el, lang)).filter(Boolean).map((t) => ({ h: ozet(t), t }));
  let ses: [string, number, number][] | null = null; // hazır ses dosyasının kesitleri: metin özeti, başlangıç, bitiş
  const audio = new Audio();
  audio.preload = 'none';
  const kur = () => {
    chars = 0; chunks.length = first.length = live.length = sec.length = 0;
    let head = '';
    const ozetler: string[] = [];
    blocks.forEach((el) => {
      const t = clean(el, lang);
      if (!t) return;
      const b = live.length;
      if (/^H[12]$/.test(el.tagName)) head = metin(el);
      sec.push(head);
      live.push(el);
      if (ses) { ozetler.push(ozet(t)); return; }
      first.push(chunks.length);
      for (const p of pieces(t)) { chunks.push({ t: p, b, c: chars }); chars += p.length + 1; }
    });
    // Hazır dosyada sıra dosyanındır. Her kesit, sayfada ileriye doğru aranan aynı metinli blokla eşlenir;
    // böylece yinelenen satırlar karışmaz ve vurgu geriye sıçramaz
    let son = 0;
    ses?.forEach(([h, s, e]) => {
      const b = ozetler.indexOf(h, son);
      if (b >= 0) { son = b + 1; first[b] = chunks.length; }
      chunks.push({ t: '', b, c: chars, s, e }); chars += e - s;
    });
    blocks.forEach((el) => el.classList.toggle('ls-blk', live.includes(el)));
  };
  kur();
  if (!chunks.length) return () => {};

  const $ = <T extends HTMLElement>(s: string) => box.querySelector<T>(s)!;
  const play = $<HTMLButtonElement>('.ls-play'), back = $<HTMLButtonElement>('.ls-back'), fwd = $<HTMLButtonElement>('.ls-fwd');
  const rateB = $<HTMLButtonElement>('.ls-rate'), stopB = $<HTMLButtonElement>('.ls-stop');
  const lbl = $('.ls-lbl'), time = $('.ls-time'), bar = $('.ls-track i'), note = $<HTMLElement>('.ls-note');
  const WPM = 155;
  const unit = m('dk', 'min');
  const idleLbl = lbl.textContent || '';

  let rate = Number(localStorage.getItem('ay-rate')) || 1;
  if (!RATES.includes(rate)) rate = 1;
  let state: 'idle' | 'play' | 'pause' = 'idle';
  let i = 0, tok = 0, fails = 0, cur: HTMLElement | null = null, lastUser = 0, voice: SpeechSynthesisVoice | null = null, voiceDone = false;
  const keep = new Set<SpeechSynthesisUtterance>(); // Safari/Chrome: referansı tutulmayan ifade "end" vermeden kaybolabiliyor

  const fmtRate = (r: number) => `${String(r).replace('.', virgul() ? ',' : '.')}×`;
  const left = (k: number) => {
    if (ses) return Math.max(1, Math.round((chars - (chunks[k]?.c || 0)) / 60 / rate));
    const w = chunks.slice(k).reduce((n, c) => n + c.t.split(/\s+/).length, 0);
    return Math.max(1, Math.round(w / (WPM * rate)));
  };
  // Geniş ekranda oynatıcı yazının solunda dikey durur ve yazı boyunca ekranda kalır. Yanında yer olmayan dar ekranda
  // yazının başında durur, dinlerken ekranın altına iner. Her iki durumda da body'ye taşınır, çünkü camlı ya da
  // dönüşümlü bir üst kutunun içinde "fixed" ekrana göre durmaz; akıştaki yerini (gerekirse) boş kutu tutar.
  const yer = document.createElement('div');
  const panel = box.closest<HTMLElement>('.dt-m, .pp-sheet') || document.querySelector<HTMLElement>('main .prose');
  const tasi = (govdeye: boolean, yerTut: boolean) => {
    const odak = box.contains(document.activeElement) ? (document.activeElement as HTMLElement) : null;
    if (govdeye && !yer.isConnected) {
      const h = box.offsetHeight, mb = getComputedStyle(box).marginBottom;
      box.before(yer); document.body.append(box);
      yer.style.height = yerTut ? `${h}px` : ''; yer.style.marginBottom = yerTut ? mb : '';
    } else if (!govdeye && yer.isConnected) yer.replaceWith(box);
    else { if (!yerTut) yer.style.height = yer.style.marginBottom = ''; return; }
    odak?.focus({ preventScroll: true });
  };
  // Dar ekran: oynatıcı ekrandan çıkınca sağ üstte oynat düğmesi belirir; okuma sürerken aynı yerden sola açılan ince çubuk olur
  const dar = matchMedia('(max-width: 960px)'), az = matchMedia('(prefers-reduced-motion: reduce)');
  // Yapışkan menünün, açıksa altındaki içindekiler şeridinin alt kenarı
  const ustKenar = () => (document.querySelector<HTMLElement>('.nav')?.getBoundingClientRect().bottom || 0) + (document.querySelector<HTMLElement>('.subnav.show')?.offsetHeight || 0);
  let kapaniyor = 0;
  const fab = document.createElement('button');
  fab.type = 'button'; fab.className = 'ls-fab';
  fab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>';
  document.body.append(fab);
  const yerlestir = () => {
    const p = panel?.getBoundingClientRect(), oynuyor = state !== 'idle';
    // Yazının başladığı kenar: Arapçada sağ, sağ sütun orada solda kalır
    const sagda = document.documentElement.dir === 'rtl', en = document.documentElement.clientWidth;
    const bos = p ? (sagda ? en - p.right : p.left) : 0;
    // Çubuk rem ile ölçülür: geniş ekranda kök yazı boyutuyla birlikte büyür
    const k = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
    const yan = bos >= 72 * k && innerHeight >= 480; // 56 px çubuk ve iki yanında boşluk
    if (yan !== box.classList.contains('side')) { tasi(false, false); box.classList.remove('side'); }
    const ust = ustKenar();
    box.style.setProperty('--ls-ust', `${Math.round(ust)}px`);
    fab.style.setProperty('--ls-ust', `${Math.round(ust)}px`);
    // Oynatıcının akıştaki yeri menünün arkasında kaldı mı
    const disarida = !yan && (yer.isConnected ? yer : box).getBoundingClientRect().bottom < ust;
    let cubuk = !yan && oynuyor && (!dar.matches || disarida);
    // Durdurunca ince çubuk önce sağdaki düğmeye doğru toplanır
    if (!oynuyor && !yan && disarida && dar.matches && !az.matches && box.classList.contains('on')) {
      cubuk = true;
      if (!kapaniyor) { box.classList.add('kapan'); kapaniyor = window.setTimeout(() => { box.classList.remove('kapan', 'on'); kapaniyor = 0; yerlestir(); }, 300); }
    } else { if (kapaniyor) clearTimeout(kapaniyor); kapaniyor = 0; box.classList.remove('kapan'); }
    tasi(yan || cubuk, !yan);
    box.classList.toggle('side', yan);
    box.classList.toggle('oynar', oynuyor);
    box.classList.toggle('on', yan ? oynuyor : cubuk);
    document.documentElement.classList.toggle('listen-dock', cubuk && !dar.matches);
    const ara = Math.min(24 * k, bos - 64 * k);
    let x = yan ? (sagda ? p!.right + ara : p!.left - 56 * k - ara) : 0;
    // Sayfa başlığı ekrandayken (yazı henüz aşağıda) çubuk başlık metninin de soluna çekilir
    const h1 = yan && p!.top > innerHeight * 0.6 ? document.querySelector('.phead h1, .pp-head h1') : null;
    if (h1) x = sagda ? Math.min(en - 64 * k, Math.max(x, h1.getBoundingClientRect().right + 16)) : Math.max(8, Math.min(x, h1.getBoundingClientRect().left - 72 * k));
    box.style.left = yan ? `${Math.round(x)}px` : '';
    box.classList.toggle('gor', yan && (oynuyor || (p!.top < innerHeight * 0.6 && p!.bottom > innerHeight * 0.5)));
    fab.setAttribute('aria-label', play.dataset.lPlay || '');
    fab.classList.toggle('gor', disarida && !oynuyor && !kapaniyor && !!p && p.bottom > innerHeight * 0.3);
  };
  let kare = 0;
  const iz = () => { if (!kare) kare = requestAnimationFrame(() => { kare = 0; if (!box.hidden) yerlestir(); }); };
  const ui = () => {
    yerlestir();
    box.classList.toggle('playing', state === 'play');
    document.documentElement.classList.toggle('listen-on', state !== 'idle');
    const l = state === 'play' ? play.dataset.lPause : state === 'pause' ? play.dataset.lResume : play.dataset.lPlay;
    play.setAttribute('aria-label', l || '');
    play.setAttribute('aria-pressed', String(state === 'play'));
    stopB.hidden = state === 'idle';
    back.disabled = fwd.disabled = state === 'idle';
    rateB.textContent = fmtRate(rate);
    lbl.textContent = state === 'idle' ? idleLbl : sec[chunks[i].b] || idleLbl;
    const sure = `${left(state === 'idle' ? 0 : i)} ${unit}`;
    time.textContent = state === 'idle' ? sure : m('{a} kaldı', '{a} left', sure);
    bar.style.setProperty('--p', state === 'idle' ? '0' : (chunks[i].c / chars).toFixed(4));
  };
  const mark = (el: HTMLElement | null) => {
    if (cur === el) return;
    cur?.classList.remove('ls-now');
    cur = el;
    if (!el) return;
    el.classList.add('ls-now');
    // Kapalı bir sorunun ya da kartın içi okunuyorsa o açılır
    const kapali = el.querySelector('details:not([open])') || el.closest('details:not([open])');
    if (kapali) (kapali as HTMLDetailsElement).open = true;
    takip();
  };
  // Okunan yeri ekranda tutar: görünmüyorsa, yapışkan üst çubuklarla alttaki oynatıcının arasına ortalar
  let sonKaydirma = 0;
  const takip = () => {
    if (!cur) return;
    const r = cur.getBoundingClientRect();
    if (!r.height) return; // gizli öğe: sayfa boşa kaydırılmaz
    const ust = dar.matches && !box.classList.contains('side') ? ustKenar() + 62 : 130, alt = innerHeight - (document.documentElement.classList.contains('listen-dock') ? 100 : 30);
    const uzun = r.height > alt - ust;
    let orta = (r.top + r.bottom) / 2, gorunur = r.top >= ust && r.bottom <= alt;
    if (uzun) { // uzun blok: okunan yerin bloktaki oranı
      const c = chunks[i], b = c.b;
      const oran = state !== 'play' ? 0 : ses ? (audio.currentTime - c.s!) / (c.e! - c.s!) : (c.c + off - chunks[first[b]].c) / ((chunks[first[b + 1]]?.c ?? chars) - chunks[first[b]].c);
      orta = r.top + r.height * Math.max(0, Math.min(1, oran || 0));
      gorunur = orta >= ust + 30 && orta <= alt - 60;
    }
    // Okur başka yere kaydırdıysa geri çekilmez: okunan yer yeniden görünene ya da 15 sn geçene kadar beklenir
    if (lastUser && (Date.now() - lastUser > 15000 || (gorunur && Date.now() - lastUser > 2000))) lastUser = 0;
    if (lastUser || gorunur || Date.now() - sonKaydirma < 900) return;
    let kutu = cur.parentElement; // yayın panelinde sayfa değil panel kayar
    while (kutu && kutu !== document.body && !(kutu.scrollHeight > kutu.clientHeight && /auto|scroll/.test(getComputedStyle(kutu).overflowY))) kutu = kutu.parentElement;
    const fark = orta - (ust + alt) / 2;
    if (Math.abs(fark) <= 8) return;
    sonKaydirma = Date.now();
    (kutu && kutu !== document.body ? kutu : window).scrollBy({ top: fark, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  // Okunan parçada kalınan yer (ses motoru sözcük olayı veriyorsa): devam ederken baş tarafı yinelenmez
  let off = 0, errK = -1, sessiz = 0;
  // Hazır dosyada çalma: from verilmişse (saniye) kaldığı yerden sürer
  const cal = (k: number, from: number) => {
    const my = ++tok;
    i = Math.max(0, Math.min(k, chunks.length - 1));
    audio.currentTime = from || chunks[i].s!;
    audio.playbackRate = rate;
    state = 'play';
    mark(live[chunks[i].b] || null);
    ui();
    audio.play().catch((e) => { if (my !== tok || e.name === 'AbortError') return; if (e.name === 'NotAllowedError') { state = 'pause'; off = audio.currentTime; ui(); } else sesiBirak(); });
  };
  // Dosya çalınamazsa cihaz sesine dönülür
  const sesiBirak = () => {
    const b = state === 'idle' ? 0 : Math.max(0, chunks[i].b), oynuyor = state === 'play';
    halt(); ses = null; kur();
    if (!tts) { state = 'idle'; box.hidden = true; return; }
    off = 0; i = first[b] || 0;
    state = 'idle'; ui();
    if (oynuyor) start(i);
  };
  audio.addEventListener('error', () => { if (ses) sesiBirak(); });
  audio.addEventListener('timeupdate', () => {
    if (!ses || state !== 'play' || audio.seeking || audio.currentTime < chunks[i].e!) return;
    const n = chunks[i + 1];
    if (!n) { stop(true); return; }
    if (audio.currentTime >= n.s! - .3) { i++; mark(live[n.b] || null); ui(); }
  });
  audio.addEventListener('ended', () => { if (ses && state === 'play') stop(true); });
  // Kilit ekranı, kulaklık düğmesi ya da arama sesi durdurursa düğme de güncellenir
  audio.addEventListener('pause', () => { if (ses && state === 'play' && audio.paused && !audio.ended) { state = 'pause'; off = audio.currentTime; ui(); } });
  const speak = (k: number, from = 0) => {
    if (ses) return cal(k, from);
    const my = ++tok;
    i = Math.max(0, Math.min(k, chunks.length - 1));
    const ch = chunks[i];
    off = from; sessiz = 0;
    const u = new SpeechSynthesisUtterance(ch.t.slice(from));
    u.onboundary = (e) => { if (my === tok && e.name !== 'sentence') off = from + e.charIndex; };
    u.lang = voice?.lang || (lang.slice(0, 2) === 'ar' ? 'ar-SA' : yerel());
    if (voice) u.voice = voice;
    u.rate = rate;
    u.onstart = () => { fails = 0; if (my === tok) { mark(live[ch.b]); ui(); } };
    u.onend = () => {
      keep.delete(u);
      if (my !== tok) return;
      if (i + 1 < chunks.length) speak(i + 1); else stop(true);
    };
    u.onerror = (e) => {
      keep.delete(u);
      if (my !== tok || e.error === 'interrupted' || e.error === 'canceled') return;
      // Geçici hatada parça atlanmaz, kaldığı yerden bir kez daha denenir
      if (errK !== i && e.error !== 'not-allowed' && e.error !== 'synthesis-unavailable') { errK = i; speak(i, off); return; }
      // Ses motoru hiç çalışmıyorsa parçaları boşuna tüketmeden durur ve not düşer
      if (++fails >= 2 || e.error === 'not-allowed' || e.error === 'synthesis-unavailable') { stop(); note.textContent = note.dataset.lNoengine || ''; note.hidden = false; return; }
      if (i + 1 < chunks.length) speak(i + 1); else stop();
    };
    keep.add(u);
    state = 'play';
    mark(live[ch.b]);
    ui();
    synth.speak(u);
    if (synth.paused) synth.resume();
  };
  const halt = () => { tok++; synth.cancel(); if (ses) audio.pause(); };
  // Bazı tarayıcılar "bitti" olayını hiç göndermiyor: motor 3 sn sessiz kalırsa sıradaki parçaya geçilir
  const bekci = setInterval(() => {
    if (state === 'play') takip(); // okur başka yere kaydırdıysa ya da uzun blokta okuma ilerlediyse
    if (ses || state !== 'play' || synth.speaking !== false || synth.pending) { sessiz = 0; return; }
    if (++sessiz < 3) return;
    halt();
    if (i + 1 < chunks.length) speak(i + 1); else stop(true);
  }, 1000);
  function stop(finished = false) {
    halt();
    state = 'idle';
    mark(null);
    i = 0;
    ui();
    if (finished) { box.classList.add('done'); setTimeout(() => box.classList.remove('done'), 2400); }
  }
  let dosya: Promise<unknown> = Promise.resolve(); // hazır ses dosyasının aranması
  const start = async (k: number, from = 0) => {
    // Dosya daha aranırken cihaz sesiyle başlanmaz
    if (!ses) await Promise.race([dosya, new Promise((r) => setTimeout(r, 4000))]);
    if (!ses) {
      if (!tts) return;
      if (!voiceDone) { await voicesReady(); voice = pickVoice(lang); voiceDone = true; }
      // Sesler var ama hiçbiri uygun değilse okunmaz
      if (!voice && speechSynthesis.getVoices().length) { stop(); note.textContent = note.dataset.lNovoice || ''; note.hidden = false; return; }
    }
    note.hidden = true;
    halt();
    speak(k, from);
  };

  const onPlay = () => {
    if (state === 'play') { if (ses) off = audio.currentTime; halt(); state = 'pause'; ui(); return; }
    lastUser = 0;
    start(state === 'pause' ? i : 0, state === 'pause' ? off : 0);
  };
  const jump = (d: number) => {
    if (state === 'idle') return;
    let k: number;
    if (ses) k = Math.max(0, Math.min(chunks.length - 1, i + d));
    else {
      const b = chunks[i].b;
      k = first[d < 0 ? (i > first[b] ? b : Math.max(0, b - 1)) : Math.min(live.length - 1, b + 1)];
    }
    lastUser = 0;
    if (state === 'pause') { i = k; off = 0; mark(live[chunks[k].b] || null); ui(); takip(); return; }
    halt(); speak(k);
  };
  const onRate = () => {
    lastUser = 0;
    rate = RATES[(RATES.indexOf(rate) + 1) % RATES.length];
    localStorage.setItem('ay-rate', String(rate));
    if (state === 'play') { if (ses) off = audio.currentTime; halt(); speak(i, off); } else ui();
  };
  const onBlock = (e: MouseEvent) => {
    // Kaydırmayı durdurmak için yapılan dokunuş okumayı başka yere atlatmasın
    if (state === 'idle' || Date.now() - lastTouch < 600) return;
    const t = e.target as HTMLElement;
    if (t.closest('a,button,input,select,textarea,summary') || getSelection()?.toString()) return;
    const el = t.closest<HTMLElement>('.ls-blk');
    const b = el ? live.indexOf(el) : -1;
    if (b < 0 || first[b] === undefined) return;
    lastUser = 0;
    halt(); speak(first[b]);
  };
  // Klavyeyle, kaydırma çubuğuyla ya da sayfa içi bağlantıyla gezinmek de "okur kaydırıyor" sayılır
  const onNav = (e: Event) => {
    if (e instanceof MouseEvent ? e.clientX >= document.documentElement.clientWidth || (e.target as Element).closest?.('a[href^="#"]') : /^(Arrow|Page|Home|End| )/.test((e as KeyboardEvent).key)) onUser();
  };
  const onKey = (e: KeyboardEvent) => {
    if (state === 'idle' || e.key !== 'Escape') return;
    stop();
  };
  let lastTouch = 0;
  const onUser = () => { lastUser = Date.now(); };
  const onTouch = () => { lastUser = lastTouch = Date.now(); };
  const onLeave = () => { if (state !== 'idle') halt(); };

  play.addEventListener('click', onPlay);
  // Sayfa başlığındaki "Sesli dinle" düğmesi baştan başlatır; okunan blok kendiliğinden görünüme gelir
  const go = document.querySelector<HTMLButtonElement>('[data-listen-go]');
  const onGo = () => { lastUser = 0; if (state !== 'play') start(state === 'pause' ? i : 0, state === 'pause' ? off : 0); };
  if (go) go.addEventListener('click', onGo);
  // Köşedeki düğme baştan değil, ekranda görünen yerden okur
  fab.addEventListener('click', async () => {
    lastUser = 0;
    const b = live.findIndex((el, k) => first[k] !== undefined && el.getBoundingClientRect().bottom > 130);
    await start(b > 0 ? first[b] : 0);
    if (state === 'idle' && !note.hidden) box.scrollIntoView({ block: 'center' }); // uyarı görünsün
  });
  back.addEventListener('click', () => jump(-1));
  fwd.addEventListener('click', () => jump(1));
  rateB.addEventListener('click', onRate);
  stopB.addEventListener('click', () => stop());
  document.addEventListener('click', onBlock);
  document.addEventListener('keydown', onKey);
  document.addEventListener('keydown', onNav);
  document.addEventListener('pointerdown', onNav);
  addEventListener('wheel', onUser, { passive: true });
  addEventListener('touchmove', onTouch, { passive: true });
  addEventListener('pagehide', onLeave);
  addEventListener('scroll', iz, { passive: true });
  addEventListener('resize', iz);
  // İçindekiler şeridi açılıp kapanınca düğme ve çubuk da yerini alır
  let serit = false;
  const izleyici = new MutationObserver(() => { const v = document.documentElement.classList.contains('sub-on'); if (v !== serit) { serit = v; iz(); } });
  izleyici.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  const sonra = setTimeout(iz, 800); // giriş canlandırmaları bitince yazının yeri kesinleşir
  document.addEventListener('astro:before-preparation', onLeave);
  synth.cancel();
  const goster = () => { box.hidden = false; if (go) go.hidden = false; ui(); };
  if (tts) goster(); else if (go) go.hidden = true;
  // Sayfanın ses dosyası varsa ve metnin tamamını karşılıyorsa ona geçilir
  const kok = import.meta.env.BASE_URL.replace(/\/$/, '');
  // PUBLIC_SES: dosyalar site dışında tutuluyorsa adresi (deploy.yml verir)
  const yol = `${import.meta.env.PUBLIC_SES || kok}/ses${location.pathname.slice(kok.length).replace(/\/(index\.html)?$/, '')}`;
  dosya = fetch(`${yol}.json`).then((r) => (r.ok ? r.json() : null)).then((v) => {
    if (!v?.b?.length || state !== 'idle') return;
    ses = v.b;
    audio.src = `${yol}.mp3?v=${v.k}`;
    kur();
    goster();
  }).catch(() => {});

  return () => {
    onLeave();
    removeEventListener('scroll', iz);
    removeEventListener('resize', iz);
    clearTimeout(sonra);
    cancelAnimationFrame(kare);
    tasi(false, false);
    fab.remove();
    izleyici.disconnect();
    clearTimeout(kapaniyor);
    document.documentElement.classList.remove('listen-dock');
    document.removeEventListener('click', onBlock);
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('keydown', onNav);
    document.removeEventListener('pointerdown', onNav);
    removeEventListener('wheel', onUser);
    removeEventListener('touchmove', onTouch);
    clearInterval(bekci);
    removeEventListener('pagehide', onLeave);
    document.removeEventListener('astro:before-preparation', onLeave);
    document.documentElement.classList.remove('listen-on');
    go?.removeEventListener('click', onGo);
    blocks.forEach((el) => el.classList.remove('ls-blk', 'ls-now'));
  };
}
