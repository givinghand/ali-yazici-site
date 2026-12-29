// Search Console okuma bağlantısı (hizmet hesabı). SEO ve içerik iş akışları ortak kullanır.
import { createSign } from 'node:crypto';
async function fetchJSON(url, options = {}) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const response = await fetch(url, { ...options, signal: AbortSignal.timeout(45000) });
    if (response.ok) return response.json();
    if (attempt < 2 && [429, 500, 502, 503, 504].includes(response.status)) {
      await new Promise(r => setTimeout(r, 1000 * 2 ** attempt)); continue;
    }
    // API error bodies can contain queries or credentials. Never log them.
    throw new Error(`Remote service returned HTTP ${response.status}`);
  }
}
export async function googleToken() {
  const key = JSON.parse(process.env.GSC_CREDENTIALS_JSON || '{}');
  if (key.type !== 'service_account' || !key.client_email || !key.private_key) throw new Error('Invalid GSC_CREDENTIALS_JSON');
  const enc = obj => Buffer.from(JSON.stringify(obj)).toString('base64url');
  const iat = Math.floor(Date.now() / 1000);
  const claim = `${enc({ alg: 'RS256', typ: 'JWT' })}.${enc({ iss: key.client_email,
    scope: 'https://www.googleapis.com/auth/webmasters.readonly', aud: 'https://oauth2.googleapis.com/token', iat, exp: iat + 3600 })}`;
  const signature = createSign('RSA-SHA256').update(claim).sign(key.private_key, 'base64url');
  const result = await fetchJSON('https://oauth2.googleapis.com/token', { method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${claim}.${signature}` }) });
  if (!result.access_token) throw new Error('Google did not provide a token');
  return result.access_token;
}
export async function gsc() {
  const token = await googleToken();
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
  const api = 'https://www.googleapis.com/webmasters/v3/sites';
  const available = (await fetchJSON(api, { headers })).siteEntry ?? [];
  const site = [process.env.GSC_SITE_URL, 'sc-domain:alikyazici.com', 'https://alikyazici.com/']
    .filter(Boolean).find(x => available.some(y => y.siteUrl === x && y.permissionLevel !== 'siteUnverifiedUser'));
  if (!site) throw new Error('Service account cannot access the alikyazici.com Search Console property');
  const request = body => fetchJSON(`${api}/${encodeURIComponent(site)}/searchAnalytics/query`, {
    method: 'POST', headers, body: JSON.stringify({ type: 'web', dataState: 'final', ...body })
  });
  return { site, request };
}
