// Bölüm şeridinin ilerlemesi (pagefx.ts → subnav). Her bölüm adının tam altında kendi çubuğu vardır: bölüm
// okundukça dolar, bitince ucundaki daireye onay işareti çizilir. Seçili bölüm, sayaç, yüzde, kalan süre ve
// içindekiler işaretleri aynı okuma çizgisinden hesaplanır; birbirinden ayrılamaz.
import { m, yerel } from './dil';
import { degisken } from './kare';

// Görünen okuma alanının ortası (ekranın üstünden piksel)
export function okumaCizgisi(ustte: number) {
  const oynatici = document.querySelector<HTMLElement>('.listen.on');
  const r = oynatici?.getBoundingClientRect();
  const alt = r && r.top > innerHeight / 2 ? r.top : innerHeight;
  return Math.round((ustte + alt) / 2);
}

export function yol(bar: HTMLElement, els: HTMLElement[], linkler: HTMLAnchorElement[][]) {
  const yazili = document.querySelector<HTMLElement>('main .prose, main article.dt-m');
  const son = yazili || document.querySelector<HTMLElement>('main .cs-main') || document.getElementById('main')!;
  // Süre, sayfa başında yazan okuma süresiyle aynı kaynaktan gelir
  const dk = yazili ? Number(yazili.dataset.dk) || Math.max(1, Math.round((yazili.textContent || '').trim().split(/\s+/).length / 200)) : 0;
  // Çubuk bağlantıyla aynı li içindedir: genişliği ve yeri adla birlikte değişir, şerit kayınca birlikte kayar
  const seg = linkler[0].map((a) => {
    const s = document.createElement('span');
    s.className = 'sn-sg';
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<i><b></b></i><em><svg viewBox="0 0 24 24"><path d="M6 12.5 10.5 17 18 8"/></svg></em>';
    a.parentElement!.append(s);
    return s;
  });
  const pay = document.createElement('span');
  pay.className = 'sn-pay';
  pay.setAttribute('aria-hidden', 'true');
  pay.innerHTML = '<small></small><em></em>';
  const x = bar.querySelector('.sn-x');
  if (x) x.prepend(pay); else bar.querySelector('.sn-in')!.append(pay);
  const kalan = pay.querySelector('small')!, yazi = pay.querySelector('em')!;
  const yuzde = new Intl.NumberFormat(yerel(), { style: 'percent' });
  const durum: (boolean | undefined)[] = [];
  let ilk = true;
  const sinir = (v: number) => Math.min(1, Math.max(0, v));
  // Ölçer; etkin bölümü (c) ve yazma işini döndürür (kare.ts düzeni). ustte: üstte duran çubukların alt kenarı
  return (ustte: number) => {
    const sy = scrollY, vh = innerHeight, n = els.length;
    const b = els.map((el) => sy + el.getBoundingClientRect().top);
    b.push(sy + son.getBoundingClientRect().bottom);
    for (let i = 1; i < b.length; i++) b[i] = Math.max(b[i], b[i - 1]);
    const metinSonu = b[n];
    // Okuma çizgisi görünen alanın tam ortasıdır: ortayı geçen metin okunmuş sayılır. Alan, üstteki menü ve
    // bu şeritle alttaki yüzen oynatıcı düşülerek ölçülür; telefonda ve bilgisayarda kendiliğinden ayrışır.
    const orta = okumaCizgisi(ustte);
    // Sayfa sonu ortaya kadar kaydırılamıyorsa (altında az içerik varsa) çizgi son bölümde aşağı iner
    const enCok = document.documentElement.scrollHeight - vh;
    const acik = Math.max(0, metinSonu - (enCok + orta));
    const k = acik ? sinir(1 - (enCok - sy) / Math.max(acik * 2, vh / 2)) : 0;
    const cizgi = sy + orta + acik * k;
    const bitti = cizgi >= metinSonu - 1;
    // Yan yana duran kartlar (aynı hizada) aynı aralığı paylaşır
    const oran = els.map((_, i) => {
      if (bitti) return 1;
      let j = i + 1;
      while (j < n && b[j] - b[i] < 2) j++;
      return b[j] - b[i] > 0 ? sinir((cizgi - b[i]) / (b[j] - b[i])) : cizgi > b[i] ? 1 : 0;
    });
    // Yuvarlanmış tek değer: çubuk, tik ve seçili bölüm aynı sayıya bakar
    const dolu = oran.map((d) => Math.round(d * 1000) / 1000);
    let c = dolu.findIndex((d) => d < 0.999);
    if (c < 0) c = n - 1;
    const uc = bitti ? 1 : sinir((cizgi - b[0]) / (metinSonu - b[0] || 1));
    const yaz = () => {
      seg.forEach((s, i) => {
        degisken(s.querySelector('b'), '--d', dolu[i].toFixed(3));
        const ok = dolu[i] >= 0.999;
        if (ok === durum[i]) return;
        // Bölüm okurken bitince yüzde rozeti kısaca aydınlanır
        if (ok && !ilk) { pay.classList.remove('parla'); void pay.offsetWidth; pay.classList.add('parla'); }
        durum[i] = ok;
        s.classList.toggle('ok', ok);
        // Animasyon yalnız okurken biten bölümde oynar; sayfa ortasından açılınca hepsi hazır gelir
        s.classList.toggle('yeni', ok && !ilk);
        linkler.forEach((l) => l[i]?.classList.toggle('okundu', ok));
      });
      ilk = false;
      const t = bitti ? m('Tamamlandı', 'Completed') : yuzde.format(Math.floor(uc * 100) / 100);
      if (yazi.textContent !== t) yazi.textContent = t;
      const s = dk && !bitti ? `${Math.max(1, Math.ceil(dk * (1 - uc)))} ${m('dk', 'min')}` : '';
      if (kalan.textContent !== s) kalan.textContent = s;
      degisken(pay, '--y', String(bitti ? 100 : Math.floor(uc * 100)));
      pay.classList.toggle('tamam', bitti);
    };
    return { c, yaz };
  };
}
