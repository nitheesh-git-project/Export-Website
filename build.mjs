// node build.mjs            -> dist/<brand>/ with one HTML file per page
// node build.mjs --preview  -> dist/<brand>-preview/ with every page in a single index.html
// --old-pages               -> the product pages the sites had before 1 January 2027, in folders of their own: dist/<brand>-old/ (the pages used now are in src/goods.mjs)
import { cpSync, mkdirSync, rmSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import * as C from './src/content.mjs';
import { brands } from './src/brands.mjs';
import { goods, goodsPage, goodsFonts } from './src/goods.mjs';

const { products, packs, steps, contact, company, registrations, draft, onPack, ownLabel, terms, paths, proof, places, papers, farmSteps, faq, policies, siteUrl, analytics, pricesUpdated } = C;
const root = import.meta.dirname, preview = process.argv.includes('--preview'), fresh = !process.argv.includes('--old-pages');
// Every language: its own name, and its name in English. The words are in src/lang/hi.json and so on: English on the left, the translation on the right.
const langs = { en: ['English', 'English'], hi: ['हिन्दी', 'Hindi'], ta: ['தமிழ்', 'Tamil'], kn: ['ಕನ್ನಡ', 'Kannada'], ml: ['മലയാളം', 'Malayalam'], te: ['తెలుగు', 'Telugu'] };
const wordsIn = (...f) => { const p = join(root, 'src', 'lang', ...f); return existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : {}; };
// the lines of the new product pages are in src/lang/goods
const words = (c) => ({ ...wordsIn(c + '.json'), ...(fresh ? wordsIn('goods', c + '.json') : {}) });
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const PILE = [1240, 755]; // size of the stacked-sacks picture
const PACK = { packet: [736, 1244], bulk: [650, 1046], sack: [751, 924] }; // sizes of the pack pictures
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const rupees = (n) => '₹' + n.toLocaleString('en-IN');
const least = (p) => Math.min(...p.buy.flatMap((v) => Object.values(v[1])).filter(Boolean)); // types with no price yet are left out
// every packet size of a crop, smallest first; a type that does not come in one of them has it hidden
const grams = (s) => parseFloat(s) * (s.endsWith('kg') ? 1000 : 1);
const sizesOf = (p) => [...new Set(p.buy.flatMap((v) => Object.keys(v[1])))].sort((a, b) => grams(a) - grams(b));
const usual = (p) => (p.first in p.buy[0][1] ? p.first : '250 g'); // the size that is picked at first: the one printed on the packet
const packets = (p) => `${sizesOf(p)[0]} to 1 kg`;
const soft = (s) => (/^\w+ [A-Z]/.test(s) ? s : s[0].toLowerCase() + s.slice(1)); // inside a sentence. Red Rashi keeps its capitals
const from = (p) => (p.origin ? `From ${p.origin}.` : 'Origin written on each lot.');
// a note for the owner, shown only while draft is true
const todo = (t) => (draft ? `<p class="todo">${t}</p>` : '');
const tba = draft ? 'To be added' : '';

function site(b) {
  const used = new Set();
  const media = (f) => { used.add(f); return 'media/' + f; };
  const pic = (f, alt, w, h, x = '') => `<img src="${media(f)}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"${x}>`;
  const packPic = (k, alt, x) => pic(`${b.pack}-${k}.webp`, alt, ...(PACK[k] || PACK.packet), x);
  // the small packs as they are sold: on the product pages, in the shop and in the basket
  const retail = (k) => (fresh ? 'sun' : b.pack) + `-${k}.webp`;
  const pile = (alt, x) => pic(`${b.pack}-pile.webp`, alt, PILE[0], PILE[1], x);
  const heap = (k, alt = '', x) => pic(`heap-${k}.webp`, alt, 760, 560, x);
  // a crop with p.films has one short film per type: picking a type changes the film
  const film = (k, label, kinds) => {
    media(k + '.mp4'); media(k + '-s.mp4');
    return `<div class="film"${kinds ? ' data-kinds' : ''}><video data-film="media/${k}" poster="${media(k + '-poster.webp')}" muted loop playsinline preload="none" width="1440" height="1440" aria-label="${esc(label)}"></video><button type="button" class="playpause" aria-label="Play film"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path class="i-play" d="M7 4v16l13-8Z"/><path class="i-pause" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg></button></div>`;
  };
  const go = (href, text, kind = 'main') => `<a class="btn ${kind}" href="@${href}">${text}</a>`;
  const table = (cls, headRow, rows) => `<table class="${cls}"><thead><tr>${headRow.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td data-l="${esc(headRow[i])}">${c}</td>` : `<th scope="row">${c}</th>`)).join('')}</tr>`).join('')}</tbody></table>`;

  // every variant and size as one priced item
  const items = {};
  for (const p of products) for (const [v, prices, pack] of p.buy) Object.entries(prices).forEach(([s, price]) => { items[[p.id, slug(v), slug(s)].join('-')] = { product: p.name, variant: v, name: v.toLowerCase().includes(p.name.toLowerCase()) || p.id === 'black-pepper' ? v : `${p.name}, ${soft(v)}`, size: s, price, img: media(retail(pack)) }; });

  const asOf = `<p class="fine">Prices follow the market and can change from day to day. Last updated: <span translate="no">${pricesUpdated}</span></p>`;
  // the colour behind a packet, chosen to set off that packet's own colour
  const shade = (pack, kind = 'style') => (kind === 'style' ? ` style="--leaf: ${b.behind[pack]}"` : ` data-leaf="${b.behind[pack]}"`);
  const reel = (p, pack) => { if (!p.films) return ''; const k = 'film-' + pack; ['.mp4', '-s.mp4', '-poster.webp'].forEach((x) => media(k + x)); return ` data-reel="media/${k}" data-end="${media(k + (pack === 'cashew' ? '-poster.webp' : '-end.webp'))}" data-l="${esc(p.films[pack])}"`; };
  const buy = (p) => `<form class="buy" data-buy="${p.id}">
<fieldset><legend>Type</legend><div class="chips">${p.buy.map(([v, , pack], i) => `<label><input type="radio" name="variant" value="${slug(v)}" data-pack="${media(retail(pack))}"${shade(pack, 'data-')}${reel(p, pack)}${i ? '' : ' checked'}><span>${v}</span></label>`).join('')}</div></fieldset>
<fieldset><legend>Packet</legend><div class="chips">${sizesOf(p).map((s) => `<label${s in p.buy[0][1] ? '' : ' hidden'}><input type="radio" name="size" value="${slug(s)}"${s === usual(p) ? ' checked' : ''}><span>${s}</span></label>`).join('')}</div></fieldset>
<div class="pay"><strong data-price>${rupees(p.buy[0][1][usual(p)])}</strong><button class="btn main" type="submit" aria-label="Add ${esc(p.name.toLowerCase())} to basket">Add to basket</button><a class="btn main" data-ask href="@wholesale" hidden>Ask for a price</a></div></form>`;

  // ---------- forms that write a message for WhatsApp or email
  const chips = (name, list, on) => `<div class="chips">${list.map((v) => `<label><input type="radio" name="${name}" value="${esc(v)}" required${v === on ? ' checked' : ''}><span>${v}</span></label>`).join('')}</div>`;
  const text = (n, label, x = '', opt = true) => `<label>${label}${opt ? ' <small>optional</small>' : ''}<input name="${n}"${opt ? '' : ' required'} ${x}></label>`;
  const pick = (n, label, list) => `<label>${label}<select name="${n}">${list.map(([v, t]) => `<option value="${esc(v)}">${esc(t ?? v)}</option>`).join('')}</select></label>`;
  const amount = (units) => `<label>Quantity<span class="amount"><input name="qty" inputmode="decimal" placeholder="e.g. 500" autocomplete="off"><select name="unit" aria-label="Unit">${units.map((u) => `<option>${u}</option>`).join('')}</select></span></label>`;
  const sendRow = `<p class="note" data-note role="status"></p><div class="acts"><a class="btn main" data-wa target="_blank" rel="noopener" href="https://wa.me/">Send on WhatsApp</a><a class="btn line" data-mail href="mailto:">Send by email</a><button class="btn text" type="button" data-copy>Copy message</button></div>
<details class="see"><summary>Read the message before you send it</summary><p class="message" data-message></p></details>${contact.whatsapp ? '' : todo('Your WhatsApp number is not in yet, so WhatsApp will ask who to send this to.')}`;
  const quote = (product = '', about = '') => `<form class="quote" data-quote data-about="${esc(about)}">
<fieldset><legend>Which crop?</legend>${chips('product', products.map((p) => p.name), product)}</fieldset>
<div class="fields">${pick('grade', 'Type or grade', [['', 'Not sure, please advise']])}${pick('pack', 'Pack', [['', 'Not sure, please advise'], ...packs.slice(0, 3).map(([n, s]) => [n, `${n}, ${s}`])])}</div>
<div class="fields">${amount(['kg', 'tonnes', 'packets'])}${text('dest', 'Deliver to', 'placeholder="City or port" autocomplete="off"', false)}</div>
<div class="fields">${text('name', 'Your name', 'autocomplete="name"', false)}${text('company', 'Company', 'autocomplete="organization"')}</div>
<div class="fields">${text('phone', 'Phone or WhatsApp', 'type="tel" autocomplete="tel" placeholder="With country code"', false)}${text('country', 'Country', 'autocomplete="country-name"', false)}</div>
${sendRow}</form>`;
  const farm = `<form class="quote" data-farm>
<fieldset><legend>What do you grow?</legend>${chips('product', products.map((p) => p.name))}</fieldset>
<div class="fields">${amount(['kg', 'quintals', 'tonnes', 'bags'])}${text('ready', 'Ready from', 'placeholder="e.g. now, or 15 January" autocomplete="off"')}</div>
<div class="fields">${text('state', 'Condition', 'placeholder="e.g. dried, in husk, sorted" autocomplete="off"')}${text('place', 'Village and district', 'autocomplete="off"', false)}</div>
<div class="fields">${text('name', 'Your name', 'autocomplete="name"', false)}${text('phone', 'Phone', 'type="tel" autocomplete="tel"', false)}</div>
${sendRow}</form>`;
  const quoteBand = (product, about, h = b.quote[0]) => `<section class="ask" id="${preview ? '' : 'quote'}"><div class="wrap two"><div><h2>${h}</h2><p class="lead">${b.quote[1]}</p><h3 class="how">${b.steps}</h3><ol>${steps.map(([a, t]) => `<li><strong>${a}</strong><span>${t}</span></li>`).join('')}</ol></div>${quote(product, about)}</div></section>`.replace(' id=""', '');

  // ---------- pieces used on several pages
  const stock = table('stock', ['Crop', 'Types and grades', 'Packets', 'Bulk packs', 'Sacks', 'Next step'], products.map((p) => [
    `<a href="@${p.id}">${heap(p.heap || p.key)}<span><strong>${p.name}</strong><small>${p.origin || 'Origin written on each lot'}</small></span></a>`,
    `${p.summary}<small>${p.sizing}</small>`, `${packets(p)}<small>From ${rupees(least(p))}</small>`, `5, 10 and 25 kg<small>Price by quote</small>`, `${p.sack}<small>Price by quote</small>`,
    `<a class="btn line" href="@${p.id}">Full details<span class="sr"> for ${p.name.toLowerCase()}</span></a>`]));
  const packRow = `<div class="packrow">${packs.map(([n, s, min, t, k], i) => `<figure><span class="shelfpic p${i + 1}">${k === 'pile' ? pile('Full jute sacks stacked on a pallet, with one standing in front') : packPic(k, `${b.name} ${n.toLowerCase()}`)}</span><figcaption><h3>${n}</h3><p class="big">${s}</p><p class="min">Smallest order: <strong>${min}</strong></p><p>${t}</p></figcaption></figure>`).join('')}</div>`;
  const wide = (k, alt, w, h) => `<div class="wide">${pic(`${b.pack}-${k}.webp`, alt, w, h)}</div>`;
  const range = wide('range', `The ${b.name} range: five retail pouches, a 10 kg bulk bag and a jute trade sack`, 2200, 1100);
  const band = (acts = '') => `<section class="packs">${b.beforePacks}<div class="wrap"><div class="two head"><h2>${b.packs[0]}</h2><p class="lead">${b.packs[1]}</p></div>${packRow}${acts ? `<div class="acts">${acts}</div>` : ''}${todo('Smallest orders are proposed. Please confirm them before launch.')}</div></section>`;
  const ask5 = (list) => `<div class="faqs">${list.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
  const head = (h, lead, more = '') => `<section class="plain top"><div class="wrap two"><h1>${h}</h1><div><p class="lead">${lead}</p>${more}</div></div></section>`;
  const list = (rows) => `<dl class="facts">${rows.map(([a, t]) => `<div><dt>${a}</dt><dd>${t}</dd></div>`).join('')}</dl>`;
  const warn = (p) => `<section class="warn"><div class="wrap"><p><strong>Please read.</strong> ${p.warn}</p></div></section>`;
  const areca = products.find((p) => p.warn);
  const pdf = `${b.dir}-product-list.pdf`, hasPdf = existsSync(join(root, 'media', pdf));
  // the same list in every other language; the link follows the language the visitor reads in
  const pdfs = Object.keys(langs).map((c) => [c, `${b.dir}-product-list-${c}.pdf`]).filter(([, f]) => hasPdf && existsSync(join(root, 'media', f))).map(([c, f]) => `data-pdf-${c}="${media(f)}"`).join(' ');
  const pdfLink = hasPdf ? `<a class="btn line" href="${media(pdf)}" ${pdfs} target="_blank" rel="noopener" download>Product list (PDF)</a>` : '';

  // ---------- shop
  const order = (p) => `<form class="buy order" data-buy="${p.id}">
