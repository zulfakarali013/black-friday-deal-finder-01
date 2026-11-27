// TrueTag's hand-in program (Node 22, standard library only). The site is app/: static files a
// browser opens at app/index.html (ES modules and CSS, no build step, nothing loaded over the
// network; each deal links out to its store's own search). This copies app/ and screenshots/ to
// /output and writes /output/dossier.json with the vendored make.fun library, left unchanged.
//
// Run locally:  node serve.ts            (site on http://localhost:8080)
//               mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync, cpSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });

// Screenshots are kept in the repo as one-line base64 text (screenshots/*.jpg.b64) so the
// repository stays plain text; each is decoded back to the real JPEG render here.
const shotsIn = join(here, 'screenshots');
if (existsSync(shotsIn)) {
  for (const name of readdirSync(shotsIn).sort()) {
    const target = join(out, 'screenshots', name.endsWith('.b64') ? name.slice(0, -4) : name);
    const raw = readFileSync(join(shotsIn, name));
    writeFileSync(target, name.endsWith('.b64') ? Buffer.from(raw.toString('utf8').trim(), 'base64') : raw);
  }
}

// The scorer's own caps: at most 4 screenshots of 256 KiB each, 993 entries and 16 MiB in app/,
// and 160 KiB of source text in the dossier.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
