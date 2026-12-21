// Okul künyeleri: eğitim vitrini ve referans kartları kullanır. cv.json'daki okul adıyla eşlenir.
// Logolar public/logos/okul, kampüs fotoğrafları public/gorseller/okullar (Wikimedia Commons, künyesi credit alanında).
export interface School {
  slug: string;
  names: string[];          // cv.json'da geçebilecek adlar (TR/EN)
  logo: string;             // madalyon içindeki amblem
  wide?: string;            // yazılı logo (referans kartı plakası)
  photo: string;            // kampüs fotoğrafı (kök ad, -800/-1280.webp)
  pos?: string;             // fotoğraf odak noktası
  color: string;            // okulun kurumsal rengi
  color2: string;           // ikinci renk
  founded: number;
  city: { tr: string; en: string };
  place: { tr: string; en: string };   // fotoğraftaki yer
  // Prestij göstergeleri: doğrulanmış sıralamalar (kaynak yorumda)
  stats: { v: { tr: string; en: string }; l: { tr: string; en: string } }[];
  credit: { tr: string; en: string };
}

export const SCHOOLS: School[] = [
  {
    slug: 'itu',
    names: ['İstanbul Teknik Üniversitesi', 'Istanbul Technical University'],
    logo: 'itu.png',
    wide: 'itu-wide.png',
    photo: 'itu',
    pos: '50% 40%',
    color: '#0a2b5c',
    color2: '#5aa9ff',
    founded: 1773,
    city: { tr: 'İstanbul, Türkiye', en: 'Istanbul, Türkiye' },
    place: { tr: 'Taşkışla binası', en: 'Taşkışla building' },
    // QS World University Rankings by Subject 2026 (itu.edu.tr haber, 26.03.2026)
    stats: [
      { v: { tr: '#91', en: '#91' }, l: { tr: 'Dünya · Mühendislik ve Teknoloji (QS 2026)', en: 'World · Engineering & Technology (QS 2026)' } },
      { v: { tr: 'İlk 100', en: 'Top 100' }, l: { tr: 'Dünya · İnşaat ve Yapı Mühendisliği (QS 2026)', en: 'World · Civil & Structural Eng. (QS 2026)' } },
      { v: { tr: '#1', en: '#1' }, l: { tr: 'Türkiye · Mühendislik (QS 2026)', en: 'Türkiye · Engineering (QS 2026)' } },
    ],
    credit: { tr: 'A.Savin, Wikimedia Commons (FAL)', en: 'A.Savin, Wikimedia Commons (FAL)' },
  },
  {
    slug: 'anadolu',
    names: ['Anadolu Üniversitesi', 'Anadolu University'],
    logo: 'anadolu-mark.svg',
    wide: 'anadolu.svg',
    photo: 'anadolu',
    pos: '50% 45%',
    color: '#5a1018',
    color2: '#e0a36a',
    founded: 1958,
    city: { tr: 'Eskişehir, Türkiye', en: 'Eskişehir, Türkiye' },
    place: { tr: 'Merkez kütüphane', en: 'Central library' },
    // THE World University Rankings by Subject 2026, Business & Economics: 601–800 (timeshighereducation.com)
    // anadolu.edu.tr "Sayılarla üniversitemiz": açıköğretimde 1 milyonu aşkın aktif öğrenci, 4 milyonu aşkın mezun
    stats: [
      { v: { tr: 'İlk 800', en: 'Top 800' }, l: { tr: 'Dünya · İşletme ve Ekonomi (THE 2026)', en: 'World · Business & Economics (THE 2026)' } },
      { v: { tr: '1M+', en: '1M+' }, l: { tr: 'Öğrenci · dünyanın mega üniversitelerinden', en: 'Students · one of the world’s mega universities' } },
      { v: { tr: '4M+', en: '4M+' }, l: { tr: 'Mezun ağı', en: 'Alumni network' } },
    ],
    credit: { tr: 'Wikimedia Commons (kamu malı)', en: 'Wikimedia Commons (public domain)' },
  },
  {
    slug: 'umd',
    names: ['University of Maryland'],
    logo: 'umd.svg',
    photo: 'umd',
    pos: '50% 60%',
    color: '#b3122a',
    color2: '#ffd200',
    founded: 1856,
    city: { tr: 'College Park, Maryland, ABD', en: 'College Park, Maryland, USA' },
    place: { tr: 'McKeldin Mall', en: 'McKeldin Mall' },
    // U.S. News & World Report 2026–27 lisansüstü mühendislik sıralaması (cee.umd.edu haber)
    stats: [
      { v: { tr: '#18', en: '#18' }, l: { tr: 'ABD · Mühendislik okulları (U.S. News)', en: 'USA · Engineering schools (U.S. News)' } },
      { v: { tr: 'İlk 10', en: 'Top 10' }, l: { tr: 'ABD devlet üniversiteleri · 8 yıldır', en: 'US public universities · 8 years running' } },
    ],
    credit: { tr: 'Radhika Kshirsagar, Wikimedia Commons (CC BY-SA 4.0)', en: 'Radhika Kshirsagar, Wikimedia Commons (CC BY-SA 4.0)' },
  },
];

import { ui, type Lang } from '../i18n';
// Çift dilli alanın seçili dildeki karşılığı (yeni diller İngilizceden çevrilir)
export const sx = (o: { tr: string; en: string }, l: Lang) => (l === 'tr' ? o.tr : ui(l, o.en));
export const school = (name: string) => SCHOOLS.find((s) => s.names.includes(name));