<fieldset><legend>Type</legend><div class="types">${p.buy.map(([v, , pack], i) => `<label><input type="radio" name="variant" value="${slug(v)}" data-pack="${media(retail(pack))}"${shade(pack, 'data-')}${reel(p, pack)}${i ? '' : ' checked'}><span>${v}</span></label>`).join('')}</div></fieldset>
<fieldset><legend>Packet</legend><div class="sizes">${sizesOf(p).map((s) => `<label${s in p.buy[0][1] ? '' : ' hidden'}><input type="radio" name="size" value="${slug(s)}"${s === usual(p) ? ' checked' : ''}><span>${s}<small data-for="${slug(s)}">${p.buy[0][1][s] ? rupees(p.buy[0][1][s]) : ''}</small></span></label>`).join('')}</div></fieldset>
<div class="pay"><strong data-price>${rupees(p.buy[0][1][usual(p)])}</strong><button class="btn main" type="submit" aria-label="Add ${esc(p.name.toLowerCase())} to basket">Add to basket</button><a class="btn main" data-ask href="@wholesale" hidden>Ask for a price</a></div></form>`;
  const cropPicks = (name, sub) => `<form class="crops"><fieldset><legend>Choose a crop</legend>${products.map((p, i) => `<label><input type="radio" name="${name}" value="${p.key}"${i ? '' : ' checked'}><span>${sub(p)}</span></label>`).join('')}</fieldset></form>`;
  const shopPic = (k, alt) => pic(retail(k), alt, ...PACK.packet);
  const counter = () => `<div class="counter">${cropPicks('crop', (p) => `${shopPic(p.key, '')}<b>${p.name}<small>From ${rupees(least(p))}</small></b>`)}
