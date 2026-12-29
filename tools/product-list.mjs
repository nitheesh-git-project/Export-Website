// Makes the A4 product list (PDF, one for each language) and the picture shown when a link is shared, for each brand.
// Run it after changing content.mjs, then build again:
//   npm run build && node tools/product-list.mjs && npm run build
// Needs Playwright (npm install --no-save playwright).
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { draft, siteUrl, contact, terms, packs, products } from '../src/content.mjs';
import { brands } from '../src/brands.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const look = {
  fourfold: { dark: '#0f0b09', light: '#f5eee7', mark: '#ef4b32', tray: '#e8ddd1', head: '300 1em/1 Archivo', stretch: '116%', sub: '600 1em/1.2 Archivo', body: 'Archivo' },
  malnad: { dark: '#123c3a', light: '#f2f0dc', mark: '#e3aa27', tray: '#e3aa27', head: '400 1em/1 "Rozha One"', stretch: '100%', sub: '400 1em/1.2 "Rozha One"', body: 'Mukta', size: '10pt/1.3' },
};
const type = { '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const table = (head, rows) => `<table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

// The words come from the site's own word files; the few that only stand in the product list are in src/lang/product-list.json.
const read = (f) => JSON.parse(readFileSync(join(root, 'src', 'lang', f + '.json'), 'utf8')), only = read('product-list');
const langs = { en: {}, ...Object.fromEntries(['hi', 'ta', 'kn', 'ml', 'te'].map((c) => [c, { ...read(c), ...only[c] }])) };
// faces for each script, and how much smaller the big headlines are in it
const face = {
  fourfold: { hi: 'Anek Devanagari', ta: 'Anek Tamil', kn: 'Anek Kannada', ml: 'Anek Malayalam', te: 'Anek Telugu' },
  malnad: { hi: 'Mukta', ta: 'Mukta Malar', kn: 'Noto Sans Kannada', ml: 'Noto Sans Malayalam', te: 'Noto Sans Telugu' },
};
const missing = new Set();

const browser = await chromium.launch();
for (const [lang, words] of Object.entries(langs)) for (const b of Object.values(brands)) {
  const L = look[b.pack], more = lang === 'en' ? '' : `, "${face[b.pack][lang]}"`, serif = b.pack === 'malnad' && !['en', 'hi'].includes(lang) ? `, "${face.malnad[lang].replace('Noto Sans', 'Noto Serif').replace('Mukta Malar', 'Noto Serif Tamil')}"` : more;
  const long = lang === 'ta' || lang === 'ml', z = lang === 'en' ? 1 : long ? .7 : .84;
  const k = { ...L, head: L.head + serif, sub: L.sub + serif, body: L.body + more, size: lang === 'en' ? L.size : '10pt/1.42' };
  const t = (s) => { if (lang === 'en' || !/[a-z]/i.test(s)) return s; const read = words['<0>Please read.</0> ' + s]; if (read) return read.replace(/^<0>.*?<\/0>\s*/, ''); const key = s.replaceAll(b.name, '{B}'); if (!words[key] && !/^[A-Z][A-Z0-9 .]*$/.test(key)) missing.add(key); return (words[key] ?? key).replaceAll('{B}', b.name).replace(/<\/?\d>/g, ''); };
  const page = await browser.newPage();
  await page.route('http://site/**', (r) => {
    const f = decodeURIComponent(new URL(r.request().url()).pathname);
    return f === '/' ? r.fulfill({ contentType: 'text/html', body: '<!DOCTYPE html>' }) : r.fulfill({ contentType: type[extname(f)], body: readFileSync(join(root, 'media', f)) });
  });
  await page.goto('http://site/');
  const base = `<meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?${b.fonts}&display=block">${lang !== 'en' && b.scripts[lang] ? `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${b.scripts[lang]}&display=block">` : ''}<style>
    * { margin: 0; box-sizing: border-box; } ul { list-style: none; padding: 0; } svg { display: block; }
    body { font: 400 ${k.size || '10.5pt/1.4'} ${k.body}, Arial, sans-serif; color: ${k.dark}; -webkit-print-color-adjust: exact; }
    h1, h2 { font: ${k.head}; font-stretch: ${k.stretch}; letter-spacing: -.02em; } h3, .n { font: ${k.sub}; }
    .logo { display: flex; align-items: center; gap: 10pt; font: ${k.sub}; font-size: 19pt; line-height: 1; } .logo svg { height: 1.7em; width: auto; } .logo b { font-weight: inherit; } .logo small { display: block; margin-top: 3pt; font: 500 9.5pt/1 ${k.body}; letter-spacing: 0; }`;

  // ---------- product list
  const first = ([, , , f]) => f;
  const cells = (rows) => rows.map((r) => r.map(t));
  const grades = (p) => `<h3>${t(p.gradeTitle)}</h3>${table(p.gradeHead.map(t), cells(p.grades))}<p class="fine">${t(p.gradeNote)}</p><h3>${t('Good to know')}</h3>${table(['', ''], p.facts.filter(([a]) => /Harvest|Best|HS|GST/.test(a)).map(([a, v]) => [`<strong>${t(a)}</strong>`, t(v)]))}`;
  const tests = (p) => { const top = ['What is tested', 'Limit', 'Set by'].map(t); return `<h3>${t(p.specTitle || (p.spec2 ? p.name : 'Specification'))}</h3>${table(top, cells(p.spec))}${p.spec2 ? `<h3>${t(p.spec2[0])}</h3>${table(top, cells(p.spec2[1]))}` : ''}`; };
  const warn = (p) => p.warn ? `<p class="warn">${t(p.warn)}</p>` : '';
  const foot = (p) => `<footer><span>${b.name}</span><span>${t(p.name)}</span></footer>`;
  const sheet = (p) => `<section class="page"><header class="crop"><div><h1>${t(p.name)}</h1><p>${t(p.origin ? `${p.also}. From ${p.origin}.` : `${p.also}. Origin written on each lot.`)}</p></div><img src="/heap-${p.heap || first(p.types[0])}.webp"></header>
    ${table(['Type', 'What it is', 'Packed in'].map(t), p.types.map(([n, d, q]) => [`<strong>${t(n)}</strong>`, t(d), t(q)]))}
    ${lang === 'en' ? `<div class="cols"><div>${grades(p)}</div><div>${tests(p)}</div></div>${warn(p)}${foot(p)}</section>`
    // the Indian languages run longer: a second page for the tests, so nothing gets too small to read
    : `${grades(p)}${foot(p)}</section><section class="page"><header class="crop"><div><h1>${t(p.name)}</h1></div><img src="/heap-${p.heap || first(p.types[0])}.webp"></header>${tests(p)}${warn(p)}${foot(p)}</section>`}`;
  const reach = [['WhatsApp', contact.whatsapp && '+' + contact.whatsapp], ['Phone', contact.phone], ['Email', contact.email], ['Address', contact.address], ['Website', siteUrl]].map(([a, v]) => [`<strong>${t(a)}</strong>`, v || (draft ? t('To be added') : '')]).filter((r) => r[1]);
  await page.setContent(`${base}
    @page { size: A4; margin: 0; } .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 15mm 20mm; overflow: hidden; break-after: page; } .page:last-child { break-after: auto; }
    .cover { margin: -14mm -15mm 0; padding: 14mm 15mm 0; background: ${k.dark}; color: ${k.light}; } .cover svg { color: ${k.mark}; } .cover h1 { font-size: ${38 * z}pt; margin-top: ${k.size ? 10 : 17}mm; } .cover p { max-width: 118mm; margin-top: 5mm; font-size: 12pt; }
    .heaps { display: grid; grid-template-columns: repeat(5, 1fr); align-items: end; gap: 4mm; padding: 6mm 0 5mm; } .heaps img, .crop img { width: 100%; }
    h2 { font-size: ${21 * z}pt; margin: ${k.size ? 4.5 : 7}mm 0 1mm; } h3 { font-size: ${lang === 'en' ? 13 : 11.5}pt; margin: ${lang === 'en' ? 7 : 5}mm 0 0; } table { width: 100%; border-collapse: collapse; margin-top: 2.5mm; } th { text-align: left; font-weight: 500; font-size: 9pt; } th, td { padding: ${k.size ? .85 : 1.4}mm 3mm ${k.size ? .85 : 1.4}mm 0; border-bottom: .6pt solid ${k.dark}; vertical-align: top; } th:last-child, td:last-child { padding-right: 0; } thead tr:has(th:empty) { display: none; }
    .crop { display: grid; grid-template-columns: 1fr 52mm; align-items: center; margin: -14mm -15mm 4mm; padding: 9mm 15mm 7mm; background: ${k.dark}; color: ${k.light}; } .crop h1 { font-size: ${34 * z}pt; } .crop p { margin-top: 3mm; font-size: 12pt; }
    .cols { display: grid; grid-template-columns: 1fr 1.12fr; gap: 9mm; } .cols td, .cols th { font-size: ${lang === 'en' ? '9.6pt' : 'inherit'}; } .fine { margin-top: 2mm; font-size: 9pt; } .warn { margin-top: 7mm; padding: 4mm 5mm; background: #ffd84a; color: #1b1300; font-weight: 500; }
    .two { display: grid; grid-template-columns: 1fr 1fr; gap: 9mm; } footer { position: absolute; left: 15mm; right: 15mm; bottom: 9mm; display: flex; justify-content: space-between; font-size: 9pt; }
  </style><section class="page"><div class="cover"><div class="logo">${lang === 'en' ? b.logo : b.logo.replace(/<small>.*?<\/small>/, '')}</div><h1>${t('Product list')}</h1><p>${t('Cashew, arecanut, black pepper, cardamom and coffee from South India. Packets, bulk packs, sacks and full loads.')}</p><div class="heaps">${products.map((p) => `<img src="/heap-${p.heap || p.key}.webp">`).join('')}</div></div>
    <h2>${t('What we sell')}</h2>${table(['Crop', 'Types and grades', 'Bulk packs', 'Sack or carton'].map(t), products.map((p) => [`<strong>${t(p.name)}</strong>`, t(`${p.summary}. ${p.sizing}`), t('5, 10 and 25 kg'), t(p.sack)]))}
    <div class="two"><div><h2>${t('Smallest order')}</h2>${table(['', ''], packs.map(([n, s, m]) => [`<strong>${t(n)}</strong><br>${t(s)}`, t(m)]))}</div><div><h2>${t('Talk to us')}</h2>${table(['', ''], reach)}<p class="fine">${t(`Ask for a price with the crop, grade, quantity and place. We reply ${terms.reply}.`)}</p></div></div><footer><span>${b.name}</span><span>${t(draft ? 'Draft. Terms to be confirmed' : 'Prices by quote')}</span></footer></section>${products.map(sheet).join('')}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // flatten the cut-out pictures on the page colour, so the file stays small enough to send
  await page.evaluate((bg) => Promise.all([...document.images].map((i) => {
    const c = Object.assign(document.createElement('canvas'), { width: 560, height: Math.round(560 * i.naturalHeight / i.naturalWidth) }), x = c.getContext('2d');
    x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0, c.width, c.height); i.src = c.toDataURL('image/jpeg', .86); return i.decode();
  })), k.dark);
  // longer languages: a page that is too full is set a little smaller, step by step, until it fits
  if (lang !== 'en') { const least = await page.evaluate(() => Math.min(...[...document.querySelectorAll('.page')].map((p) => {
    const parts = [...p.children].filter((c) => !c.matches('footer, header, .cover')), end = () => Math.max(...parts.map((c) => c.getBoundingClientRect().bottom)), top = p.querySelector('footer').getBoundingClientRect().top;
    let z = 1; while (end() > top - 6 && z > .7) { z -= .02; parts.forEach((c) => { c.style.zoom = z; }); } return z;
  }))); if (least < .86) console.log('  small print:', b.name, lang, least.toFixed(2)); }
  const over = await page.evaluate(() => [...document.querySelectorAll('.page')].map((p, i) => { const end = Math.max(...[...p.children].filter((c) => c.tagName !== 'FOOTER').map((c) => c.getBoundingClientRect().bottom)); return end > p.querySelector('footer').getBoundingClientRect().top ? i + 1 : 0; }).filter(Boolean));
  if (over.length) throw Error(`${b.name}: page ${over} of the product list is too full by ${await page.evaluate(() => { const p = document.querySelector(".page"); return Math.round(p.querySelector(".two").getBoundingClientRect().bottom - p.querySelector("footer").getBoundingClientRect().top); })} px on page 1`);
  await page.pdf({ path: join(root, 'media', b.dir + '-product-list' + (lang === 'en' ? '' : '-' + lang) + '.pdf'), preferCSSPageSize: true, printBackground: true, tagged: true });

  if (lang !== 'en') { await page.close(); console.log(b.name, lang, 'product list'); continue; }
  // ---------- picture for shared links
  await page.setViewportSize({ width: 1200, height: 630 });
  await page.setContent(`${base}
    body { width: 1200px; height: 630px; padding: 54px 60px 0; background: ${k.dark}; color: ${k.light}; overflow: hidden; } .logo { font-size: 40px; gap: 18px; } .logo svg { color: ${k.mark}; } .logo small { font-size: 21px; margin-top: 8px; } h1 { font-size: 60px; line-height: 1.08; margin-top: 34px; max-width: 1060px; }
    ul { display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; margin-top: 34px; } li { display: grid; align-items: center; padding: 14px 14px 30px; height: 300px; background: ${k.tray}; border-radius: ${b.pack === 'malnad' ? '140px 140px 0 0' : '0'}; } li:first-child { border-radius: ${b.pack === 'malnad' ? '140px 140px 0 0' : '120px 0 0 0'}; } li img { width: 100%; }${b.pack === 'malnad' ? '' : ' li:nth-child(1) { background: #a23c1d; } li:nth-child(2) { background: #f6b48c; border-radius: 0 120px 0 0; } li:nth-child(3) { background: #c3d2c4; border-radius: 0 0 120px 0; } li:nth-child(4) { background: #c6d25c; border-radius: 120px; } li:nth-child(5) { background: #ee9a55; border-radius: 0 0 0 120px; }'}${b.pack === 'malnad' ? ' li:nth-child(1) { background: #a63d1f; } li:nth-child(3) { background: #f0c9a0; } li:nth-child(4) { background: #c9d873; } li:nth-child(5) { background: #a9c9bd; }' : ''}
  </style><div class="logo">${b.logo}</div><h1>Cashew, arecanut, pepper, cardamom and coffee from South India</h1><ul>${products.map((p) => `<li><img src="/heap-${p.heap || p.key}.webp"></li>`).join('')}</ul>`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(root, 'media', b.pack + '-share.jpg'), type: 'jpeg', quality: 86 });
  await page.close();
  console.log(b.name, 'product list and share picture');
}
await browser.close();
if (missing.size) { console.log('Not translated yet:'); for (const m of missing) console.log('  ' + m); }
