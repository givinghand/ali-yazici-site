// No model-generated code is executed. Only these validated content operations exist.
import { createHash } from 'node:crypto';
export const POLICY = Object.freeze({ maxPages: 3, minImpressions: 100, cooldownDays: 28, maxLinks: 2 });
export const sha256 = text => createHash('sha256').update(text).digest('hex');
export const day = date => new Date(date).toISOString().slice(0, 10);
export const shift = (date, days) => day(Date.parse(date) + days * 864e5);
export const schema = {
  type: 'object', additionalProperties: false, required: ['changes'], properties: {
    changes: { type: 'array', maxItems: POLICY.maxPages, items: {
      type: 'object', additionalProperties: false,
      required: ['path', 'sourceHash', 'seo', 'description', 'links'], properties: {
        path: { type: 'string' }, sourceHash: { type: 'string' },
        seo: { type: 'string', minLength: 15, maxLength: 70 },
        description: { type: 'string', minLength: 60, maxLength: 170 },
        links: { type: 'array', maxItems: POLICY.maxLinks, items: {
          type: 'object', additionalProperties: false, required: ['anchor', 'target'],
          properties: { anchor: { type: 'string' }, target: { type: 'string' } }
        } }
      }
    } }
  }
};

export function parsePost(source) {
  const m = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) throw new Error('Unsupported frontmatter');
  const field = key => {
    const lines = m[1].split(/\r?\n/).filter(x => x.startsWith(`${key}:`));
    if (lines.length > 1) throw new Error(`Duplicate field: ${key}`);
    const raw = lines[0]?.slice(key.length + 1).trim();
    if (!raw) return '';
    // Current site uses JSON-quoted YAML scalars. Unsupported forms fail closed.
    if (raw.startsWith('"')) return JSON.parse(raw);
    return raw;
  };
  const title = field('title'), description = field('description');
  if (!title || !description) throw new Error('Missing metadata');
  return { header: m[0], body: source.slice(m[0].length), title, description,
    seo: field('seo'), draft: field('draft') === 'true' };
}

export function localPath(url, origin = 'https://alikyazici.com') {
  try {
    const u = new URL(url);
    if (u.origin !== origin || u.search || u.hash) return null;
    const m = decodeURIComponent(u.pathname).match(/^\/yazilar\/([a-z0-9-]+)\/?$/);
    return m ? `src/content/yazilar/${m[1]}.md` : null;
  } catch { return null; }
}

export function selectCandidates(posts, current, previous, state, today) {
  const byPath = new Map();
  for (const row of current) {
    const path = localPath(row.keys?.[0]);
    if (!path || !posts.has(path)) continue;
    if (!Number.isFinite(row.impressions) || !Number.isFinite(row.clicks) ||
        !Number.isFinite(row.position) || row.impressions < POLICY.minImpressions ||
        row.clicks < 0 || row.clicks > row.impressions || row.position < 1 || row.position > 30) continue;
    const changed = state.pages?.[path]?.changedAt;
    if (changed && Date.parse(today) - Date.parse(changed) < POLICY.cooldownDays * 864e5) continue;
    // A URL can have trailing-slash variants; choose one, never duplicate a page.
    if (!byPath.has(path) || row.impressions > byPath.get(path).impressions) byPath.set(path, row);
  }
  const old = new Map(previous.map(x => [localPath(x.keys?.[0]), x]));
  return [...byPath].map(([path, row]) => ({ path, ...posts.get(path),
    metrics: { current: row, previous: old.get(path) ?? null },
    opportunity: row.impressions * (1 - row.clicks / row.impressions) / Math.sqrt(row.position)
  })).sort((a, b) => b.opportunity - a.opportunity).slice(0, 8);
}