${products.map((p) => `<article class="${p.key}-card"><a class="shot"${shade(p.buy[0][2])} href="@${p.id}" aria-label="See ${esc(p.name.toLowerCase())} up close">${shopPic(p.key, `${b.name} ${p.name.toLowerCase()} packet`)}</a><div class="panel"><h3>${p.name}</h3><p>${p.origin ? `Grown in ${p.origin}` : 'Origin written on each lot'}</p>${order(p)}</div></article>`).join('')}</div>`;
  const cards = () => `<div class="cards">${products.map((p) => `<article class="${p.key}-card"><a class="shot"${shade(p.buy[0][2])} href="@${p.id}" aria-label="${p.name}">${shopPic(p.key, `${b.name} ${p.name.toLowerCase()} packet`)}</a><h3><a href="@${p.id}">${p.name}</a></h3>${buy(p)}</article>`).join('')}<article class="moreof"><a class="shot" href="@wholesale" aria-label="Wholesale">${packPic('sack', `${b.name} trade sacks`)}</a><h3><a href="@wholesale">Trade sacks</a></h3><p>50 to 65 kg. Bulk packs of 5, 10 and 25 kg too.</p>${go('wholesale', 'Get a wholesale price', 'line')}</article></div>`;
  const d = terms.delivery;
  const shopFacts = `<dl class="three shopfacts"><div><dt>Delivery</dt><dd>From ${rupees(d.small)}, by weight. About ${d.days} inside India.</dd></div><div><dt>Price</dt><dd>GST is included. Only delivery is added.</dd></div><div><dt>If something is wrong</dt><dd>Send a photo within ${terms.returns} days. We replace it or return your money. <a href="@delivery">See the rules</a></dd></div></dl>`;
  const shop = `<section class="shelf first"><div class="wrap"><div class="two head"><h1>${b.shop[0]}</h1><p class="lead">${b.shop[1]}</p></div>${b.counter ? counter() : cards()}${shopFacts}${asOf}</div></section>`;

  // ---------- home
  const view = (p) => `<article class="crop ${p.key}"><div class="split"><div class="words"><h3>${p.name}</h3><p class="lead">${p.line}</p><dl>${p.points.map(([a, t]) => `<div><dt>${a}</dt><dd>${t}</dd></div>`).join('')}</dl><div class="acts">${go(p.id, 'See ' + p.name.toLowerCase())}</div></div><div class="stage">${film(p.key, `${p.name} cracking open, closeup film`)}${packPic(p.key, `${b.name} ${p.name.toLowerCase()} packet`, ' class="pack"')}</div></div></article>`;
  const inside = `<section class="inside"><div class="wrap"><div class="two head"><h2>${b.inside[0]}</h2><p class="lead">${b.inside[1]}</p></div>${cropPicks('look', (p) => `<b>${p.name}</b>`)}<div class="views">${products.map(view).join('')}</div></div></section>`;
  // from one packet to a full load, standing next to the headline
  const shelfLine = `<ul class="fromto">${[['shop', packPic('cardamom', ''), 'Packets', '50 g to 1 kg'], ['wholesale', packPic('bulk', ''), 'Bulk packs', '5 to 25 kg'], ['wholesale', packPic('sack', ''), 'Sacks', '50 to 65 kg'], ['wholesale', pile(''), 'Full loads', 'By the tonne']].map(([id, img, n, s]) => `<li><a href="@${id}"><span>${img.replace('loading="lazy" ', '')}</span><strong>${n}</strong><small>${s}</small></a></li>`).join('')}</ul>`;
  const doors = `<section class="paths"><div class="wrap two"><h2>${b.paths}</h2><ul>${paths.map(([a, t, id]) => `<li><a href="@${id}"><strong>${a}</strong><span>${t}</span><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.200" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></a></li>`).join('')}</ul></div></section>`;
  const checks = `<section class="proof"><div class="wrap"><div class="two head"><h2>${b.proof[0]}</h2><p class="lead">${b.proof[1]}</p></div><dl class="four">${proof.map(([a, t]) => `<div><dt>${a}</dt><dd>${t}</dd></div>`).join('')}</dl><div class="acts">${go('about', 'Who we are', 'line')}</div></div></section>`;
  const questions = `<section class="asked"><div class="wrap two"><div><h2>Quick answers</h2><div class="acts">${go('help', 'All questions', 'line')}</div></div>${ask5(faq.slice(0, 5))}</div></section>`;
  const home = `<section class="hero"><div class="wrap"><div class="words"><h1>${b.hero[0]}</h1><p class="lead">${b.hero[1]}</p><div class="acts">${go('wholesale', 'Get a wholesale price')}${go('shop', 'Buy a packet', 'line')}</div>${b.under ? '' : shelfLine}</div>${b.crops({ products, pic, media, heap: (k, a) => heap(k, a).replace('loading="lazy"', 'fetchpriority="high"') })}${b.under ? shelfLine : ''}</div></section>
