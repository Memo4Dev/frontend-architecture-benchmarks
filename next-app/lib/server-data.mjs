// Server-side processing cache shared by the Express server (ablation variant).
import fs from 'fs'; import path from 'path';
import { buildIndex, opDetail } from '../shared/process.mjs';
const cache = new Map();
export function load(specDir, name) {
  if (!/^[a-z0-9]+$/.test(name)) throw new Error('bad spec');
  if (!cache.has(name)) {
    const t0 = performance.now();
    const spec = JSON.parse(fs.readFileSync(path.join(specDir, name + '.json'), 'utf8'));
    const index = buildIndex(spec);
    cache.set(name, { spec, index, parseMs: performance.now() - t0 });
  }
  return cache.get(name);
}
export { opDetail };
