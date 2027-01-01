import OTO from './otomatik.json' with { type: 'json' };
import KISA from './terim-kisa.json' with { type: 'json' };
// Türkçe adres → İngilizce adres (yalnız son parça). i18n.ts dil eşlemesinde kullanır; başka dosya içe aktarmaz.
export const TERIM_EN: Record<string, string> = {
  'yaklasik-maliyet': 'approximate-cost', kesif: 'estimate-summary', 'mukayeseli-kesif': 'comparative-estimate', boq: 'bill-of-quantities', 'birim-fiyat-sozlesme': 'unit-price-contract', 'goturu-bedel': 'lump-sum-contract', fidic: 'fidic', jv: 'joint-venture', teminat: 'performance-bond', 'ara-yuz': 'interface-matrix', 'is-artisi': 'increase-in-works', 'sure-uzatimi': 'extension-of-time',
  metraj: 'quantity-take-off', poz: 'work-item', 'birim-fiyat-analizi': 'unit-rate-analysis', verim: 'labour-productivity', fire: 'material-waste', 'yapi-yaklasik-birim-maliyeti': 'building-unit-cost', '5d-bim': '5d-bim', 'deger-muhendisligi': 'value-engineering', 'ek-is': 'variation',
  hakedis: 'progress-payment', kumulatif: 'cumulative-payment', atasman: 'measurement-sheet', 'yesil-defter': 'measurement-book', 'fiyat-farki': 'price-escalation', 'yi-ufe': 'domestic-ppi', kesinti: 'payment-deductions', 'kesin-hesap': 'final-account', 'gecici-kabul': 'provisional-acceptance', pursantaj: 'percentage-weights', avans: 'advance-payment', 'kdv-tevkifati': 'vat-withholding',
  'is-programi': 'work-programme', wbs: 'wbs', 'kritik-yol': 'critical-path', bolluk: 'float', 's-egrisi': 's-curve', 'nakit-akisi': 'cash-flow', evm: 'earned-value', 'cpi-spi': 'cpi-and-spi', 'look-ahead': 'look-ahead-plan',
  'teknik-ofis': 'technical-office', taseron: 'subcontractor', 'yaptirim-merdiveni': 'enforcement-ladder', rfi: 'rfi', revizyon: 'revision-control', cde: 'common-data-environment', mobilizasyon: 'mobilisation', 'eksik-kusur': 'snag-list', 'santiye-sefi': 'site-manager', 'gunluk-rapor': 'daily-site-report', paspayi: 'concrete-cover', kur: 'concrete-curing', 'dokum-onayi': 'pour-approval', 'soguk-derz': 'cold-joint', capa: 'root-cause-and-capa', 'as-built': 'as-built-drawings', 'imalat-projesi': 'shop-drawings',
  asrs: 'asrs', 'stacker-crane': 'stacker-crane', 'raf-tasiyicili': 'rack-supported-warehouse', 'selektif-raf': 'selective-pallet-racking', shuttle: 'shuttle-racking', 'en-15512': 'en-15512-en-15620', 'fem-9851': 'fem-9-851',
  // Genel inşaat terimleri
  temel: 'foundation', 'evin-temeli': 'house-foundation', 'surekli-temel': 'strip-footing', somel: 'pad-footing', 'radye-temel': 'raft-foundation', 'kazik-temel': 'pile-foundation', blokaj: 'hardcore', grobeton: 'blinding-concrete',
  barbakan: 'weep-hole', kohezyon: 'cohesion', konsolidasyon: 'consolidation', 'zemin-etudu': 'soil-investigation', 'istinat-duvari': 'retaining-wall', iksa: 'excavation-support', 'jet-grout': 'jet-grouting',
  'zemin-tasima-gucu': 'bearing-capacity-of-soil', sivilasma: 'soil-liquefaction', kompaksiyon: 'compaction', hafriyat: 'excavation', drenaj: 'foundation-drainage', reglaj: 'fine-grading', bohcalama: 'basement-tanking', beton: 'concrete',
  'beton-kusurlari': 'concrete-defects', segregasyon: 'concrete-segregation', 'beton-katki-maddesi': 'concrete-admixture', 'beton-dokumu': 'concrete-pouring', 'beton-sinifi': 'concrete-class', slump: 'slump-test',
  vibrator: 'concrete-vibrator', karot: 'core-sample', 'hazir-beton': 'ready-mixed-concrete', cimento: 'cement', 'portland-cimento': 'portland-cement', 'hidratasyon-isisi': 'heat-of-hydration', durabilite: 'concrete-durability',
  'kalip-sokme-suresi': 'formwork-striking-time', 'tunel-kalip': 'tunnel-formwork', donati: 'reinforcement', 'insaat-demiri': 'rebar', 'bindirme-boyu': 'lap-length', etriye: 'stirrup', ciroz: 'crosstie', pilye: 'bent-up-bar',
  sapo: 'top-support-bar', filiz: 'starter-bar', 'celik-hasir': 'welded-wire-mesh', 'demir-agirlik-tablosu': 'rebar-weight-chart', 'demir-hesabi': 'rebar-calculation', 'ardgerme-ongerme': 'post-tensioning-and-pre-tensioning',
  'akma-dayanimi': 'yield-strength', 'cekme-dayanimi': 'tensile-strength', 'tesviye-betonu': 'levelling-concrete', sap: 'floor-screed', ankraj: 'anchor', dilatasyon: 'expansion-joint', 'asmolen-doseme': 'hollow-block-slab',
  aks: 'grid-line', kolon: 'column', 'kolon-yerlesimi': 'column-layout', kiris: 'beam', 'saplama-kiris': 'secondary-beam', 'perde-beton': 'shear-wall', doseme: 'slab', 'kaset-doseme': 'waffle-slab', 'mantar-doseme': 'flat-slab',
  'doseme-maliyet-farki': 'cost-of-slab-systems', hatil: 'bond-beam', lento: 'lintel', 'karkas-yapi': 'framed-structure', 'kargir-yapi': 'masonry-building', 'celik-yapi': 'steel-structure', 'prefabrik-yapi': 'prefabricated-building',
  konsol: 'cantilever', 'yapi-elemanlari': 'building-elements', statik: 'structural-design', struktur: 'structural-system', mukavemet: 'strength-of-materials', 'elastisite-modulu': 'modulus-of-elasticity', suneklik: 'ductility',
  periyot: 'building-period', 'modal-analiz': 'modal-analysis', 'lineer-nonlineer-analiz': 'linear-and-nonlinear-analysis', 'esdeger-deprem-yuku': 'equivalent-static-earthquake-load', 'rijit-diyafram': 'rigid-diaphragm',
  'zayif-kat': 'weak-storey', 'yumusak-kat': 'soft-storey', 'kisa-kolon': 'short-column', 'burulma-duzensizligi': 'torsional-irregularity', 'deprem-izolatoru': 'seismic-isolator', guclendirme: 'structural-strengthening',
  alci: 'gypsum-plaster', 'tugla-ve-gazbeton': 'brick-and-aerated-concrete', 'tugla-mi-gazbeton-mi': 'brick-or-aerated-concrete', siva: 'plaster-and-render', alcipan: 'plasterboard', 'asma-tavan': 'suspended-ceiling', cati: 'roof',
  parapet: 'parapet', sacak: 'eaves', denizlik: 'window-sill', harpusta: 'coping', sove: 'window-and-door-surround', karolaj: 'tile-layout', riht: 'stair-riser', 'merdiven-hesabi': 'stair-calculation', subasman: 'plinth', saft: 'shaft',
  tefris: 'furniture-layout', 'oda-olculeri': 'room-sizes', 'ideal-daire-m2': 'ideal-flat-size-by-number-of-rooms', 'kalorifer-yeri': 'radiator-position', 'giydirme-cephe': 'curtain-wall', tretuvar: 'perimeter-pavement',
  menfez: 'air-grille-and-culvert', foseptik: 'septic-tank', 'surme-izolasyon': 'liquid-waterproofing', 'su-yalitimi': 'waterproofing', mantolama: 'external-thermal-insulation', rutubet: 'damp', terleme: 'condensation',
  'arsa-cesitleri': 'types-of-building-plot', 'imarli-imarsiz-arsa': 'zoned-and-unzoned-land', 'ada-pafta-parsel': 'block-sheet-and-parcel', 'imar-durumu': 'zoning-status-certificate', emsal: 'plot-ratio',
  'cekme-mesafesi': 'setback-distance', gabari: 'building-height-limit', 'yapi-nizami': 'building-layout-types', 'ifraz-tevhid': 'subdivision-and-merging-of-plots', 'arsa-duzenlemesi': 'land-readjustment',
  'irtifak-intifa-oturma': 'easement-usufruct-and-right-of-residence', 'roperli-kroki': 'reference-sketch-of-plot-corners', aplikasyon: 'setting-out', lihkab: 'lihkab', muvafakatname: 'letter-of-consent', 'kat-irtifaki': 'kat-irtifaki',
  'kat-mulkiyeti': 'condominium-ownership', 'kat-karsiligi': 'build-for-flats-agreement', 'hisseli-tapu': 'shared-title-deed', 'yapi-ruhsati': 'building-permit', iskan: 'occupancy-permit', 'iskan-sorgulama': 'checking-an-occupancy-permit',
  'yapi-denetim': 'building-inspection', 'denetci-belgesi': 'building-inspector-certificate', 'sim-belgesi': 'sim-certificate', 'muteahhitlik-belgesi': 'contractor-licence', 'kentsel-donusum': 'urban-transformation',
  'mimari-tadilat-projesi': 'alteration-design', 'tadilat-izni': 'renovation-permit', 'ev-tadilati': 'home-renovation', 'brut-net-metrekare': 'gross-and-net-floor-area', 'toplam-insaat-alani': 'total-construction-area',
  'vaziyet-plani': 'site-plan', 'uygulama-ve-kesin-proje': 'final-design-and-construction-design', 'akli-meleke-raporu': 'mental-capacity-report', 'otopark-olculeri': 'parking-space-dimensions', olcek: 'drawing-scale',
  metretul: 'running-metre', 'metrekup-hesabi': 'cubic-metre-calculation', 'insaat-m2-hesabi': 'floor-area-calculation', 'insaat-yuzdesi': 'construction-progress-percentage', minha: 'deduction-for-openings',
  'kot-farki': 'level-difference', nivo: 'optical-level', nivelman: 'levelling-survey', 'total-station': 'total-station', 'adam-saat': 'man-hour', eskalasyon: 'escalation', 'ilk-insaat': 'the-first-buildings',
  'insaat-oncesi': 'before-construction-starts', 'insaat-mevsimi': 'best-season-to-build', 'insaat-programlari': 'construction-software', iskele: 'scaffolding', 'kule-vinc': 'tower-crane',
  agrega: 'aggregate', grout: 'grout', 'yapi-celigi': 'structural-steel', civata: '8-8-and-10-9-bolts', 'kimyasal-ankraj': 'chemical-anchor', 'trapez-sac': 'trapezoidal-sheet', 'sandvic-panel': 'sandwich-panel', bims: 'pumice-block', 'eps-xps': 'eps-and-xps',
  'tas-yunu': 'stone-wool', 'bitumlu-membran': 'bituminous-membrane', seramik: 'ceramic-and-porcelain-tile', 'seramik-yapistirici': 'tile-adhesive', boya: 'paint', kiremit: 'roof-tile', parke: 'wood-and-laminate-flooring',
  aderans: 'concrete-steel-bond', rotre: 'concrete-shrinkage', plywood: 'formwork-plywood', 'kalip-yagi': 'formwork-release-agent', 'tie-rod': 'formwork-tie-rod', 'teleskopik-dikme': 'adjustable-steel-prop', 'donati-tahvili': 'rebar-substitution', 'su-tutucu-bant': 'waterstop', 'sehpa-donatisi': 'rebar-chair', 'beton-pompasi': 'concrete-pump', 'helikopter-perdahi': 'power-trowelling', 'saha-betonu': 'ground-slab', geotekstil: 'geotextile', 'drenaj-levhasi': 'drainage-board', topraklama: 'foundation-earthing', 'temel-vizesi': 'foundation-inspection-turkey',
  'isi-koprusu': 'thermal-bridge', 'u-degeri': 'u-value', 'derz-dolgu': 'tile-grout', supurgelik: 'skirting-board', 'kor-kasa': 'window-subframe', 'self-leveling': 'self-levelling-compound', 'yuzer-sap': 'floating-screed', 'cift-cam': 'double-glazing', korkuluk: 'balustrade-height', 'mertek-asik': 'rafters-and-purlins', mahya: 'roof-ridge', osb: 'osb', 'cati-egimi': 'roof-pitch', 'yagmur-olugu': 'rain-gutter',
  'linye-sorti': 'electrical-circuits-and-points', 'kacak-akim-rolesi': 'residual-current-device', kolektor: 'manifold', 'yerden-isitma': 'underfloor-heating', 'pis-su-egimi': 'drain-pipe-slope', 'basinc-testi': 'pipe-pressure-test', rogar: 'inspection-chamber', 'enerji-kimlik-belgesi': 'energy-performance-certificate-turkey', 'avan-proje': 'preliminary-design', 'is-bitirme-belgesi': 'work-completion-certificate',
  ...Object.fromEntries(KISA.terimler.map((t) => [t.id, t.en])),
  ...Object.fromEntries((OTO.terimler as { id: string; en: string }[]).map((t) => [t.id, t.en])),
};
export const SABLON_EN: Record<string, string> = {
  'hakedis-icmal-sablonu': 'progress-payment-summary', 'gunluk-santiye-raporu-sablonu': 'daily-site-report', 'nakit-akisi-s-egrisi-sablonu': 'cash-flow-s-curve', 'birim-fiyat-analizi-sablonu': 'unit-rate-analysis', 'metraj-cetveli-sablonu': 'quantity-take-off-sheet', 'beton-dokum-onay-formu': 'concrete-pour-approval', 'uc-haftalik-detay-plan-sablonu': 'three-week-look-ahead', 'kazanilmis-deger-evm-sablonu': 'earned-value-evm', 'ek-is-takip-tablosu': 'variation-log', 'rfi-ve-dokuman-kayit-listesi': 'rfi-and-document-log', 'eksik-kusur-listesi': 'snag-list',
};
export const MALIYET_EN: Record<string, string> = {
  '100-m2-ev-maliyeti': '100-m2-house-cost', '150-m2-ev-maliyeti': '150-m2-house-cost', '200-m2-ev-maliyeti': '200-m2-house-cost', '300-m2-ev-maliyeti': '300-m2-house-cost', 'iii-a-sinifi-yapi-maliyeti': 'class-iii-a-building-cost', 'iii-b-sinifi-yapi-maliyeti': 'class-iii-b-building-cost', 'iv-a-sinifi-yapi-maliyeti': 'class-iv-a-building-cost',
};
// Yazı kategorileri (src/data/kategoriler.ts → yol)
export const KONU_EN: Record<string, string> = {
  'proje-yonetimi': 'project-management', 'santiye-yonetimi': 'site-management',
};
// Kaldırılan kategorilerin yayında kalmış İngilizce adresleri (kategoriler.ts → ESKI_KONU)
export const ESKI_EN: Record<string, string> = {
  'teknik-ofis-proje-yonetimi': 'technical-office-project-management', santiye: 'construction-site', betonarme: 'reinforced-concrete', 'celik-yapi': 'steel-structures', asrs: 'asrs', konut: 'residential', endustriyel: 'industrial',
};
// Malzeme grupları (sozluk-konu.ts → malzeme): /sozluk/yapi-malzemeleri/<ad> ↔ /en/glossary/building-materials/<slug>
export const GRUP_EN: Record<string, string> = {
  'betonarme-malzemeleri': 'reinforced-concrete-materials', 'harc-ve-dolgu': 'mortars-screeds-grouts', 'celik-ve-baglanti': 'steel-and-fixings', 'duvar-malzemeleri': 'wall-materials', 'siva-ve-boya': 'plaster-and-paint', 'yalitim-malzemeleri': 'insulation-materials', 'kaplama-malzemeleri': 'floor-and-wall-finishes', 'cati-ve-cephe': 'roof-and-facade-materials',
};
// Sözlük konuları (sozluk-konu.ts; malzeme dışında): /sozluk/konu/<ad> ↔ /en/glossary/topic/<slug>
export const SOZLUK_EN: Record<string, string> = {
  betonarme: 'reinforced-concrete', celik: 'steel', asrs: 'automated-warehouses', zemin: 'ground-and-foundations', tasiyici: 'structure-and-earthquake', mimari: 'architecture',
  tesisat: 'building-services', santiye: 'construction-site', 'teknik-ofis': 'project-controls', imar: 'zoning-and-title',
};
