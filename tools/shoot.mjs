// Takes the screenshots listed in shots.json: serves app/, opens each view in headless Chromium,
// waits for window.__shotReady, fails on any request that leaves localhost or any page error,
// and saves a JPEG under 250 KB in screenshots/ as one-line base64 text (main.ts decodes it).
// Usage: node tools/shoot.mjs   (needs the playwright package on NODE_PATH)

import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname } from 'node:path';

const repo = new URL('../', import.meta.url).pathname;
const root = join(repo, 'app');
const outDir = join(repo, 'screenshots');
mkdirSync(outDir, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const port = 8097;
const server = createServer((req, res) => {
  const p = join(root, decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html'));
  try {
    res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' });
    res.end(readFileSync(p));
  } catch {
    res.writeHead(404);
    res.end();
  }
}).listen(port);

const shots = JSON.parse(readFileSync(join(repo, 'shots.json'), 'utf8'));
const browser = await chromium.launch();
const problems = [];
for (const s of shots) {
  const page = await browser.newPage({ viewport: s.viewport, deviceScaleFactor: 1 });
  page.on('request', (r) => { if (!r.url().startsWith(`http://localhost:${port}`) && !r.url().startsWith('data:')) problems.push('external ' + r.url()); });
  page.on('pageerror', (e) => problems.push(`${s.file}: ${e.message}`));
  await page.goto(`http://localhost:${port}/${s.path}`);
  await page.waitForFunction(() => window.__shotReady === true);
  await page.waitForTimeout(200);
  let q = 84, buf;
  do { buf = await page.screenshot({ type: 'jpeg', quality: q }); q -= 6; } while (buf.length > 250000 && q > 30);
  writeFileSync(join(outDir, s.file + '.b64'), buf.toString('base64'));
  console.log(s.file, buf.length, 'q', q + 6);
  await page.close();
}
await browser.close();
server.close();
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
