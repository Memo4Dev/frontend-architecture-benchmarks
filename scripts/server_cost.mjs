// Server-side cost of the proposed architecture: cold parse+index time per spec (fresh process each), and
// SSR response latency under concurrency (autocannon-like loop with fetch). Usage: node server_cost.mjs
import { execFileSync } from 'child_process'; import path from 'path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const specs = ['g5', 's8', 'g15', 'g30']; const out = {};
for (const s of specs) {
  const t = [];
  for (let i = 0; i < 10; i++) t.push(+execFileSync('node', ['-e', `import('${ROOT}/server-data.mjs').then(m=>{const d=m.load('${ROOT}/specs','${s}');console.log(d.parseMs)})`]).toString());
  out[s] = { coldParseMs: t };
}
for (const s of specs) {
  for (const conc of [1, 10, 50]) {
    const lat = []; const N = 200; let next = 0;
    await Promise.all(Array.from({ length: conc }, async () => {
      while (next < N) { next++; const t0 = performance.now(); const r = await fetch(`http://localhost:4002/?spec=${s}`); await r.arrayBuffer(); lat.push(performance.now() - t0); }
    }));
    lat.sort((a, b) => a - b);
    out[s][`ssr_c${conc}`] = { p50: lat[Math.floor(N * 0.5)], p95: lat[Math.floor(N * 0.95)], mean: lat.reduce((a, b) => a + b) / N };
  }
}
console.log(JSON.stringify(out, null, 1));