<section class="supply"><div class="wrap"><div class="two head"><h2>${b.supply[0]}</h2><p class="lead">${b.supply[1]}</p></div>${stock}${asOf}</div></section>
${band(go('wholesale', 'Ask for a wholesale price') + go('shop', 'Buy a packet', 'line'))}
${doors}${inside}${checks}${b.place({ places, pic })}${questions}${quoteBand()}`;

  // ---------- product pages
  const limits = (rows) => table('spec', ['What we check', 'Limit', 'Set by'], rows);
  const product = (p, i) => {
    if (fresh && goods[p.id]) return goodsPage({ p, G: goods[p.id], products, media, film, slug, rupees, sizesOf, usual, esc, reel, limits, table, asOf });
    const next = products[(i + 1) % products.length], low = p.name.toLowerCase();
    const say = { whole: 'whole, close up', crack: 'at the moment it splits', inside: 'cut open', macro1: 'surface, very close up', macro2: 'cut face, very close up' };
    return `<section class="hero item crop ${p.key}"><div class="wrap split"><div class="words"><h1>${p.name}</h1><p class="from">${p.also}. ${from(p)}</p><p class="lead">${p.line}</p>${buy(p)}<div class="acts">${go('wholesale', 'Need more? Get a wholesale price', 'line')}</div>${asOf}</div><div class="stage">${p.films ? film('film-' + p.buy[0][2], p.films[p.buy[0][2]], true) : film(p.key, `${p.name} cracking open, closeup film`)}${packPic(p.key, `${b.name} ${low} packet`, ' class="pack"')}</div></div></section>
${p.warn ? warn(p) : ''}
<section class="forms kinds"><div class="wrap"><div class="two head"><h2>What you can order</h2><p class="lead">Packets of ${packets(p)}, bulk packs of 5, 10 and 25 kg, and a ${p.sack} for trade. Tonnes by quote.</p></div><ul class="${p.types.length > 3 ? 'four' : 'three'}">${p.types.map(([n, t, k, h]) => `<li>${heap(h, `A heap of ${low}: ${soft(n)}`)}<h3>${n}</h3><p>${t}</p><p class="how-packed">${k}</p></li>`).join('')}</ul></div></section>
<section class="forms specs"><div class="wrap two"><div><h2>${p.id === 'cashew' ? p.gradeTitle : 'Grades'}</h2>${p.id === 'cashew' || p.gradeTitle === 'Grades' ? '' : `<h3>${p.gradeTitle}</h3>`}${table('spec', p.gradeHead, p.grades)}<p class="fine">${p.gradeNote}</p></div><div><h2>Specification</h2><h3>${p.specTitle || (p.id === 'black-pepper' ? 'Black pepper' : p.name)}</h3>${limits(p.spec)}${p.spec2 ? `<h3>${p.spec2[0]}</h3>${limits(p.spec2[1])}` : ''}<p class="fine">These are the limits we pack to. FSSAI is the food safety authority of India${p.id === 'black-pepper' ? ', and IS 1798 is the Indian Standard for black pepper' : ''}.</p></div></div></section>
<section class="look"><div class="wrap"><h2>Look closer</h2><div class="three">${p.points.map(([a, t, s]) => `<figure>${pic(`${p.key}-${s}.jpg`, `${p.name}, ${(p.alt?.[s] || say[s])}`, 1200, 1200)}<figcaption><h3>${a}</h3><p>${t}</p></figcaption></figure>`).join('')}</div></div></section>
<section class="open"><div class="wrap split" data-scrub><div class="words"><h2>Crack it open yourself</h2><p class="lead">Drag the slider, slowly or fast. Stop anywhere and take a good look.</p><label class="slide"><span>Whole</span><input type="range" min="0" max="1000" value="0" aria-label="Crack the ${low} open"><span>Open</span></label></div><div class="stage"><div class="film"><video data-src="${media(p.key + '-scrub.mp4')}" poster="${media(p.key + '-whole.jpg')}" muted playsinline preload="none" width="960" height="960" aria-label="${p.name}, controlled by the slider"></video></div></div></div></section>
<section class="forms about-crop"><div class="wrap two"><div><h2>All the details</h2>${list(p.facts)}</div><div class="care"><div class="photo">${pic('ph-' + p.photo[0] + '.webp', p.photo[1], 1400, 933)}</div><h3>How it grows</h3><p>${p.grown}</p><h3>Check it yourself</h3><p>${p.check}</p><h3>Store it well</h3><p>${p.keep}</p></div></div></section>
${quoteBand(p.name, '', `Ask for ${/^[aeiou]/.test(low) ? 'an' : 'a'} ${low} price`)}<a class="next" href="@${next.id}"><span class="wrap"><span>Next</span><strong>${next.name}</strong></span></a>`;
  };

  // ---------- packaging
  const kinds = products.flatMap((p) => p.buy.map(([v, , pack]) => [p, v, pack]));
  const packing = `${head(b.packing[0], b.packing[1])}${range}
