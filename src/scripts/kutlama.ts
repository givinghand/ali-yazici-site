// Yazı sonunun sesleri: çekerken gerilen yayın gıcırtısı, kopunca kısa bir tın, kart açılınca yumuşak bir akor.
// Hepsi alçak seslidir ve dosya indirmeden tarayıcıda üretilir.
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
for (const olay of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(olay, ac, { capture: true, passive: true });

// Sesli okuma sürerken üstüne efekt binmez
const hazir = () => ses && ses.state === 'running' && !document.querySelector('.listen.playing');
const titret = (d: number[]) => { try { if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(d); } catch {} };

function nota(hz: number, gecikme: number, sure: number, guc: number, bicim: OscillatorType = 'sine', son = hz) {
  const o = ses!.createOscillator(), g = ses!.createGain(), b = ses!.currentTime + gecikme;
  o.type = bicim;
  o.frequency.setValueAtTime(hz, b);
  if (son !== hz) o.frequency.exponentialRampToValueAtTime(son, b + sure * 0.7);
  g.gain.setValueAtTime(0.0001, b);
  g.gain.exponentialRampToValueAtTime(guc, b + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, b + sure);
  o.connect(g).connect(ses!.destination);
  o.start(b);
  o.stop(b + sure + 0.05);
}

// Yay: perde gerildikçe yükselir, titreşimi sıklaşır; yalnız hareket ederken duyulur
let yay: { o: OscillatorNode; t: OscillatorNode; g: GainNode } | null = null;
export function gerSesi(p: number) {
  if (!hazir() || p <= 0.02) return gerSus();
  const s = ses!, z = s.currentTime;
  if (!yay) {
    const o = s.createOscillator(), t = s.createOscillator(), tg = s.createGain(), dalga = s.createGain(), suz = s.createBiquadFilter(), g = s.createGain();
    o.type = 'sawtooth'; t.type = 'triangle';
    suz.type = 'bandpass'; suz.Q.value = 3.5; suz.frequency.value = 620;
    dalga.gain.value = 0.6; tg.gain.value = 0.4;
    t.connect(tg).connect(dalga.gain);
    g.gain.value = 0.0001;
    o.connect(suz).connect(dalga).connect(g).connect(s.destination);
    o.start(); t.start();
    yay = { o, t, g };
  }
  yay.o.frequency.setTargetAtTime(82 + 190 * p, z, 0.05);
  yay.t.frequency.setTargetAtTime(11 + 26 * p, z, 0.05);
  yay.g.gain.cancelScheduledValues(z);
  yay.g.gain.setTargetAtTime(0.035 + 0.035 * p, z, 0.02);
  yay.g.gain.setTargetAtTime(0.0001, z + 0.14, 0.09);
}
export function gerSus() {
  if (!yay || !ses) return;
  const { o, t, g } = yay, z = ses.currentTime;
  yay = null;
  g.gain.cancelScheduledValues(z);
  g.gain.setTargetAtTime(0.0001, z, 0.03);
  o.stop(z + 0.2); t.stop(z + 0.2);
}

// Hat koptu
export function kopSesi() {
  gerSus();
  if (!hazir()) return;
  nota(340, 0, 0.32, 0.06, 'triangle', 120);
}

// Kart açıldı: Do majör akoru yukarı doğru açılır, üstünde kısa bir ışıltı
export function kutla() {
  titret([12, 60, 18, 60, 30]);
  if (!hazir()) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((hz, i) => { nota(hz, i * 0.085, 1.5 - i * 0.12, 0.045); nota(hz * 2, i * 0.085, 0.6, 0.008); });
  [2093, 2637, 3136].forEach((hz, i) => nota(hz, 0.42 + i * 0.07, 0.9, 0.007));
}
