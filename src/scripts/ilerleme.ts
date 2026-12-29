// Bölüm şeridindeki ilerleme yolu (pagefx.ts → subnav). Her bölüm bir dilimdir, okundukça dolar; yanında yüzde durur.
// Metnin sonuna gelinince dilimler tek çizgide birleşir ve onay işareti çizilir.
import { m, yerel } from './dil';
import { degisken } from './kare';

export function yol(bar: HTMLElement, els: HTMLElement[], linkler: HTMLAnchorElement[][]) {
  const son = document.querySelector<HTMLElement>('main .prose') || document.querySelector<HTMLElement>('main .cs-main') || document.getElementById('main')!;
  const kutu = document.createElement('div');
  kutu.className = 'sn-yol';
  kutu.setAttribute('aria-hidden', 'true');
  kutu.innerHTML = `<div class="sn-segs">${els.map(() => '<i class="sn-sg"><b></b></i>').join('')}</div><span class="sn-pay"><svg viewBox="0 0 24 24"><path d="M5 12.5 10 17l9-10"/></svg><em></em></span>`;
  bar.append(kutu);
  const seg = [...kutu.querySelectorAll<HTMLElement>('.sn-sg')];
  const yazi = kutu.querySelector('em')!;
  const yuzde = new Intl.NumberFormat(yerel(), { style: 'percent' });
  let tamam = false, pay = '', durum: boolean[] = [];
  const sinir = (x: number) => Math.min(1, Math.max(0, x));
  // Ölçer, yazma işini döndürür (kare.ts düzeni). ustte: üstte duran çubukların yüksekliği
  return (ustte: number) => {
    const sy = scrollY, vh = innerHeight;
    const b = els.map((el) => sy + el.getBoundingClientRect().top);
    b.push(sy + son.getBoundingClientRect().bottom);
    for (let i = 1; i < b.length; i++) b[i] = Math.max(b[i], b[i - 1]);
    const basla = Math.max(0, b[0] - ustte), aralik = b[b.length - 1] - vh - basla;
    const p = aralik > 0 ? sinir((sy - basla) / aralik) : 1;
    // Okuma çizgisi ilerledikçe ekranın üstünden altına iner: başta 0, metnin sonu görününce tam
    const cizgi = sy + ustte + p * (vh - ustte);
    const boy = seg.map((_, i) => b[i + 1] - b[i]), enAz = ((b[b.length - 1] - b[0]) / seg.length) * 0.25 || 1;
    const dolu = seg.map((_, i) => (p >= 0.999 ? 1 : boy[i] > 0 ? sinir((cizgi - b[i]) / boy[i]) : cizgi > b[i] ? 1 : 0));
    const agir = boy.map((x) => Math.max(x, enAz)), top = agir.reduce((a, x) => a + x, 0);
    const uc = agir.reduce((a, x, i) => a + x * dolu[i], 0) / top;
    return () => {
      const g = agir.map((x) => (x / top).toFixed(4)).join();
      if (g !== pay) { pay = g; seg.forEach((s, i) => { s.style.flexGrow = String(agir[i] / top); }); }
      seg.forEach((s, i) => {
        degisken(s.firstElementChild as HTMLElement, '--d', dolu[i].toFixed(3));
        const ok = dolu[i] >= 0.999;
        if (ok === !!durum[i]) return;
        durum[i] = ok;
        s.classList.toggle('ok', ok);
        linkler.forEach((l) => l[i]?.classList.toggle('okundu', ok));
      });
      const bitti = p >= 0.999;
      const t = bitti ? m('Tamamlandı', 'Completed') : yuzde.format(Math.floor(uc * 100) / 100);
      if (yazi.textContent !== t) yazi.textContent = t;
      if (bitti && !tamam) { tamam = true; kutu.classList.add('tamam'); }
      else if (tamam && p < 0.97) { tamam = false; kutu.classList.remove('tamam'); }
    };
  };
}