<section class="family"><div class="wrap"><div class="two head"><h2>${b.colours[0]}</h2><p class="lead">${b.colours[1]}</p></div><ul>${kinds.map(([p, v, k]) => `<li class="${p.key}-card"><a class="shot"${shade(k)} href="@${p.id}">${packPic(k, `${b.name} ${p.name.toLowerCase()} pouch, ${soft(v)}`)}</a><strong>${k === 'wpepper' ? 'White pepper' : p.name}</strong><span>${{ pepper: 'Whole peppercorns', wpepper: 'Whole peppercorns', pepperbold: 'Bold', pepperxb: 'Extra bold' }[k] || v}</span></li>`).join('')}<li class="more">${go('shop', 'Buy a packet')}</li></ul></div></section>
<section class="turn"><div class="wrap"><h2>Turn it over</h2><p class="lead">The front helps you choose. The back helps you check.</p></div>${wide('fb', `Front and back of a ${b.name} pouch`, 1800, 1200)}<div class="wrap"><dl class="three">${onPack.map(([a, t]) => `<div><dt>${a}</dt><dd>${t}</dd></div>`).join('')}</dl><p class="fine">The packs are shown as designs, before printing. <a href="@terms">Photo credits</a></p></div></section>
${band()}
<section class="own"><div class="wrap two"><h2>${ownLabel[0]}</h2><div><p class="lead">${ownLabel[1]}</p><div class="acts">${go('own-label', 'Pack under your own label')}</div></div></div></section>`;

  // ---------- trade pages
  const confirm = todo('These terms are proposed. Please confirm each one before launch.');
  const packTable = table('stack', ['Crop', 'Types and grades', 'Bulk packs', 'Sack or carton'], products.map((p) => [`<a href="@${p.id}">${p.name}</a>`, `${p.summary}. ${p.sizing}`, '5, 10 and 25 kg', p.sack]));
  const wholesale = `${head('Wholesale', 'Bulk packs for shops, cafes and kitchens. Sacks and tonnes for traders and factories. Every order starts with a quote.', `<div class="acts">${pdfLink}${go('own-label', 'Your own label', 'line')}</div>`)}${band()}
<section class="forms"><div class="wrap"><h2>Every crop, grade and pack</h2>${packTable}<p class="fine">The limits for moisture, defects and more are on each product page.</p></div></section>
<section class="forms rules"><div class="wrap two"><h2>How we work with trade buyers</h2><div>${list([['Smallest order', 'One bag or one sack. The price per kilo falls as the order grows.'], ['How much we can supply', 'We confirm the quantity and the loading date in your quote.'], ['Reply time', `We answer ${terms.reply}.`], ['Samples', terms.sample], ['Payment', terms.payIndia], ['GST', 'Shown on its own line in every quote and invoice.'], ['Transport', 'By road, to your door or to your transporter. Freight is quoted for each order.']])}${confirm}</div></div></section>${quoteBand()}`;
  const exporting = `${head('Export', 'Cashew, arecanut, pepper, cardamom and coffee for buyers outside India, in sacks, cartons and full loads.', `<div class="acts">${pdfLink}</div>`)}
<section class="forms"><div class="wrap"><h2>HS codes and export packs</h2>${table('stack', ['Crop', 'HS code', 'Export pack', 'Grown in'], products.map((p) => [`<a href="@${p.id}">${p.name}</a>`, p.facts.find((f) => f[0] === 'HS code')[1], p.sack, p.origin || 'Written on each lot']))}<p class="fine">The first six digits are used worldwide. Your customs office may add more.</p></div></section>
${warn(areca)}
<section class="forms rules"><div class="wrap two"><h2>Papers that come with the goods</h2><div>${list(papers)}</div></div></section>
<section class="forms rules"><div class="wrap two"><h2>How we work with importers</h2><div>${list([['Price', 'In US dollars or Indian rupees, for the port and terms you ask for (FOB, CFR or CIF).'], ['Port', terms.ports], ['Payment', terms.payExport], ['Samples', terms.sample], ['Before loading', 'You get a video of the lot and photos of the packed goods.'], ['Quantity', 'We confirm how much we can load, and when, in your quote.']])}${confirm}${todo('An Import Export Code is needed before the first shipment. Pepper and cardamom also need Spices Board registration, and coffee needs Coffee Board registration.')}</div></div></section>${quoteBand('', 'Export')}`;
  const own = `${head(ownLabel[0], 'You bring the brand. We fill, seal and pack the crop.')}${range}
