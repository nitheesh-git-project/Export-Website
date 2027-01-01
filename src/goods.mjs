// The product page for small packs: big pictures first, then the price, the type and the weight, then the proof.
// One look for both sites (src/goods.css); each site keeps its own header and footer around it. Words: src/goods-words.mjs.
// Only built with  node build.mjs --new  (see build.mjs).
import { terms } from './content.mjs';
export { goods } from './goods-words.mjs';

// letters of the page, and the same letters for each language (added to the ones of the site)
export const goodsFonts = {
  base: 'family=Baloo+2:wght@500..800&family=Kalam:wght@700',
  ta: 'family=Baloo+Thambi+2:wght@500..800', kn: 'family=Baloo+Tamma+2:wght@500..800', ml: 'family=Baloo+Chettan+2:wght@500..800', te: 'family=Baloo+Tammudu+2:wght@500..800',
};

// where each pack stands in the "pack sizes" picture, in % from the left, so its weight is written right below it
const STANDS = { 3: [16.9, 40.3, 73.4], 4: [11.9, 29.9, 52.7, 80.6], small: [11.8, 28.6, 49.2, 78.5] };
const svg = (s, d, w = 2.1, box = 32) => `<svg viewBox="0 0 ${box} ${box}" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  bowl: '<path d="M4 14h24a12 12 0 0 1-24 0ZM9 10c1-4 5-4 6-1M17 10c0-4 5-5 6-1M10 27h12"/>',
  list: '<path d="M8 5h16v23H8ZM12 3h8v4h-8ZM12 14l2 2 3-3M12 21l2 2 3-3M20 15h1M20 22h1"/>',
  pin: '<path d="M16 29s9-8.500 9-16a9 9 0 0 0-18 0c0 7.500 9 16 9 16Z"/><circle cx="16" cy="13" r="3.500"/>',
  back: '<path d="M6 12h14a7 7 0 0 1 0 14H10M6 12l6-6M6 12l6 6"/>',
  van: '<path d="M3 8h16v14H3ZM19 13h6l4 4v5H19"/><circle cx="9" cy="24" r="2.500"/><circle cx="23" cy="24" r="2.500"/>',
};
const yes = '<svg class="yes" viewBox="0 0 30 30" width="30" height="30" role="img" aria-label="Yes"><circle cx="15" cy="15" r="15" fill="#1f7a3d"/><path d="M8.500 15.500l4.300 4.300 8.700-9.300" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const dash = '<svg viewBox="0 0 30 30" width="30" height="30" aria-hidden="true"><circle cx="15" cy="15" r="13.600" fill="none" stroke="#868e96" stroke-width="2.400"/><path d="M9.500 15h11" fill="none" stroke="#868e96" stroke-width="2.600" stroke-linecap="round"/></svg>';
const wave = '<svg viewBox="0 0 1366 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1366V34Q1195 76 1024 34T683 34 342 34 0 34Z" fill="#fff"/></svg>';

// gallery, in order: [picture, 1 when each type has its own, what the picture shows]
const GALLERY = [
  ['pour', 1, 'Poured from the pack into a bowl'], ['pick', 1, 'The pack, a full bowl and a hand picking one up'], ['look', 1, 'Very close up'], ['rows', 0, 'All the types, side by side'], ['film', 1], ['eat', 0, 'How it is used'],
  ['back', 1, 'Front and back of the pack'], ['vs', 0, 'Our pack beside an unmarked one'], ['steps', 0, 'The five steps'], ['checks', 0, 'What we check'], ['story', 0, 'Where it grows'], ['weights', 1, 'The pack weights, from small to large'],
];
const REAL = new Set(['look', 'eat', 'checks', 'story']); // real photos; the others are made with our packs

export function goodsPage({ p, G, products, media, film, slug, rupees, sizesOf, usual, esc, reel, limits, table, asOf }) {
  const kinds = p.buy.map(([v, prices, k]) => ({ id: slug(v), name: v, pack: k, prices, line: p.types.find((t) => t[3] === k)?.[1], ...G.kinds[k] }));
  const first = kinds[0], size = usual(p), d = terms.delivery;
  const only = (k, i) => ` data-kind="${k.id}"${i ? ' hidden' : ''}`;
  const each = (f) => kinds.map((k, i) => `<span${only(k, i)}>${f(k)}</span>`).join('');
  const img = (f, alt, w, h, x = '') => `<img src="${media(f)}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"${x}>`;
  const pack = (k, alt = '', x) => img(`sun-${k}.webp`, alt, 736, 1244, x);
  const step = (i) => `goods-step-${p.key}-${i + 1}.webp`;

  // ---------- pictures
  const name = (n, k) => `${REAL.has(n) ? 'goods' : 'sun'}-${n}-${k?.pack || p.key}`;
  // the same picture in two sizes: phones take the small one
  const shot = (f, alt, now) => `<img src="${media(f + '.webp')}" srcset="${media(f + '-s.webp')} 720w, ${media(f + '.webp')} 1200w" sizes="(max-width: 900px) 100vw, 640px" alt="${esc(alt)}" width="1200" height="1200" decoding="async"${now ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
  const say = (a, t) => `<figcaption><b>${a}</b>${t ? `<em>${t}</em>` : ''}</figcaption>`;
  const words = {
    pour: (k) => say(...k.pour), pick: (k) => `<figcaption><em>${k.pick}</em></figcaption>`, look: (k) => say(...k.look),
    rows: () => `${say('Which one is yours?')}${kinds.map((k, i) => `<p class="row" style="top:${G.rows[i]}%"><b>${k.row[0]}</b><em>${k.row[1]}</em></p>`).join('')}`,
    eat: () => say(...G.eat), story: () => say(...G.story), back: () => say('Front and back', 'every detail, printed'),
    vs: () => `<p class="half"><b>Ours</b></p><p class="half grey"><b>Unmarked</b></p><ul class="card">${G.beside.map((t) => `<li>${yes}<span>${t}</span>${dash}</li>`).join('')}</ul>`,
    steps: () => `${say('Five steps to your pack')}<ol>${G.steps.map(([a, t], i) => `<li>${img(step(i), '', 480, 480)}<span><b>${a}</b><i>${t}</i></span></li>`).join('')}</ol>`,
    checks: () => `${say('What we check', 'a limit for each, in writing')}<dl class="card">${G.checks.map(([a, n, x]) => `<div><dt>${a}</dt><dd><b>${n}</b>${x ? ` ${x}` : ''}</dd></div>`).join('')}</dl>`,
    weights: (k) => { const s = Object.keys(k.prices), at = s[0] === '50 g' ? STANDS.small : STANDS[s.length]; return `${say('Pick your pack', G.weights)}<p class="stands">${s.map((w, i) => `<b style="left:${at[i]}%">${w}</b>`).join('')}</p>`; },
  };
  const slides = GALLERY.flatMap(([n, per, alt]) => {
    if (n === 'film') return [`<li class="g-film">${film('film-' + first.pack, p.films[first.pack], true)}</li>`]; // app.js changes the film with the type
    return (per ? kinds : [null]).map((k, i) => `<li class="g-${n}"${k ? only(k, i) : ''}><figure>${shot(name(n, k), k ? `${k.title}. ${alt}` : alt, n === 'pour' && !i)}${words[n](k)}</figure></li>`);
  });
  const small = (f) => `<img src="${media(f + '-t.webp')}" alt="" width="200" height="200" loading="lazy" decoding="async">`;
  const thumbs = GALLERY.flatMap(([n, per, alt], g) => (per ? kinds : [null]).map((k, i) => `<button type="button"${k ? only(k, i) : ''} data-to="${g}" aria-label="${esc(alt || p.films[k.pack])}">${n === 'film' ? `${small('film-' + k.pack)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7Z" fill="currentColor"/></svg>` : small(name(n, k))}</button>`));
  const gallery = `<div class="gal"><div class="view"><ul class="track" tabindex="0" aria-label="Pictures of this product">${slides.join('')}</ul><button class="turn-to prev" type="button" aria-label="Previous picture">${svg(26, '<path d="M16 5l-8 8 8 8"/>', 3.2, 26)}</button><button class="turn-to next-pic" type="button" aria-label="Next picture">${svg(26, '<path d="M10 5l8 8-8 8"/>', 3.2, 26)}</button><p class="place-no" translate="no" aria-hidden="true">1 / ${GALLERY.length}</p></div><div class="thumbs">${thumbs.join('')}</div></div>`;

  // ---------- name, price and order
  const hundred = (n, s) => Math.round(n / (parseFloat(s) * (s.endsWith('kg') ? 1000 : 1)) * 100), now = first.prices[size];
  const form = `<form class="order1" id="order-${p.id}" data-buy="${p.id}">
<p class="cost"><strong data-price>${now ? rupees(now) : ''}</strong><span data-per>${now ? rupees(hundred(now, size)) + ' for 100 g, GST included' : ''}</span></p>
<fieldset><legend>Type</legend><div class="ch">${kinds.map((k, i) => `<label><input type="radio" name="variant" value="${k.id}"${reel(p, k.pack)}${i ? '' : ' checked'}><span>${k.name}</span></label>`).join('')}</div></fieldset>
<fieldset><legend>Weight</legend><div class="ch">${sizesOf(p).map((s) => `<label${s in first.prices ? '' : ' hidden'}><input type="radio" name="size" value="${slug(s)}"${s === size ? ' checked' : ''}><span>${s}</span></label>`).join('')}</div></fieldset>
<div class="by"><div class="qt" role="group" aria-label="How many packets"><button type="button" data-less aria-label="One packet less">−</button><output data-qty aria-live="polite">1</output><button type="button" data-more aria-label="One packet more">+</button></div><button class="ad" type="submit">Add to basket</button><a class="ad" data-ask href="@wholesale" hidden>Ask for a price</a><a class="wa" data-order target="_blank" rel="noopener" href="https://wa.me/">Order on WhatsApp</a></div></form>`;
  const open = (t, body, on) => `<details${on ? ' open' : ''}><summary>${t}</summary><div>${body}</div></details>`;
  const dl = (rows) => `<dl>${rows.map(([a, t]) => `<div><dt>${a}</dt><dd>${t}</dd></div>`).join('')}</dl>`;
  const fact = (...keys) => p.facts.filter(([a]) => keys.includes(a));
  const also = p.spec2 && p.id !== 'coffee'; // white pepper and the seeds come in small packs, green coffee beans only in bulk
  const trade = `<p>Bulk packs of 5, 10 and 25 kg, and a ${p.sack} for trade. Price by quote.</p>${p.id === 'cashew' ? '' : `<h3>${p.gradeTitle}</h3>${table('grades', p.gradeHead, p.grades)}<p class="small">${p.gradeNote}</p>`}${p.spec2 && !also ? `<h3>${p.spec2[0]}</h3>${limits(p.spec2[1])}` : ''}${dl(fact('HS code', 'GST in India'))}`;
  const side = `<div class="side"><div class="says"><h1>${each((k) => k.title)}</h1><p>${each((k) => k.line)}</p></div>${form}
<p class="ships">${svg(26, ICON.van)}<span>From ${rupees(d.small)}, by weight. About ${d.days} inside India.</span></p>
${p.warn ? `<p class="care"><strong>Please read.</strong> ${p.warn}</p>` : ''}<ul class="icons">${G.icons.map(([k, t]) => `<li><span>${svg(34, ICON[k])}</span>${t}</li>`).join('')}</ul>
<div class="ac">${open(p.id === 'cashew' ? 'About these cashews' : `About this ${p.name.toLowerCase()}`, dl(G.about), true)}${open('What we check', `${limits(p.spec)}${also ? `<h3>${p.spec2[0]}</h3>${limits(p.spec2[1])}` : ''}<p class="small">These are the limits we pack to. FSSAI is the food safety authority of India${p.id === 'black-pepper' ? ', and IS 1798 is the Indian Standard for black pepper' : ''}.</p>`)}${open('How it grows', `<p>${p.grown}</p>${dl(fact('Plant', 'Harvest', 'How it is processed'))}<h3>Check it yourself</h3><p>${p.check}</p><h3>Store it well</h3><p>${p.keep}</p>`)}${open('Buying for trade', trade)}${open('Delivery and returns', dl([['Delivery', `From ${rupees(d.small)}, by weight. About ${d.days} inside India.`], ['Price', 'GST is included. Only delivery is added.'], ['If something is wrong', `Send a photo within ${terms.returns} days. We replace it or return your money. <a href="@delivery">See the rules</a>`]]))}</div>
<div class="small">${asOf}</div></div>`;
  const soft = G.handful ? `<div class="soft"><h2>Good things in a handful</h2><dl>${G.handful.map(([a, n]) => `<div><dt>${a}</dt><dd>${n}%</dd><i style="--n:${n}%"></i></div>`).join('')}</dl><p class="small">Share of a day’s need in a 28 g handful. Typical figures for raw cashews, from the USDA food tables.</p></div>`
    : `<div class="soft"><h2>Check it at home</h2><ol>${G.home.map(([a, t]) => `<li><b>${a}</b><span>${t}</span></li>`).join('')}</ol></div>`;

  // ---------- the rest of the page
  const uses = `<section class="us w"><h2>${G.uses[0]}</h2><ul>${G.uses[1].map(([f, a, t, k, c]) => `<li><a href="#order-${p.id}" data-pick="${kinds.find((x) => x.pack === k).id}">${img(`goods-use-${f}.webp`, a, 640, 740)}<span><b>${a}</b><span>${t}</span><i>${c}</i></span></a></li>`).join('')}</ul></section>`;
  const versus = `<section class="vw">${wave}<div class="w"><h2>${G.versus[0]}</h2><div class="v3"><div>${kinds.map((k, i) => pack(k.pack, `${k.title}, our pack`, only(k, i))).join('')}<p>Ours</p></div><ul>${G.versus[1].map((t) => `<li>${yes}<span>${t}</span><em><small>Unmarked pack</small><span>Ask the seller</span></em></li>`).join('')}</ul><div>${img('goods-plain.webp', 'A plain pack with no details on it', 736, 1244)}<p>Unmarked pack</p></div></div></div></section>`;
  const steps = `<section class="ss w"><h2>Five steps before it reaches you</h2><ol>${G.steps.map(([a, t], i) => `<li>${img(step(i), '', 480, 480)}<i>${i + 1}</i><b>${a}</b><span>${t}</span></li>`).join('')}</ol></section>`;
  const low = (x) => x.buy.flatMap((v) => Object.entries(v[1])).filter((e) => e[1]).sort((a, b) => a[1] - b[1])[0];
  const others = `<section class="mo w"><h2>More from us</h2><ul>${products.filter((x) => x !== p).map((x) => `<li><a class="cd-${x.key}" href="@${x.id}">${img(`sun-pour-${x.buy[0][2]}-s.webp`, '', 720, 720)}<b>${x.name}</b><span>From ${rupees(low(x)[1])} for ${low(x)[0]}</span></a></li>`).join('')}</ul></section>`;
  const bulk = `<section class="nl"><div class="w"><div><h2>Buying in bulk? See your lot first</h2><p>We are a new company, so we show you proof instead of asking for trust.</p>${G.bulk ? `<p>${G.bulk}</p>` : ''}<a class="ad" href="@wholesale">Get a wholesale price</a></div><dl>${[['A film of your own lot', 'Shot close up, before you pay.'], ['A sample first', 'Up to 500 g of the same lot.'], ['Every lot checked', 'Against the limits on this page.'], ['All in writing', 'Grade, weight, price and date.']].map(([a, t]) => `<div><dt>${a}</dt><dd>${t}</dd></div>`).join('')}</dl></div></section>`;
  // on phones: a small bar with the chosen pack, once the big button has left the screen
  const bar = `<div class="sun keep" hidden>${kinds.map((k, i) => `<img src="${media(`sun-${k.pack}.webp`)}" alt="" width="736" height="1244" loading="lazy"${only(k, i)}>`).join('')}<p><b>${each((k) => k.title)}</b><span data-chosen translate="no"></span></p><button class="ad" type="submit" form="order-${p.id}">Add to basket</button></div>`;

  return `<div class="sun goods"><section class="hr w">${gallery}${side}${soft}</section>${uses}${versus}${steps}${others}${bulk}${bar}</div>`;
}
