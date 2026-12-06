// Shared OpenAPI processing used identically by all variants (client or server).
const METHODS = ['get','post','put','patch','delete','head','options'];
export function getRef(spec, ref) {
  if (!ref || !ref.startsWith('#/')) return undefined;
  let cur = spec;
  for (const p of ref.slice(2).split('/')) { cur = cur?.[p.replace(/~1/g,'/').replace(/~0/g,'~')]; }
  return cur;
}
function resolveOnce(spec, obj) { return obj && obj.$ref ? (getRef(spec, obj.$ref) || obj) : obj; }
// Build lightweight endpoint index (one entry per operation).
export function buildIndex(spec) {
  const ops = [];
  for (const [path, item] of Object.entries(spec.paths || {})) {
    const shared = (item.parameters || []).map(p => resolveOnce(spec, p));
    for (const m of METHODS) {
      const op = item[m]; if (!op) continue;
      const params = shared.concat((op.parameters || []).map(p => resolveOnce(spec, p)));
      ops.push({ id: ops.length, method: m.toUpperCase(), path,
        summary: op.summary || op.operationId || '', tag: (op.tags && op.tags[0]) || 'default',
        params: params.map(p => (p && p.name) || '?'),
        responses: Object.keys(op.responses || {}) });
    }
  }
  return ops;
}
// Dereference an object up to a depth limit (cycle safe).
export function deref(spec, obj, depth = 4, seen = new Set()) {
  if (Array.isArray(obj)) return obj.map(x => deref(spec, x, depth, seen));
  if (!obj || typeof obj !== 'object') return obj;
  if (obj.$ref) {
    if (depth <= 0 || seen.has(obj.$ref)) return { $ref: obj.$ref };
    const t = getRef(spec, obj.$ref); if (!t) return obj;
    const s2 = new Set(seen); s2.add(obj.$ref);
    return deref(spec, t, depth - 1, s2);
  }
  const out = {};
  for (const [k, v] of Object.entries(obj)) out[k] = deref(spec, v, depth, seen);
  return out;
}
export function opDetail(spec, index, id) {
  const e = index[id]; if (!e) return null;
  const op = spec.paths[e.path][e.method.toLowerCase()];
  return { method: e.method, path: e.path, summary: e.summary, operationId: op.operationId,
    parameters: deref(spec, (spec.paths[e.path].parameters || []).concat(op.parameters || []), 3),
    requestBody: deref(spec, op.requestBody, 3), responses: deref(spec, op.responses, 3) };
}
