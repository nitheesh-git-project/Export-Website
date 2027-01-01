// Lists every piece of English on the site that has no translation yet, for every language, and translations nobody uses any more.
//   npm run build && node tools/translations.mjs          (add --list to print all the English in use)
// --new checks the new product pages (npm run build -- --new) instead of the pages that are live.
// Needs Playwright (npm install --no-save playwright).
import { createRequire } from 'node:module';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(import.meta.dirname, '..'), used = new Map(), fresh = process.argv.includes('--new');
const add = (k, where) => { if (/[a-z]/i.test(k.replace(/\{\w+\}/g, ''))) used.set(k, used.get(k) || where); };
const browser = await chromium.launch(), page = await browser.newPage();
await page.route(/^https?:/, (r) => r.abort());
for (const dir of ['fourfold', 'malnad-coast'].map((d) => d + (fresh ? '-new' : ''))) for (const f of readdirSync(join(root, 'dist', dir)).filter((x) => x.endsWith('.html'))) {
  await page.goto('file://' + join(root, 'dist', dir, f), { waitUntil: 'domcontentloaded' });
  const got = await page.evaluate(() => {
    const shop = JSON.parse(document.querySelector('#shop-data').textContent), B = (s) => s.replace(/\s+/g, ' ').trim().replaceAll(shop.name, '{B}').replace(/₹\d+(?:,\d+)*/g, '₹#');
    const form = document.querySelector('form[data-quote]');
    return [...Lang.keys(), ...document.title.split(' | ').map((x) => [x, 'title']), ...Object.values(shop.items).flatMap((i) => [i.name, i.product, i.variant, i.size].map((x) => [x, 'basket'])), ...Object.values(shop.grades).flat().map((x) => [x, 'grade']), ...(form ? [[form.dataset.about, 'message']] : [])].map(([k, w]) => [B(k), w]);
  });
  for (const [k, w] of got) add(k, w + ' ' + f);
}
await browser.close();
// the lines app.js and goods.js write themselves
const app = readFileSync(join(root, 'src/app.js'), 'utf8') + (fresh ? readFileSync(join(root, 'src/goods.js'), 'utf8') : '');
for (const [m] of app.matchAll(/\bt\([^;\n]*/g)) for (const [, k] of m.matchAll(/'([A-Z{][^']*)'/g)) add(k, 'app.js');
for (const k of ['For', 'Crop', 'Pack', 'Quantity', 'Deliver to', 'Name', 'Phone', 'Country', 'Condition', 'Ready from', 'Place']) add(k, 'message');
if (fresh) add('₹# for 100 g, GST included', 'goods.js');
used.delete('{B}');

if (process.argv.includes('--list')) for (const [k, w] of used) console.log(k + '\t' + w);
let bad = 0;
for (const c of ['hi', 'ta', 'kn', 'ml', 'te']) {
  const read = (f) => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {}), w = { ...read(join(root, 'src/lang', c + '.json')), ...(fresh ? read(join(root, 'src/lang/goods', c + '.json')) : {}) };
  const none = [...used.keys()].filter((k) => !w[k]), old = Object.keys(w).filter((k) => !used.has(k));
  const marks = (s) => (s.match(/<\/?\d+\/?>|\{\w+\}|₹#/g) || []).sort().join(' ');
  const broken = [...used.keys()].filter((k) => w[k] && marks(k) !== marks(w[k]));
  bad += none.length + broken.length;
  console.error(`${c}: ${used.size - none.length} of ${used.size} translated, ${old.length} no longer used` + [...none.slice(0, 40).map((k) => '\n  missing: ' + k), ...broken.map((k) => '\n  a mark is lost: ' + k)].join('') + (process.argv.includes('--old') ? old.map((k) => '\n  old: ' + k).join('') : ''));
}
process.exit(bad && !process.argv.includes('--list') ? 1 : 0);