function exactKeys(obj, allowed) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj) ||
      Object.keys(obj).some(x => !allowed.includes(x))) throw new Error('Unexpected output fields');
}
function metadata(text, min, max, source) {
  if (typeof text !== 'string' || text.length < min || text.length > max || text.trim() !== text ||
      /[\r\n<>\[\]{}\x00-\x1f]|https?:\/\//i.test(text)) throw new Error('Invalid metadata');
  const numbers = new Set(source.match(/\d+(?:[.,]\d+)*/g) ?? []);
  if ((text.match(/\d+(?:[.,]\d+)*/g) ?? []).some(x => !numbers.has(x))) throw new Error('New numeric claim');
}

export function applyChange(source, change, targets) {
  exactKeys(change, ['path', 'sourceHash', 'seo', 'description', 'links']);
  if (!/^src\/content\/yazilar\/[a-z0-9-]+\.md$/.test(change.path) ||
      sha256(source) !== change.sourceHash) throw new Error('Path or source hash mismatch');
  const post = parsePost(source);
  if (post.draft) throw new Error('Draft cannot be edited');
  metadata(change.seo, 15, 70, source);
  metadata(change.description, 60, 170, source);
  if (!Array.isArray(change.links) || change.links.length > POLICY.maxLinks) throw new Error('Invalid links');
  let body = post.body;
  const anchors = new Set();
  for (const link of change.links) {
    exactKeys(link, ['anchor', 'target']);
    const { anchor, target } = link;
    if (typeof anchor !== 'string' || anchor.length < 8 || anchor.length > 80 ||
        /[\r\n\[\]`<>|\\]/.test(anchor) || anchors.has(anchor) ||
        !targets.has(target) || target === `/yazilar/${change.path.split('/').at(-1).slice(0, -3)}/` ||
        body.split(anchor).length !== 2) throw new Error('Invalid or ambiguous link');
    anchors.add(anchor);
    const pos = body.indexOf(anchor);
    const before = body.slice(0, pos), line = body.slice(before.lastIndexOf('\n') + 1, body.indexOf('\n', pos) < 0 ? undefined : body.indexOf('\n', pos));
    // Never change code, headings, tables, HTML or existing Markdown links.
    const fences = [...before.matchAll(/^\s*(```|~~~)/gm)].length;
    if (fences % 2 || /^\s*(?:#|>|\|| {4})/.test(line) || /[\[\]`<>|]/.test(line) || /https?:\/\//i.test(line) || body.includes(`](${target})`)) throw new Error('Unsafe anchor location');
    body = body.slice(0, pos) + `[${anchor}](${target})` + body.slice(pos + anchor.length);
  }
  let header = post.header;
  for (const key of ['seo', 'description']) {
    const line = `${key}: ${JSON.stringify(change[key])}`;
    const regex = new RegExp(`^${key}:.*$`, 'm');
    header = regex.test(header) ? header.replace(regex, () => line) : header.replace(/\r?\n---\r?\n$/, `\n${line}\n---\n`);
  }
  return header + body;
}

export function validatePlan(plan, context, sources, state, today) {
  exactKeys(plan, ['changes']);
  if (!Array.isArray(plan.changes) || plan.changes.length > POLICY.maxPages) throw new Error('Too many changes');
  if (context.createdAt !== today) throw new Error('Stale context');
  const candidates = new Map(context.candidates.map(x => [x.path, x]));
  const targets = new Set(context.targets.map(x => x.url));
  const result = new Map();
  for (const change of plan.changes) {
    if (!candidates.has(change.path) || result.has(change.path)) throw new Error('Not an eligible candidate');
    if (change.sourceHash !== candidates.get(change.path).sourceHash) throw new Error('Candidate mismatch');
    const changed = state.pages?.[change.path]?.changedAt;
    if (changed && Date.parse(today) - Date.parse(changed) < POLICY.cooldownDays * 864e5) throw new Error('Cooldown');
    const source = sources.get(change.path);
    if (typeof source !== 'string') throw new Error('Missing source');
    const updated = applyChange(source, change, targets);
    if (source !== updated) result.set(change.path, updated);
  }
  return result;
}

export async function queryRows(request, base, pageSize = 25000) {
  const rows = [];
  for (let startRow = 0; startRow < 250000; startRow += pageSize) {
    const data = await request({ ...base, rowLimit: pageSize, startRow });
    if (!Array.isArray(data.rows ?? [])) throw new Error('Invalid Search Console rows');
    rows.push(...(data.rows ?? []));
    if ((data.rows?.length ?? 0) < pageSize) return rows;
  }
  throw new Error('Pagination limit reached; refusing partial analysis');
}
