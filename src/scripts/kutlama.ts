// Tamamlama anı: kısa, alçak sesli iki nota ve hafif bir titreşim.
// Tarayıcılar sesi ancak okur sayfaya en az bir kez dokunduktan, tıkladıktan ya da tuşa bastıktan sonra açar
// (kaydırmak sayılmaz). iPhone'da titreşim yoktur ve sessiz anahtarı sesi de kapatır.
let ses: AudioContext | null = null;

const ac = () => {
  if (navigator.userActivation && !navigator.userActivation.isActive) return;
  try {
    ses ??= new AudioContext();
    if (ses.state === 'suspended') void ses.resume();
  } catch {}
};
for (const olay of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(olay, ac, { capture: true, passive: true });

export function kutla() {
  try { if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.([10, 70, 18]); } catch {}
  // Sesli okuma sürerken üstüne nota binmez
  if (!ses || ses.state !== 'running' || document.querySelector('.listen.playing')) return;
  const t = ses.currentTime;
  // Sol5 ve ardından Re6: yumuşak vurur, yavaşça söner
  [[783.99, 0], [1174.66, 0.11]].forEach(([hz, gecikme]) => {
    const o = ses!.createOscillator(), g = ses!.createGain(), b = t + gecikme;
    o.frequency.value = hz;
    g.gain.setValueAtTime(0.0001, b);
    g.gain.exponentialRampToValueAtTime(0.05, b + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, b + 0.7);
    o.connect(g).connect(ses!.destination);
    o.start(b);
    o.stop(b + 0.75);
  });
}
