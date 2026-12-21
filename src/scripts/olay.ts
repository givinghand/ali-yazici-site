// Sayaç açıksa araç kullanımını olay adıyla sayar: tool_start, calc_valid, calc_partial, calc_error, export_created,
// template_click, article_to_tool. Fiyat, metraj, proje adı ya da kişisel veri gönderilmez; örnek yüklemeler sayılmaz.
const son = new Map<string, number>();
export function olay(ad: string, arac: string) {
  if (navigator.webdriver) return;
  const gc = (window as any).goatcounter;
  if (!gc?.count) return;
  const k = `${ad}/${arac}`, t = Date.now();
  if (t - (son.get(k) || 0) < 30000) return; // aynı olay yarım dakikada bir kez
  son.set(k, t);
  gc.count({ path: k, title: k, event: true });
}
