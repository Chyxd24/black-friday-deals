// black-friday-deal-finder-01 entry: the site is the app/ folder beside this file, plain static files a browser
// opens at app/index.html (ES modules, CSS, no build step). Its eight Black Friday and Cyber Monday deals were
// found and checked in this session on each maker's own product page; nothing the site runs, styles or shows
// loads over the network, and each deal links out to its store. This program hands the entry in: it copies app/
// and screenshots/ from beside this file to /output and writes /output/dossier.json, the summary the judge reads
// (the screenshots, the first load's files and bytes, and the source), with the vendored make.fun library.
//
// Leave vendor/makefun-frontend.ts unchanged: the scorer requires dossier.json to be byte for byte what its own
// copy of that library writes.
//
// Serve locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The app/ files a first load of index.html needs. Kept explicit so a dropped file fails here,
// not in front of a judge. The dossier builder below copies the same set to /output. If any is missing the site would render broken, so fail
// loudly here rather than hand in a dossier of an empty page.
const REQUIRED_APP_FILES = ['index.html', 'style.css', 'main.js', 'views.js', 'scoring.js', 'data.js'];
for (const name of REQUIRED_APP_FILES) {
  if (!existsSync(join(here, 'app', name))) throw new Error(`app/${name} is missing`);
}
// The deals are authored as `export const deals = [ ... ];`. Pull that array out of the module text and
// require it to be present, non-empty, and well-formed enough that a placeholder would be obvious. A key
// may be set as `key: value` or, for the shared check time, as the shorthand `checked,`.
const dataSrc = readFileSync(join(here, 'app', 'data.js'), 'utf8');
const arrayMatch = dataSrc.match(/export const deals = \[([\s\S]*?)\n\];/);
if (!arrayMatch) throw new Error('app/data.js does not export a `deals` array');
const objects = arrayMatch[1].match(/\{[\s\S]*?\n  \},?/g) ?? [];
const REQUIRED_DEAL_KEYS = ['id', 'title', 'store', 'category', 'price', 'was', 'url', 'checked', 'source', 'verdict'];
if (objects.length < 6) throw new Error(`expected at least 6 deals, found ${objects.length}`);
for (const key of REQUIRED_DEAL_KEYS) {
  const withKey = objects.filter((o) => new RegExp(`\\b${key}\\s*[,:)]`).test(o)).length;
  if (withKey !== objects.length) throw new Error(`only ${withKey}/${objects.length} deals set ${key}`);
}
mkdirSync(out, { recursive: true });
// Remove a stray dossier from a previous build first, so the one written below is always authoritative.
for (const name of readdirSync(out)) {
  if (name === 'dossier.json') rmSync(join(out, name));
}
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes; the rest refuse an entry
// the scorer would refuse (more than 4 screenshots or one over 256 KiB; more than 993 files and directories in
// app/ or 16 MiB of app files: app/ counts beside /output's own 1000-entry cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
