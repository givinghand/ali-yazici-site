// Yazı sonunun "kapısı": sona yaklaşırken yazı hafifçe sıkışır, sahne ekranda tutulur ve aşağı çekildikçe
// bir hat gerilir; hat kopunca tamamlama kartı açılır. Kaydırma engellenmez: yalnız sahne yapışkan durur,
// böylece klavye, tekerlek ve parmak her zaman çalışır.
import { kaydirinca, simdi, degisken } from './kare';
import { gerSesi, gerSus, kopSesi } from './kutlama';

export function kapi(kart: HTMLElement, acildi: () => void): () => void {
  const k = kart.closest<HTMLElement>('.bt-kapi')!;
  const duz = () => {
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { io.disconnect(); acildi(); } }, { threshold: 0.4 });
    io.observe(kart);
    return () => io.disconnect();
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || innerHeight < 520) return duz();
  // Kart tutulan sahneye sığmıyorsa (kısa ekran, uzun içerik) kapı kurulmaz: alt kısmı kesilmesin
  // Biraz taşıyorsa kart sahneye sığacak kadar küçültülür; çok taşıyorsa düz akar
  k.classList.add('kapi');
  const oran = ((k.firstElementChild as HTMLElement).clientHeight - 10) / kart.offsetHeight;
  if (oran < 0.7) { k.classList.remove('kapi'); return duz(); }
  if (oran < 1) kart.style.zoom = oran.toFixed(3);
  const ip = k.querySelector<SVGPathElement>('.bt-ip')!, agirlik = k.querySelector<SVGGElement>('.bt-agirlik')!;
  const yuzde = k.querySelector<HTMLElement>('.bt-yuzde')!, metin = document.querySelector<HTMLElement>('main .prose, main .dt-m');
  const bas = kart.querySelector<HTMLElement>('.bt-bas')!;
  // Başlık sözcük sözcük yükselir
  const asil = bas.textContent || '';
  bas.setAttribute('aria-label', asil);
  bas.innerHTML = asil.split(' ').map((s, i) => `<span aria-hidden="true" style="--i:${i}">${s.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`).join(' ');
  const mengene = document.createElement('div');
  mengene.className = 'bt-mengene';
  mengene.setAttribute('aria-hidden', 'true');
  mengene.innerHTML = '<i></i><i></i><b></b>';
  document.body.append(mengene);
  let acik = false, kare = 0, onceki = 0;
  const ger = (d: number) => {
    ip.setAttribute('d', `M10 14Q160 ${(14 + d * 2).toFixed(1)} 310 14`);
    agirlik.setAttribute('transform', `translate(0 ${d.toFixed(1)})`);
  };
  const sikis = (s: number) => {
    if (metin) metin.style.transform = s > 0.002 ? `scaleX(${(1 - 0.06 * s).toFixed(4)})` : '';
    degisken(mengene, '--s', s.toFixed(3));
  };
  const say = () => kart.querySelectorAll<HTMLElement>('[data-say]').forEach((el) => {
    const son = +el.textContent!, t0 = performance.now() + 700;
    el.textContent = '0';
    const adim = (t: number) => { const x = Math.min(1, Math.max(0, (t - t0) / 900)); el.textContent = String(Math.round(son * (1 - Math.pow(1 - x, 3)))); if (x < 1) requestAnimationFrame(adim); };
    requestAnimationFrame(adim);
  });
  const ac = () => {
    if (acik) return;
    acik = true;
    kopSesi();
    document.body.classList.add('bt-gorunur');
    k.classList.add('acik');
    // Kopan hattın yerinden ekran boyunca ince bir ışık çizgisi geçer
    degisken(mengene, '--y', `${Math.round(ip.getBoundingClientRect().bottom)}px`);
    mengene.classList.add('koptu');
    metin?.classList.add('bt-yay');
    sikis(0);
    // Kopan hat sönümlenerek titrer
    const t0 = performance.now(), d0 = 70;
    const titre = (t: number) => { const x = (t - t0) / 700; ger(x >= 1 ? 0 : d0 * Math.exp(-4 * x) * Math.cos(x * 22)); if (x < 1) kare = requestAnimationFrame(titre); };
    kare = requestAnimationFrame(titre);
    say();
    acildi();
  };
  const f = () => {
    const r = k.getBoundingClientRect(), vh = innerHeight;
    const ust = parseFloat(getComputedStyle(k.firstElementChild!).top) || 0;
    const sahne = (k.firstElementChild as HTMLElement).offsetHeight, cek = Math.max(1, r.height - sahne);
    const q = Math.min(1, Math.max(0, (vh - r.top) / (vh - ust || 1)));
    const p = Math.min(1, Math.max(0, (ust - r.top) / cek));
    return () => {
      if (acik) {
        // Geri dönülüp kapı ekranın altında kalınca boşluk kapanır; görünen içerik yerinden oynamaz
        if (r.top > vh && k.classList.contains('kapi')) k.classList.remove('kapi');
        return;
      }
      if (p >= 0.98 || r.bottom < vh * 0.5) { ac(); return; }
      sikis(q * q * 0.55 + p * 0.45);
      if (Math.abs(p - onceki) > 0.004) { onceki = p; gerSesi(p); }
      // Direnç: çektikçe hat daha az esner
      ger(78 * Math.pow(p, 0.6));
      k.classList.toggle('geriliyor', p > 0.02);
      degisken(k.firstElementChild as HTMLElement, '--p', p.toFixed(3));
      yuzde.textContent = p > 0.02 ? String(Math.round(p * 100)) : '';
    };
  };
  // Fareyle gezerken kartın üzerinde hafif bir ışık imleci izler
  const isik = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const r = kart.getBoundingClientRect();
    degisken(kart, '--mx', `${Math.round(e.clientX - r.left)}px`);
    degisken(kart, '--my', `${Math.round(e.clientY - r.top)}px`);
  };
  kart.addEventListener('pointermove', isik);
  // Telefonda "yukarı" düğmesi kartın bağlantısını örtmesin
  const gozcu = new IntersectionObserver((es) => document.body.classList.toggle('bt-gorunur', es[0].isIntersecting && acik), { threshold: [0, 0.6] });
  gozcu.observe(kart);
  const odak = () => ac();
  kart.addEventListener('focusin', odak);
  simdi(f);
  const off = kaydirinca(f);
  return () => { off(); gerSus(); kart.style.zoom = ''; gozcu.disconnect(); document.body.classList.remove('bt-gorunur'); cancelAnimationFrame(kare); kart.removeEventListener('focusin', odak); kart.removeEventListener('pointermove', isik); mengene.remove(); if (metin) { metin.style.transform = ''; metin.classList.remove('bt-yay'); } };
}
