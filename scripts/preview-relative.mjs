// Önizleme paketi: mutlak yolları göreli yollara çevirir (alt klasörden sunulan önizlemeler için).
import fs from 'node:fs'; import path from 'node:path';
const [src, out] = process.argv.slice(2);
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(src, out, { recursive: true, filter: (f) => !f.endsWith('.pdf') && !f.includes(`${path.sep}cv${path.sep}`) });
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const f of walk(out).filter((f) => f.endsWith('.html'))) {
  const depth = path.relative(out, path.dirname(f)).split(path.sep).filter(Boolean).length;
  const pre = '../'.repeat(depth) || './';
  let s = fs.readFileSync(f, 'utf8');
  s = s.replace(/(href|src)="\/(?!\/)([^"#?]*)([#?][^"]*)?"/g, (m, a, p, rest = '') => {
    let t = p;
    if (!t || t.endsWith('/')) t += 'index.html';
    else if (!path.extname(t)) t += '/index.html';
    return `${a}="${pre}${t}${rest}"`;
  });
  fs.writeFileSync(f, s);
}
console.log('ok', out);
