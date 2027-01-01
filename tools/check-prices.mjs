// Checks every price, delivery charge and language on both built sites against src/prices.json.
//   npm run build && node tools/check-prices.mjs          (--new checks the new product pages too, after npm run build -- --new)
import { createRequire } from 'node:module';
import fs from 'node:fs';
import { join } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(import.meta.dirname, '..', 'dist') + '/', sheet = JSON.parse(fs.readFileSync(join(import.meta.dirname, '..', 'src/prices.json')));
const seeds = sheet.prices.cardamom.Seeds; // a type with no price is dropped from the basket
const usual = ['100 g', '250 g', '1 kg'], forms = Object.values(sheet.prices).flatMap(Object.values).reduce((n, p) => n + Object.keys(p || usual).length, 0);
const { small, kg } = sheet.delivery, cost = (halves) => Math.ceil((small + (halves - 1) * (kg - small) / 2) / 5) * 5;
const rup = (n) => '₹' + n.toLocaleString('en-IN'), slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// the price behind a basket line such as cashew-splits-250-g
const priceOf = (k) => { for (const [c, kinds] of Object.entries(sheet.prices)) for (const [v, p] of Object.entries(kinds)) for (const [s, n] of Object.entries(p || {})) if (k === [c, slug(v), slug(s)].join('-')) return n; };
const bad = [], fresh = process.argv.includes('--new'), shots = process.argv.slice(2).find((a) => !a.startsWith('--')); let checks = 0;
const is = (ok, what) => { checks++; if (!ok) bad.push(what); };
(async () => {
  const br = await chromium.launch();
  await Promise.all(['fourfold', 'malnad-coast'].flatMap((d) => [[390, 844], [1440, 900]].map(async ([w, h]) => {
    const cx = await br.newContext({ viewport: { width: w, height: h } }); await cx.route(/^https?:/, (r) => r.abort());
    const p = await cx.newPage(); p.on('pageerror', (e) => bad.push(d + ' ' + e.message));
    for (const l of ['en', 'hi', 'ta', 'kn', 'ml', 'te']) {
      const at = `${d} ${w} ${l} `;
      const open = async (f) => { await p.goto(`file://${root}${d}${fresh ? '-new' : ''}/${f}.html`, { waitUntil: 'load' }); await p.evaluate(async (c) => { await Lang.set?.(c); }, l); await p.waitForTimeout(150); };
      const read = () => p.evaluate(() => { const out = [];
        for (const f of document.querySelectorAll('form[data-buy]')) for (const v of f.querySelectorAll('[name=variant]')) for (const s of f.querySelectorAll('[name=size]')) {
          v.checked = true; f.dispatchEvent(new Event('change', { bubbles: true })); if (s.closest('label').hidden) continue; // not sold in this size
          s.checked = true; f.dispatchEvent(new Event('change', { bubbles: true }));
          const vis = (n) => !n.hidden; out.push([f.dataset.buy, v.value, s.value, f.querySelector('[data-price]').textContent, vis(f.querySelector('[type=submit]')), vis(f.querySelector('[data-ask]'))]); }
        return out; });
      await open('shop');
      is(await p.evaluate(() => document.documentElement.lang) === l, at + 'language not set');
      const got = await read();
      if (fresh) for (const c of Object.keys(sheet.prices)) { await open(c); got.push(...await read()); }
      is(got.length === forms * (fresh ? 2 : 1), at + 'forms ' + got.length);
      if (fresh) await open('shop');
      for (const [c, v, s, price, add, ask] of got) { const want = Object.entries(sheet.prices[c]).find(([k]) => slug(k) === v)[1], n = want && want[s.replace('-', ' ')];
        is(n ? price === rup(n) && add && !ask : !/₹/.test(price) && !add && ask, at + [c, v, s, price, add, ask]); }
      const text = await p.evaluate(() => document.body.innerText); is(text.includes(sheet.updated), at + 'no date'); is(!/₹60\b|999|Sample price/.test(text), at + 'old text');
      is(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), at + 'shop too wide');
      if (shots && ['en', 'ml'].includes(l)) { await p.evaluate(() => { const f = document.querySelector('form[data-buy="cardamom"]'); f.querySelectorAll('[name=variant]')[1].checked = true; f.dispatchEvent(new Event('change', { bubbles: true })); const c = document.querySelector('[name=crop][value=cardamom], [name=crop][value=card]'); if (c) c.click(); f.scrollIntoView({ block: 'center' }); }); await p.waitForTimeout(500); await p.screenshot({ path: `${shots}/${d}-${w}-${l}-shop.png` }); }
      for (const [b, want] of [[{ 'cashew-splits-100-g': 1 }, cost(1)], [{ 'cardamom-green-pods-7-mm-50-g': 3 }, cost(1)], [{ 'cashew-splits-250-g': 2 }, cost(2)], [{ 'cashew-splits-1-kg': 1 }, cost(3)], [{ 'cashew-whole-cashews-500-g': 1 }, cost(2)], [{ 'cashew-whole-cashews-100-g': 2 }, cost(1)], [{ 'cashew-splits-1-kg': 2, 'cardamom-seeds-1-kg': 3 }, cost(seeds ? 11 : 5)]]) {
        await p.evaluate(([k, v]) => localStorage.setItem(k, v), [d + '-basket', JSON.stringify(b)]); await open('basket');
        const [tot, del, pay] = await p.evaluate(() => ['total', 'delivery', 'pay'].map((x) => document.querySelector(`[data-${x}]`).textContent));
        const goods = Object.entries(b).reduce((a, [k, n]) => a + n * (priceOf(k) || 0), 0);
        is(tot === rup(goods) && del === rup(want) && pay === rup(goods + want), at + [tot, del, pay, goods, want]); }
      if (shots && l === 'en') await p.screenshot({ path: `${shots}/${d}-${w}-basket.png` });
      await p.evaluate((k) => localStorage.removeItem(k), d + '-basket');
    }
    await cx.close();
  })));
  await br.close(); console.log(checks + ' checks, ' + bad.length + ' wrong'); console.log([...new Set(bad)].slice(0, 25).join('\n')); process.exit(bad.length ? 1 : 0);
})();
