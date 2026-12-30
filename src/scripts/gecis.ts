// Sayfa geçişinde tıklanan başlık, açılan sayfanın başlığına taşınır (stil: hareket.css → view-transition(baslik)).
// Ad yalnız geçiş süresince ve tek öğeye verilir: aynı adı iki öğe taşırsa tarayıcı geçişi iptal eder.
let tasi = false;

export function gecis() {
  document.addEventListener('astro:before-preparation', (e) => {
    tasi = false;
    const a = (e as Event & { sourceElement?: Element }).sourceElement?.closest('main a') as HTMLElement | null;
    if (!a || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const b = a.querySelector<HTMLElement>('h2, h3, strong, .lx-an');
    if (!b) return;
    b.style.viewTransitionName = 'baslik';
    tasi = true;
  });
  document.addEventListener('astro:after-swap', () => {
    const h = tasi ? document.querySelector<HTMLElement>('main h1') : null;
    tasi = false;
    if (!h) return;
    h.style.viewTransitionName = 'baslik';
    h.dataset.sx = '1'; // taşınan başlık kelime kelime yeniden gelmez (fx.ts → split)
    setTimeout(() => { h.style.viewTransitionName = ''; }, 900);
  });
}