<section class="forms rules"><div class="wrap two"><h2>How it works</h2><div>${list([['Pick the crop and grade', 'Any type on this site, from whole cashews to filter coffee.'], ['Pick the pack', 'Pouches of 50 g to 1 kg, bulk packs of 5, 10 and 25 kg, or sacks.'], ['Send your design', 'Send your artwork, or tell us your idea and we will quote for the design too.'], ['Approve a sample', 'You see a packed sample before we fill the rest.'], ['Smallest order', 'It depends on the pack and the printing. We tell you in the quote.'], ['What the label must show', 'Your company name and address, FSSAI licence number, batch, dates, net weight and MRP.']])}${confirm}</div></div></section>${quoteBand('', 'Own label')}`;

  // ---------- farmers, about, help, policies
  const farmers = `${head('Sell your crop to us', 'We buy cashew, arecanut, pepper, cardamom and coffee from growers in Karnataka and Kerala. One bag or a full load, tell us what you have.')}
<section class="forms kinds"><div class="wrap"><h2>What we are looking for</h2><ul class="five">${products.map((p) => `<li>${heap(p.heap || p.key)}<h3>${p.name}</h3><p>${p.farm}</p></li>`).join('')}</ul></div></section>
<section class="forms rules"><div class="wrap two"><h2>How we buy</h2><div><ol class="count">${farmSteps.map(([a, t]) => `<li><strong>${a}</strong><span>${t}</span></li>`).join('')}</ol>${confirm}</div></div></section>
<section class="ask"><div class="wrap two"><div><h2>Tell us what you have</h2><p class="lead">Fill this in, then add two or three photos in WhatsApp. Take one with the crop in your hand and one of a nut, pod or bean cut open.</p><h3 class="how">A better price starts here</h3><ol><li><strong>Dry it well</strong><span>Damp crop loses weight and value on the way.</span></li><li><strong>Sort before you sell</strong><span>Good and damaged pieces fetch different prices. Keep them apart.</span></li><li><strong>Keep it off the floor</strong><span>Clean sacks, on a pallet or a plank, away from the wall.</span></li></ol></div>${farm}</div></section>`;
  const number = contact.whatsapp.replace(/^91(\d{5})(\d{5})$/, '+91 $1 $2');
  const contactRows = [['WhatsApp', number], ['Phone', contact.phone], ['Email', contact.email], ['Address', contact.address], ['Opening hours', contact.hours], ['Complaints', contact.grievance]].map(([a, v]) => [a, a === 'WhatsApp' && v ? `<a target="_blank" rel="noopener" translate="no" href="https://wa.me/${contact.whatsapp}">${v}</a>` : esc(v || tba)]).filter((r) => r[1]);
  const regRows = registrations.filter((r) => r[1] || draft);
  const about = `${head('Who we are', `${b.name} is a new company, started in ${company.started}. We sell five crops from Karnataka and Kerala, from a single packet to a full load.`)}
<section class="forms rules"><div class="wrap two"><h2>What we promise</h2><div>${list(proof)}</div></div></section>
${b.place({ places, pic })}
${regRows.length ? `<section class="forms rules"><div class="wrap two"><div><h2>Our registrations</h2><p class="lead">Every number can be checked on the government website that issued it.</p></div><div>${list(regRows.map(([a, v, why]) => [a, esc(v) || `${tba} <small>${why}</small>`]))}</div></div></section>` : ''}
${contactRows.length ? `<section class="forms rules"><div class="wrap two"><div><h2>Talk to us</h2><p class="lead">We answer ${terms.reply}.</p></div><div>${list(contactRows)}${todo('Your own story, your photo, and real photos of the godown, the drying yard and the packing table go on this page. They do more for trust than anything else on the site.')}</div></div></section>` : ''}${doors}`;
  const groups = [...new Set(faq.map((f) => f[2]))];
  const help = `${head('Questions and answers', 'Short answers about ordering, quality, payment and delivery.')}<section class="forms helps"><div class="wrap">${groups.map((g) => `<div class="two"><h2>${g}</h2>${ask5(faq.filter((f) => f[2] === g))}</div>`).join('')}${confirm}</div></section>${quoteBand()}`;
  const policy = ([t, lead, rows]) => `${head(t, lead)}<section class="forms rules"><div class="wrap">${list(rows)}${todo('This is a simple first draft. Ask a lawyer or your accountant to read it before launch.')}</div></section>`;

  // ---------- basket
  const field = (n, label, x = '') => text(n, label, x, false);
  const basket = `<section class="plain basket"><div class="wrap"><h1>Your basket</h1>
