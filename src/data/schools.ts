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
  facts: { tr: string[]; en: string[] };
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
    facts: {
      tr: ['1773’ten beri', 'Dünyanın en köklü teknik üniversitelerinden', 'İngilizce eğitim'],
      en: ['Since 1773', 'One of the world’s oldest technical universities', 'English-taught program'],
    },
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
    facts: {
      tr: ['1958’den beri', 'Mühendisliğe işletme ve finans bakışı', 'Çalışırken tamamlandı'],
      en: ['Since 1958', 'Business and finance lens on engineering', 'Completed while working full time'],
    },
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
    facts: {
      tr: ['1856’dan beri', 'Washington, D.C. bölgesi', 'Yüksek lisans · inşaat yönetimi'],
      en: ['Since 1856', 'Washington, D.C. area', 'Graduate · construction management'],
    },
    credit: { tr: 'Radhika Kshirsagar, Wikimedia Commons (CC BY-SA 4.0)', en: 'Radhika Kshirsagar, Wikimedia Commons (CC BY-SA 4.0)' },
  },
];

import { ui, type Lang } from '../i18n';
// Çift dilli alanın seçili dildeki karşılığı (yeni diller İngilizceden çevrilir)
export const sx = (o: { tr: string; en: string }, l: Lang) => (l === 'tr' ? o.tr : ui(l, o.en));
export const school = (name: string) => SCHOOLS.find((s) => s.names.includes(name));
