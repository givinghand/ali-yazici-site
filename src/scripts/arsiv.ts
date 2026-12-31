// Proje arşivi süzgeci (lib/arsiv.ts)
const kok = document.querySelector<HTMLElement>('.arsiv');
if (kok) {
  const ara = kok.querySelector('input')!, [tip, cc] = [...kok.querySelectorAll('select')], sayi = kok.querySelector('b')!;
  const sade = (s: string) => s.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu, '').replace(/ı/g, 'i');
  const li = [...kok.querySelectorAll('li')].map((e) => [e, sade(e.dataset.ara!)] as const);
  const suz = () => {
    const q = sade(ara.value.trim());
    let n = 0;
    for (const [e, m] of li) {
      const uyar = (!q || m.includes(q)) && (!tip?.value || e.dataset.tip!.split(' ').includes(tip.value)) && (!cc?.value || e.dataset.cc === cc.value);
      e.hidden = !uyar;
      if (uyar) n++;
    }
    sayi.textContent = String(n);
  };
  kok.addEventListener('input', suz);
}
