// Ölçek: stillerdeki px değerleri derlemede rem'e çevrilir (16px = 1rem). Böylece kök yazı boyutu
// değişince bütün site orantılı küçülür/büyür (global.css: geniş ekranda %85). 1px çizgiler ve
// medya sorguları olduğu gibi kalır; vw/vh birimlerine dokunulmaz.
const PX = /(?<![\w.-])(\d*\.?\d+)px\b/g;
const toRem = {
  postcssPlugin: 'px-to-rem',
  Declaration(decl) {
    if (!decl.value.includes('px') || decl.value.includes('url(')) return;
    // Yazı boyutları kendi çarpanıyla (--fz) ölçeklenir: geniş ekranda yerleşim %85'e inerken
    // yazılar daha az küçülür (global.css), okunurluk korunur.
    const font = decl.prop === 'font-size' || decl.prop === 'font';
    decl.value = decl.value.replace(PX, (m, n) => {
      const v = parseFloat(n);
      if (Math.abs(v) < 2) return m;
      const r = `${+(v / 16).toFixed(5)}rem`;
      // Büyük başlıklar (22px üstü) zaten okunur; çarpan yalnız gövde ve etiket boyutlarına
      // En küçük yazı 10px (7.5pt; rem'e çevrilmez): küçük ekranda etiketler okunaksız olmasın
      return font && v <= 22 ? `max(7.5pt, calc(${r} * var(--fz, 1)))` : r;
    });
  },
};
export default { plugins: [toRem] };
