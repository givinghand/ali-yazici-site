// Araç kartlarındaki teknik çizimler ekrana girince kalemle çizilir gibi çizgi çizgi gelir; yazılar ve dolgular ardından belirir.
// Animasyon bitince öğenin kendi stili geçerlidir (fill: backwards), kesik çizgiler olduğu gibi kalır.
export function ciz(): () => void {
  const hepsi = [...document.querySelectorAll<SVGSVGElement>('main svg.pcv')];
  if (!hepsi.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const ogeler = [...e.target.querySelectorAll<SVGGraphicsElement>('path, line, rect, circle, polyline, polygon, ellipse, text')].filter((x) => !x.closest('defs, pattern, clipPath, mask'));
    const adim = Math.min(45, 900 / Math.max(1, ogeler.length));
    // Önce bütün ölçüler okunur, sonra animasyonlar başlatılır
    ogeler.map((o) => {
      const s = getComputedStyle(o);
      const boy = o instanceof SVGGeometryElement && s.stroke !== 'none' && s.strokeDasharray === 'none' ? o.getTotalLength() : 0;
      return { o, boy };
    }).forEach(({ o, boy }, i) => {
      const t: KeyframeAnimationOptions = { duration: boy ? 900 : 500, delay: i * adim + (boy ? 0 : 250), easing: 'cubic-bezier(.45, 0, .2, 1)', fill: 'backwards' };
      if (boy) o.animate([{ strokeDasharray: `${boy} ${boy}`, strokeDashoffset: boy, fillOpacity: 0 }, { strokeDasharray: `${boy} ${boy}`, strokeDashoffset: 0, fillOpacity: getComputedStyle(o).fillOpacity }], t);
      else o.animate([{ opacity: 0 }, { opacity: getComputedStyle(o).opacity }], t);
    });
  }), { threshold: 0.35 });
  hepsi.forEach((s) => io.observe(s));
  return () => io.disconnect();
}
