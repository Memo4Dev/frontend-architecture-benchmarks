// Cold-load benchmark harness. Usage: node measure.mjs <out.jsonl> <runs> <profile:desktop|mobile> <specs,comma> <variants,comma>
import { chromium } from 'playwright-core'; import fs from 'fs';
const [out, RUNS, PROFILE, SPECS, VARIANTS] = process.argv.slice(2);
const URLS = {
  naive: (s) => `http://localhost:4001/?mode=naive&spec=${s}`,
  virtual: (s) => `http://localhost:4001/?mode=virtual&spec=${s}`,
  serverindex: (s) => `http://localhost:4001/?mode=serverindex&spec=${s}`,
  nextssr: (s) => `http://localhost:4002/?spec=${s}`,
};
const PROFILES = {
  desktop: { cpu: 1, net: null },
  // Lighthouse-like "slow 4G / mid-tier mobile": 4x CPU slowdown, 150 ms RTT, 1.6 Mbps down (Lighthouse mobile) is too slow for 15 MB; use 10 Mbps down / 40 ms RTT.
  mobile: { cpu: 4, net: { offline: false, latency: 40, downloadThroughput: 10e6 / 8, uploadThroughput: 5e6 / 8 } },
};
const INIT = `
window.__m = { lt: [], ev: [], lcp: 0, fcp: 0 };
new PerformanceObserver(l => { for (const e of l.getEntries()) if (e.name === 'first-contentful-paint') __m.fcp = e.startTime; }).observe({ type: 'paint', buffered: true });
new PerformanceObserver(l => { for (const e of l.getEntries()) __m.lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
new PerformanceObserver(l => { for (const e of l.getEntries()) __m.lt.push([e.startTime, e.duration]); }).observe({ type: 'longtask', buffered: true });
new PerformanceObserver(l => { for (const e of l.getEntries()) if (e.interactionId) __m.ev.push([e.interactionId, e.name, e.duration]); }).observe({ type: 'event', buffered: true, durationThreshold: 16 });
`;
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const conds = []; for (const s of SPECS.split(',')) for (const v of VARIANTS.split(',')) conds.push([v, s]);
const prof = PROFILES[PROFILE];
for (let run = +(process.env.START || 0); run < +RUNS; run++) {
  for (const [variant, spec] of shuffle([...conds])) {
    const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: true, args: ['--disable-extensions', '--no-first-run', '--enable-precise-memory-info'] });
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage(); await page.addInitScript(INIT);
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Network.enable'); await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    await cdp.send('Performance.enable');
    if (prof.cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: prof.cpu });
    if (prof.net) await cdp.send('Network.emulateNetworkConditions', prof.net);
    let bytes = 0; cdp.on('Network.loadingFinished', (e) => { bytes += e.encodedDataLength; });
    const rec = { variant, spec, profile: PROFILE, run, ok: true };
    try {
      const t0 = Date.now();
      await page.goto(URLS[variant](spec), { waitUntil: 'load', timeout: 300000 });
      await page.waitForFunction(() => window.__listReady && document.querySelector('#detail'), null, { timeout: 300000, polling: 50 });
      await page.waitForTimeout(3000); // quiet window: long tasks after this point are not counted in TBT
      const m = await page.evaluate(() => ({ ...__m, listReady: window.__listReady, ttfb: performance.getEntriesByType('navigation')[0].responseStart }));
      rec.ttfb = m.ttfb;
      rec.fcp = m.fcp; rec.lcp = m.lcp; rec.listReady = m.listReady; rec.wallMs = Date.now() - t0 - 3000;
      rec.tbt = m.lt.filter(([s]) => s >= m.fcp).reduce((a, [, d]) => a + Math.max(0, d - 50), 0);
      rec.longestTask = Math.max(0, ...m.lt.map(([, d]) => d));
      const pm = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value]));
      rec.heapPreGcMB = pm.JSHeapUsedSize / 1048576;
      await cdp.send('HeapProfiler.enable'); await cdp.send('HeapProfiler.collectGarbage');
      const pm2 = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value]));
      rec.heapMB = pm2.JSHeapUsedSize / 1048576; rec.domNodes = pm2.Nodes; rec.transferKB = bytes / 1024;
      // Scripted interactions for INP: select an endpoint, type a filter, clear it, scroll.
      await page.locator('#scroller .row').nth(4).click(); await page.waitForTimeout(500);
      await page.click('#search'); await page.keyboard.type('list', { delay: 150 }); await page.waitForTimeout(500);
      for (let i = 0; i < 4; i++) { await page.keyboard.press('Backspace'); await page.waitForTimeout(150); }
      await page.waitForTimeout(500);
      await page.locator('#scroller .row').nth(2).click(); await page.waitForTimeout(1000);
      const ev = await page.evaluate(() => __m.ev);
      const per = {}; for (const [id, , d] of ev) per[id] = Math.max(per[id] || 0, d);
      const vals = Object.values(per); rec.interactions = vals.length; rec.inp = vals.length ? Math.max(...vals) : 0;
    } catch (e) { rec.ok = false; rec.error = String(e).slice(0, 300); }
    fs.appendFileSync(out, JSON.stringify(rec) + '\n');
    console.log(JSON.stringify(rec));
    await browser.close();
  }
}