<div data-done hidden class="done"><h2 tabindex="-1">Your order is written. Now send it.</h2><p>Press the button and WhatsApp opens with the order inside. Your basket stays here until you tell us it is sent. Nothing has been charged.</p><pre></pre><div class="acts"><a class="btn main" target="_blank" rel="noopener" href="https://wa.me/">Send order on WhatsApp</a><button class="btn line" type="button" data-sent>I have sent it, empty my basket</button></div></div>
<div data-empty><p class="lead">There is nothing in it yet.</p>${go('shop', 'Go to the shop')}</div>
<div class="two" data-full hidden><div><ul class="lines" data-lines></ul><p class="tot"><span>Packets</span><span data-total></span></p><p class="tot"><span>Delivery</span><span data-delivery></span></p><p class="tot big"><span>To pay, GST included</span><strong data-pay></strong></p><p class="fine">Delivery goes by the weight of your order.</p>${asOf}</div>
<form class="quote" data-checkout><h2>Where should it go?</h2>${field('name', 'Full name', 'autocomplete="name"')}${field('phone', 'Mobile number', 'type="tel" autocomplete="tel" pattern="[0-9+ ]{10,16}" title="A mobile number with at least 10 digits"')}${field('address', 'Address', 'autocomplete="street-address"')}<div class="fields">${field('city', 'City', 'autocomplete="address-level2"')}${field('pin', 'PIN code', 'inputmode="numeric" autocomplete="postal-code" pattern="[0-9]{6}" title="A 6 digit PIN code"')}</div><button class="btn main" type="submit">Write my order</button><p class="fine">You pay after we confirm the order. Packets go to addresses inside India.</p>${todo('Online payment (UPI and cards) is not connected yet.')}</form></div></div></section>`;

  const crops5 = 'cashew, arecanut, black pepper, cardamom and coffee';
  const pages = [
    ['home', `${b.name} | Cashew, arecanut, pepper, cardamom and coffee, wholesale and export`, `${b.name} sells ${crops5} from Karnataka and Kerala. Packets from 50 g, bulk packs, trade sacks and tonnes.`, home],
    ...products.map((p, i) => [p.id, `${p.name}: ${p.id === 'cashew' ? 'types' : 'grades'}, specification and price | ${b.name}`, `${p.summary}${p.origin ? ` from ${p.origin}` : ''}. ${p.id === 'cashew' ? 'Types' : 'Grades'}, moisture and defect limits, HS code, pack sizes and prices.`, product(p, i)]),
    ['packs', `Packaging | ${b.name}`, b.packing[1], packing],
    ['shop', `Buy packets online | ${b.name}`, `Buy ${crops5} in packets of 50 g to 1 kg.`, shop],
    ['wholesale', `Wholesale ${crops5} | ${b.name}`, `Bulk packs, sacks and tonnes of ${crops5}. Grades, smallest order, samples and payment.`, wholesale],
    ['export', `Export from India | ${b.name}`, `HS codes, export packs, papers and ports for ${crops5} from India.`, exporting],
    ['own-label', `Your own label | ${b.name}`, ownLabel[1], own],
    ['farmers', `Sell your crop to us | ${b.name}`, 'We buy cashew, arecanut, pepper, cardamom and coffee from growers in Karnataka and Kerala.', farmers],
    ['about', `Who we are | ${b.name}`, `${b.name} is a new company selling five crops from Karnataka and Kerala.`, about],
    ['help', `Questions and answers | ${b.name}`, 'Ordering, quality, payment, delivery and export.', help],
    ...Object.entries(policies).map(([id, p]) => [id, `${p[0]} | ${b.name}`, p[1], policy(p)]),
    ['basket', `Basket | ${b.name}`, 'Your basket.', basket],
  ];

  const nav = [['wholesale', 'Wholesale'], ['export', 'Export'], ['shop', 'Shop'], ['farmers', 'Farmers'], ['about', 'About']];
  const drop = [...products.map((p) => [p.id, p.name]), ['packs', 'Packaging']];
  const link = (here) => ([id, t]) => `<a href="@${id}"${here === id ? ' aria-current="page"' : ''}>${t}</a>`;
  const hello = 'Hello ' + b.name + ', ';
  const chatIcon = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 20.500 5.400 16A8.500 8.500 0 1 1 8.600 19.200L4 20.500Z"/><path d="M9.200 7.900c-.9.6-1 2 .3 3.900 1.300 1.900 3 3.100 4.500 3.200 1 0 1.700-.8 1.500-1.500l-1.900-1-1 .9c-.9-.4-1.700-1.300-2-2.100l.8-1-.8-2.200c-.4-.4-1-.5-1.400-.2Z" fill="currentColor" stroke="none"/></svg>';
  // the language button, in the header on every page and every screen size. The names stay in their own script.
  const names = (cls) => Object.entries(langs).map(([c, [own, en]]) => `<button type="button" data-lang="${c}" lang="${c}"${c === 'en' ? ' aria-current="true"' : ''}>${own}${cls && c !== 'en' ? `<small lang="en">${en}</small>` : ''}</button>`).join('');
  const globe = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5.500h10M8 3v2.500M5 5.500c.6 3.500 3 6.200 6.500 7.500M11.200 5.500C10.500 9.300 8 12.200 4 13.500M12.500 21l4.250-11L21 21M14 17.500h5.500"/></svg>';
  const tongues = `<div class="lang"><button type="button" aria-expanded="false" aria-controls="langs" aria-label="Change language">${globe}<span translate="no"><b class="tongue">English</b><b class="short" aria-hidden="true">EN</b></span></button><div class="langs" id="langs" translate="no" hidden>${names(true)}</div></div>`;
  const top = (here) => `<a class="skip" href="#main">Skip to content</a>${b.top}<header class="bar"><div class="wrap"><a class="brand" href="@home" aria-label="${esc(b.name)}, home">${b.logo}</a><nav id="nav" aria-label="Main"><div class="sub"><button type="button">Products<svg viewBox="0 0 12 8" width="12" height="8" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m1 1.500 5 5 5-5"/></svg></button><div class="drop">${drop.map(link(here)).join('')}</div></div>${nav.map(link(here)).join('')}</nav>${tongues}<a class="bag" href="@basket"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16l-1.500 11h-13L4 9Z"/><path d="M8 9a4 4 0 0 1 8 0"/></svg><b>Basket</b> <span data-count>0</span></a><button class="menu" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.400" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg><b>Menu</b></button></div></header>`;
  const foot = `<footer>${b.beforeFoot}<div class="wrap"><p class="brandbig" translate="no">${esc(b.name)}</p><div class="langrow"><h2>Language</h2><div translate="no">${names()}</div></div><div class="four"><div><h2>Products</h2>${drop.map(link()).join('')}</div><div><h2>Buy and sell</h2>${[['shop', 'Shop'], ['wholesale', 'Wholesale'], ['export', 'Export'], ['own-label', 'Your own label'], ['farmers', 'Sell us your crop']].map(link()).join('')}</div><div><h2>Help</h2>${[['help', 'Questions'], ...Object.entries(policies).map(([id, p]) => [id, p[0]]), ['about', 'About us']].map(link()).join('')}</div><div><h2>Contact</h2>${contactRows.length ? `<dl>${contactRows.slice(0, 4).map(([a, v]) => `<div><dt>${a}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}${regRows.some((r) => r[1]) ? `<dl>${regRows.filter((r) => r[1]).map(([a, v]) => `<div><dt>${a}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : todo('FSSAI, GSTIN and export numbers will show here.')}</div></div><p class="legal">${esc(company.legalName || b.name)}, ${company.started}. Prices are in Indian rupees. Arecanut is sold to adults only, and chewing it is harmful to health.</p></div></footer>
<a class="fab" target="_blank" rel="noopener" data-chat href="https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(hello)}">${chatIcon}<span>Chat on WhatsApp</span></a>
<div class="toast" role="status" hidden><p></p><a href="@basket">See basket</a></div>`;
  const grades = Object.fromEntries(products.map((p) => [p.name, [...new Set([...p.buy, ...p.types, ...p.grades].map((t) => t[0]))]]));
  const data = `<script type="application/json" id="shop-data">${JSON.stringify({ brand: b.dir, name: b.name, whatsapp: contact.whatsapp, email: contact.email, delivery: { small: d.small, kg: d.kg }, grades, items }).replace(/</g, '\\u003c')}</script>`;
  const scripts = fresh ? Object.fromEntries(Object.keys(langs).filter((c) => b.scripts[c] || goodsFonts[c]).map((c) => [c, [b.scripts[c], goodsFonts[c]].filter(Boolean).join('&')])) : b.scripts;
  const at = (f) => (siteUrl ? siteUrl.replace(/\/$/, '') + '/' + f : f);
  const share = existsSync(join(root, 'media', b.pack + '-share.jpg'));
  const doc = (title, desc, body, file = 'index.html') => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="${preview ? 'claude:search' : 'description'}" content="${esc(desc)}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="${b.bar}">
<link rel="icon" href="icon.svg" type="image/svg+xml">${preview ? '' : `
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(b.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">${share ? `
<meta property="og:image" content="${at(media(b.pack + '-share.jpg'))}">
<meta name="twitter:card" content="summary_large_image">` : ''}${siteUrl ? `
<link rel="canonical" href="${at(file === 'index.html' ? '' : file)}">` : ''}`}
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${b.fonts}&display=swap">${fresh ? `
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${goodsFonts.base}&display=swap">` : ''}
<link rel="stylesheet" href="base.css">
<link rel="stylesheet" href="${b.pack}.css">${fresh ? `
<link rel="stylesheet" href="goods.css">` : ''}
<script src="lang.js" data-brand="${b.dir}" data-name="${esc(b.name)}" data-fonts="${esc(JSON.stringify(scripts))}"></script>${analytics && !preview ? `
<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(analytics)}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${esc(analytics)}')</script>` : ''}
</head>
<body>
<div class="site ${b.pack}">
${body}
</div>
${data}
<script src="app.js"></script>${fresh ? `
<script src="goods.js"></script>` : ''}
</body>
</html>
`;
  const url = (id) => (preview ? '#' + id : id === 'home' ? 'index.html' : id + '.html');
  const links = (h) => h.replace(/href="@([a-z-]+)"/g, (_, id) => { if (!pages.some((p) => p[0] === id)) throw Error('Broken link: ' + id); return `href="${url(id)}"`; });

  const out = join(root, 'dist', b.dir + (fresh ? '' : '-old') + (preview ? '-preview' : ''));
  // --keep writes over the last build instead of clearing it first
  if (!process.argv.includes('--keep')) rmSync(out, { recursive: true, force: true });
  mkdirSync(join(out, 'media'), { recursive: true });
  if (preview) {
    const all = pages.map(([id, t, , h], i) => `<main data-page="${id}" data-title="${esc(t)}"${i ? ' hidden' : ' id="main"'}>${h}</main>`).join('\n');
    writeFileSync(join(out, 'index.html'), links(doc(b.name, `A complete website for ${b.name}, a new seller of ${crops5}. It has a home page that shows all five crops, grades and pack sizes, a page for each product with ${fresh ? 'pictures, films, prices and the order' : 'a full specification, films and a slider that cracks the product open'}, a packet shop with a basket, and pages for wholesale, export, own label, farmers and questions.`, top('home').replace(/<a class="skip".*?<\/a>/, '') + all + foot)));
  } else {
    for (const [id, t, ds, h] of pages) writeFileSync(join(out, url(id)), links(doc(t, ds, top(id) + `<main id="main">${h}</main>` + foot, url(id))));
    writeFileSync(join(out, '404.html'), links(doc(`Page not found | ${b.name}`, 'This page does not exist.', top('') + `<main id="main">${head('This page is not here', 'The link may be old. These will get you back on track.', `<div class="acts">${go('home', 'Go to the home page')}${go('help', 'Questions', 'line')}</div>`)}${doors}</main>` + foot)));
    writeFileSync(join(out, 'robots.txt'), draft ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n${siteUrl ? `Sitemap: ${at('sitemap.xml')}\n` : ''}`);
    if (siteUrl) writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => p[0] !== 'basket').map((p) => `<url><loc>${at(p[0] === 'home' ? '' : url(p[0]))}</loc></url>`).join('\n')}\n</urlset>\n`);
  }
  // the single file version carries one size of each product picture; the site itself has a smaller one for small screens too
  if (preview) {
    const file = join(out, 'index.html'), h = readFileSync(file, 'utf8').replace(/ srcset="media\/(?:sun|goods)-[^"]*"(?: sizes="[^"]*")?/g, '');
    writeFileSync(file, h);
    for (const f of [...used]) if (/^(sun|goods)-.*-s\.webp$/.test(f) && !h.includes('media/' + f)) used.delete(f);
  }
  for (const f of ['base.css', b.pack + '.css', 'lang.js', 'app.js', ...(fresh ? ['goods.css', 'goods.js'] : [])]) cpSync(join(root, 'src', f), join(out, f));
  mkdirSync(join(out, 'lang'), { recursive: true });
  for (const c of Object.keys(langs)) if (c !== 'en') writeFileSync(join(out, 'lang', c + '.js'), `Lang.load('${c}', ${JSON.stringify(words(c))});\n`);
  cpSync(join(root, 'brand', b.pack + '-icon.svg'), join(out, 'icon.svg'));
  const missing = [...used].filter((f) => !existsSync(join(root, 'media', f)));
  if (missing.length) { console.error('Missing media:', missing.join(', ')); if (!process.argv.includes('--draft')) process.exit(1); }
  for (const f of used) if (!missing.includes(f)) cpSync(join(root, 'media', f), join(out, 'media', f));
  console.log(b.name, '->', out.replace(root + '/', ''), pages.length, 'pages,', used.size, 'media files');
}
for (const b of Object.values(brands)) site(b);
