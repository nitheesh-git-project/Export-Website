// node build.mjs            -> dist/<brand>/ with one HTML file per page
// node build.mjs --preview  -> dist/<brand>-preview/ with every page in a single index.html
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { products, packs, steps, sizes, contact, registrations, samplePrices, onPack, ownLabel } from './src/content.mjs';
import { brands } from './src/brands.mjs';

const root = import.meta.dirname, preview = process.argv.includes('--preview');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const rupees = (n) => '₹' + n.toLocaleString('en-IN');

function site(b) {
  const used = new Set();
  const media = (f) => { used.add(f); return 'media/' + f; };
  const pic = (f, alt, w, h, x = '') => `<img src="${media(f)}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"${x}>`;
  const packPic = (k, alt, x) => pic(`${b.pack}-${k}.webp`, alt, 748, 1003, x);
  const film = (k, label, first) => {
    media(k + '.mp4'); media(k + '-s.mp4');
    return `<div class="film"><video data-film="media/${k}" poster="${media(k + '-inside.jpg')}" muted loop playsinline preload="none" width="1440" height="1440" aria-label="${esc(label)}"></video><button type="button" class="playpause" aria-label="Play film"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path class="i-play" d="M7 4v16l13-8Z"/><path class="i-pause" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg></button></div>`;
  };
  const go = (href, text, kind = 'main') => `<a class="btn ${kind}" href="@${href}">${text}</a>`;

  // every variant and size as one priced item
  const items = {};
  for (const p of products) for (const [v, prices, pack] of p.buy) sizes.forEach((s, i) => { items[[p.id, slug(v), slug(s)].join('-')] = { product: p.name, variant: v, name: v.toLowerCase().includes(p.name.toLowerCase()) || p.id === 'black-pepper' ? v : `${p.name}, ${v.toLowerCase().replace(/w(\d)/, 'W$1')}`, size: s, price: prices[i], img: media(`${b.pack}-${pack}.webp`) }; });

  const buy = (p, where) => `<form class="buy" data-buy="${p.id}">
<fieldset><legend>Type</legend><div class="chips">${p.buy.map(([v, , pack], i) => `<label><input type="radio" name="variant" value="${slug(v)}" data-pack="${media(`${b.pack}-${pack}.webp`)}"${i ? '' : ' checked'}><span>${v}</span></label>`).join('')}</div></fieldset>
<fieldset><legend>Packet</legend><div class="chips">${sizes.map((s, i) => `<label><input type="radio" name="size" value="${slug(s)}"${i === 1 ? ' checked' : ''}><span>${s}</span></label>`).join('')}</div></fieldset>
<div class="pay"><strong data-price>${rupees(p.buy[0][1][1])}</strong><button class="btn main" type="submit" aria-label="Add ${esc(p.name.toLowerCase())} to basket">Add to basket</button></div></form>`;

  const chips = (name, list, on) => `<div class="chips">${list.map((v) => `<label><input type="radio" name="${name}" value="${v}"${v === on ? ' checked' : ''}><span>${v}</span></label>`).join('')}</div>`;
  const quote = (product = 'Black pepper') => `<form class="quote" data-quote>
<fieldset><legend>Product</legend>${chips('product', products.map((p) => p.name), product)}</fieldset>
<fieldset><legend>Pack size</legend>${chips('pack', packs.map((p) => p[0]), 'Trade sack')}</fieldset>
<div class="fields"><label>Quantity<input name="qty" placeholder="e.g. 2 tonnes" autocomplete="off"></label><label>Deliver to<input name="dest" placeholder="City or port" autocomplete="off"></label></div>
<p class="message" data-message></p>
<div class="acts"><a class="btn main" data-wa target="_blank" rel="noopener" href="https://wa.me/">Send on WhatsApp</a><a class="btn line" data-mail href="mailto:">Send by email</a><button class="btn text" type="button" data-copy>Copy message</button></div>
<p class="note" data-note role="status"></p></form>`;
  const quoteBand = (product) => `<section class="ask"><div class="wrap two"><div><h2>${b.quote[0]}</h2><p class="lead">${b.quote[1]}</p><h3 class="how">${b.steps}</h3><ol>${steps.map(([a, t]) => `<li><strong>${a}</strong><span>${t}</span></li>`).join('')}</ol></div>${quote(product)}</div></section>`;

  const packRow = `<div class="packrow">${packs.map(([n, s, t], i) => `<figure>${packPic(['cashew', 'bulk', 'sack'][i], `${b.name} ${n.toLowerCase()}`, ` class="p${i + 1}"`)}<figcaption><h3>${n}</h3><p class="big">${s}</p><p>${t}</p></figcaption></figure>`).join('')}</div>`;
  const wide = (k, alt, w, h) => `<div class="wide">${pic(`${b.pack}-${k}.webp`, alt, w, h)}</div>`;
  const range = wide('range', `The ${b.name} range: four retail pouches, a 10 kg bulk bag and a jute trade sack`, 2200, 1100);
  const band = (more) => `<section class="packs">${b.beforePacks}<div class="wrap"><div class="two head"><h2>${b.packs[0]}</h2><p class="lead">${b.packs[1]}</p></div>${packRow}${more ? `<div class="acts">${go('packs', 'See the packs up close')}</div>` : ''}</div></section>`;
  const packBand = band(true);
  const sample = samplePrices ? '<p class="fine">Sample prices for now. We will put your real ones in before launch.</p>' : '';
  // one crop at a time: pick it along the top, then see its pack and one order panel
  const order = (p) => `<form class="buy order" data-buy="${p.id}">
<fieldset><legend>Type</legend><div class="types">${p.buy.map(([v, , pack], i) => `<label><input type="radio" name="variant" value="${slug(v)}" data-pack="${media(`${b.pack}-${pack}.webp`)}"${/cut$|^w|ground/.test(pack) ? ' data-cut="1"' : ''}${i ? '' : ' checked'}><span>${v}</span></label>`).join('')}</div></fieldset>
<fieldset><legend>Packet</legend><div class="sizes">${sizes.map((s, i) => `<label><input type="radio" name="size" value="${slug(s)}"${i === 1 ? ' checked' : ''}><span>${s}<small data-for="${slug(s)}">${rupees(p.buy[0][1][i])}</small></span></label>`).join('')}</div></fieldset>
<div class="pay"><strong data-price>${rupees(p.buy[0][1][1])}</strong><button class="btn main" type="submit" aria-label="Add ${esc(p.name.toLowerCase())} to basket">Add to basket</button></div></form>`;
  const counter = () => `<div class="counter"><form class="crops"><fieldset><legend>Choose a crop</legend>${products.map((p, i) => `<label><input type="radio" name="crop" value="${p.key}"${i ? '' : ' checked'}><span>${packPic(p.key, '')}<b>${p.name}<small>From ${rupees(Math.min(...p.buy.map((v) => v[1][0])))}</small></b></span></label>`).join('')}</fieldset></form>
${products.map((p) => `<article class="${p.key}-card"><a class="shot" href="@${p.id}" aria-label="See ${esc(p.name.toLowerCase())} up close">${packPic(p.key, `${b.name} ${p.name.toLowerCase()} packet`)}</a><div class="panel"><h3>${p.name}</h3><p>Grown in ${p.origin}</p>${order(p)}</div></article>`).join('')}</div>`;
  const cards = () => `<div class="cards">${products.map((p) => `<article class="${p.key}-card"><a class="shot" href="@${p.id}" aria-label="${p.name}">${packPic(p.key, `${b.name} ${p.name.toLowerCase()} packet`)}</a><h3><a href="@${p.id}">${p.name}</a></h3>${buy(p)}</article>`).join('')}</div>`;
  const shelf = (h) => `<section class="shelf"><div class="wrap"><div class="two head"><${h}>${b.shop[0]}</${h}><p class="lead">${b.shop[1]}</p></div>${b.counter ? counter() : cards()}${sample}</div></section>`;

  const crop = (p, i) => `<section class="crop ${p.key}${i % 2 ? ' flip' : ''}"><div class="wrap split"><div class="words"><h2>${p.name}</h2><p class="lead">${p.line}</p><dl>${p.points.map(([a, t]) => `<div><dt>${a}</dt><dd>${t}</dd></div>`).join('')}</dl><div class="foot"><div class="acts">${go(p.id, 'See ' + p.name.toLowerCase())}<p>From ${rupees(p.buy[0][1][0])} a packet</p></div></div></div><div class="stage">${film(p.key, `${p.name} cracking open, closeup film`)}${packPic(p.key, `${b.name} ${p.name.toLowerCase()} packet`, ' class="pack"')}</div></div></section>`;

  const home = `<section class="hero"><div class="wrap split"><div class="words"><h1>${b.hero[0]}</h1><p class="lead">${b.hero[1]}</p><div class="acts">${go('wholesale', 'Get a bulk quote')}${go('shop', 'Buy a packet', 'line')}</div></div><div class="stage">${film('reel', 'Closeup film of all four products cracking open')}</div></div></section>
${b.afterHero}${products.map(crop).join('\n')}${range}${packBand}${shelf('h2')}${quoteBand()}`;

  const kernels = `<div class="kernels" role="img" aria-label="Three cashew kernels side by side: W180 is the largest, then W240, then W320">${[['W180', 100], ['W240', 91], ['W320', 82.5]].map(([n, w]) => `<div><span>${pic('cashew-cut.webp', '', 720, 500, ` style="width:${w}%"`)}</span><strong>${n}</strong></div>`).join('')}</div>`;
  const product = (p, i) => {
    const next = products[(i + 1) % products.length];
    const say = { whole: 'whole, close up', crack: 'at the moment it splits', inside: 'cut open', macro1: 'surface, very close up', macro2: 'cut face, very close up' };
    return `<section class="hero item crop ${p.key}"><div class="wrap split"><div class="words"><h1>${p.name}</h1><p class="lead">${p.line}</p><p class="from">From ${p.origin}</p>${buy(p)}${samplePrices ? '<p class="fine">Sample price for now.</p>' : ''}</div><div class="stage">${film(p.key, `${p.name} cracking open, closeup film`)}${packPic(p.key, `${b.name} ${p.name.toLowerCase()} packet`, ' class="pack"')}</div></div></section>
<section class="look"><div class="wrap"><h2>Look closer</h2><div class="three">${p.points.map(([a, t, s]) => `<figure>${pic(`${p.key}-${s}.jpg`, `${p.name}, ${(p.alt?.[s] || say[s])}`, 1200, 1200)}<figcaption><h3>${a}</h3><p>${t}</p></figcaption></figure>`).join('')}</div></div></section>
<section class="open"><div class="wrap split" data-scrub><div class="words"><h2>Crack it open yourself</h2><p class="lead">Drag the slider, slowly or fast. Stop anywhere and take a good look.</p><label class="slide"><span>Whole</span><input type="range" min="0" max="1000" value="0" aria-label="Crack the ${p.name.toLowerCase()} open"><span>Open</span></label></div><div class="stage"><div class="film"><video data-src="${media(p.key + '-scrub.mp4')}" poster="${media(p.key + '-whole.jpg')}" muted playsinline preload="none" width="960" height="960" aria-label="${p.name}, controlled by the slider"></video></div></div></div></section>
<section class="forms"><div class="wrap"><h2>What you can order</h2>${p.id === 'cashew' ? kernels : ''}<table><thead><tr><th scope="col">Type</th><th scope="col">What it is</th><th scope="col">How it is packed</th></tr></thead><tbody>${p.forms.map(([a, t, k]) => `<tr><th scope="row">${a}</th><td>${t}</td><td>${k}</td></tr>`).join('')}</tbody></table></div></section>
<section class="grown"><div class="wrap split"><div class="photo">${pic('ph-' + p.photo[0] + '.jpg', p.photo[1], 1500, 1000)}</div><div class="words"><h2>How it grows</h2><p>${p.grown}</p><h3>Check it yourself</h3><p>${p.check}</p><h3>Store it well</h3><p>${p.keep}</p></div></div></section>
${quoteBand(p.name)}<a class="next" href="@${next.id}"><span class="wrap"><span>Next</span><strong>${next.name}</strong></span></a>`;
  };

  const kinds = products.flatMap((p) => p.buy.map(([v, , pack]) => [p, v, pack]));
  const packing = `<section class="plain packhead"><div class="wrap two"><h1>${b.packing[0]}</h1><p class="lead">${b.packing[1]}</p></div></section>${range}
<section class="family"><div class="wrap"><div class="two head"><h2>${b.colours[0]}</h2><p class="lead">${b.colours[1]}</p></div><ul>${kinds.map(([p, v, k]) => `<li class="${p.key}-card${/cut$|^w|ground/.test(k) ? ' cut' : ''}"><a class="shot" href="@${p.id}">${packPic(k, `${b.name} ${p.name.toLowerCase()} pouch, ${v.toLowerCase().replace(/w(\d)/, 'W$1')}`)}</a><strong>${k === 'wpepper' ? 'White pepper' : p.name}</strong><span>${k === 'pepper' || k === 'wpepper' ? 'Whole peppercorns' : v}</span></li>`).join('')}<li class="more">${go('shop', 'Buy a packet')}</li></ul></div></section>
<section class="turn"><div class="wrap"><h2>Turn it over</h2><p class="lead">The front helps you choose. The back helps you check.</p></div>${wide('fb', `Front and back of a ${b.name} pouch`, 1800, 1200)}<div class="wrap"><dl class="three">${onPack.map(([a, t]) => `<div><dt>${a}</dt><dd>${t}</dd></div>`).join('')}</dl></div></section>
${band(false)}
<section class="own"><div class="wrap two"><h2>${ownLabel[0]}</h2><div><p class="lead">${ownLabel[1]}</p><div class="acts">${go('wholesale', 'Ask about your own label')}</div></div></div></section>`;

  const wholesale = `<section class="plain"><div class="wrap two"><h1>Wholesale and export</h1><p class="lead">Sacks for traders and importers, and bulk packs for kitchens, cafes and your own label. Every order starts with a quote.</p></div></section>${packBand}
<section class="forms"><div class="wrap"><h2>Pack sizes for each crop</h2><table><thead><tr><th scope="col">Crop</th><th scope="col">Bulk pack</th><th scope="col">Trade sack</th><th scope="col">Comes from</th></tr></thead><tbody>${products.map((p) => `<tr><th scope="row"><a href="@${p.id}">${p.name}</a></th><td>${p.bulk[0]}</td><td>${p.bulk[1]}</td><td>${p.origin}</td></tr>`).join('')}</tbody></table><p class="fine">Some countries restrict arecanut. Please check the rules where you are before you order.</p></div></section>${quoteBand()}`;

  const field = (n, label, x = '') => `<label>${label}<input name="${n}" required ${x}></label>`;
  const basket = `<section class="plain basket"><div class="wrap"><h1>Your basket</h1>
<div data-done hidden class="done"><h2 tabindex="-1">Your order is ready to send</h2><p>Online payment is not connected yet, so nothing has been charged. Send the order on WhatsApp and we will confirm it with you.</p><pre></pre><a class="btn main" target="_blank" rel="noopener" href="https://wa.me/">Send order on WhatsApp</a></div>
<div data-empty><p class="lead">There is nothing in it yet.</p>${go('shop', 'Go to the shop')}</div>
<div class="two" data-full hidden><div><ul class="lines" data-lines></ul><p class="tot"><span>Total before delivery</span><strong data-total></strong></p>${sample}</div>
<form class="quote" data-checkout><h2>Where should it go?</h2>${field('name', 'Full name', 'autocomplete="name"')}${field('phone', 'Mobile number', 'type="tel" autocomplete="tel" pattern="[0-9+ ]{10,16}" title="A mobile number with at least 10 digits"')}${field('address', 'Address', 'autocomplete="street-address"')}<div class="fields">${field('city', 'City', 'autocomplete="address-level2"')}${field('pin', 'PIN code', 'inputmode="numeric" autocomplete="postal-code" pattern="[0-9]{6}" title="A 6 digit PIN code"')}</div><button class="btn main" type="submit">Place order</button></form></div></div></section>`;

  const pages = [
    ['home', b.name, `${b.name}: arecanut, black pepper, coffee and cashew from Karnataka and Kerala, in small packets and trade sacks.`, home],
    ...products.map((p, i) => [p.id, `${p.name} | ${b.name}`, p.line, product(p, i)]),
    ['packs', `Packaging | ${b.name}`, b.packing[1], packing],
    ['shop', `Shop | ${b.name}`, b.shop[1], shelf('h1').replace('class="shelf"', 'class="shelf first"') + packBand],
    ['wholesale', `Wholesale and export | ${b.name}`, b.quote[1], wholesale],
    ['basket', `Basket | ${b.name}`, 'Your basket.', basket],
  ];

  const tba = 'To be added';
  const nav = [...products.map((p) => [p.id, p.name]), ['packs', 'Packaging'], ['shop', 'Shop'], ['wholesale', 'Wholesale']];
  const link = (here) => ([id, t]) => `<a href="@${id}"${here === id ? ' aria-current="page"' : ''}>${t}</a>`;
  const head = (here) => `<a class="skip" href="#main">Skip to content</a>${b.top}<header class="bar"><div class="wrap"><a class="brand" href="@home" aria-label="${esc(b.name)}, home">${b.logo}</a><nav id="nav" aria-label="Main">${nav.map(link(here)).join('')}</nav><a class="bag" href="@basket">Basket <span data-count>0</span></a><button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button></div></header>`;
  const foot = `<footer>${b.beforeFoot}<div class="wrap"><p class="brandbig">${esc(b.name)}</p><div class="three"><div><h2>Products</h2>${nav.slice(0, 4).map(link()).join('')}</div><div><h2>Contact</h2><p>${[['Phone', contact.phone], ['Email', contact.email], ['Address', contact.address]].map(([a, v]) => `${a}: ${esc(v || tba)}`).join('<br>')}</p><a href="@wholesale">Get a bulk quote</a></div><div><h2>Registrations</h2><dl>${registrations.map(([a, v]) => `<div><dt>${a}</dt><dd>${esc(v || tba)}</dd></div>`).join('')}</dl></div></div></div></footer>
<div class="toast" role="status" hidden><p></p><a href="@basket">See basket</a></div>`;
  const data = `<script type="application/json" id="shop-data">${JSON.stringify({ brand: b.dir, whatsapp: contact.whatsapp, email: contact.email, items }).replace(/</g, '\\u003c')}</script>`;
  const doc = (title, desc, body, extra = '') => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="${preview ? 'claude:search' : 'description'}" content="${esc(desc)}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="${b.bar}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${b.fonts}&display=swap">
<link rel="stylesheet" href="base.css">
<link rel="stylesheet" href="${b.pack}.css">${extra}
</head>
<body>
<div class="site ${b.pack}">
${body}
</div>
${data}
<script src="app.js"></script>
</body>
</html>
`;
  const url = (id) => (preview ? '#' + id : id === 'home' ? 'index.html' : id + '.html');
  const links = (h) => h.replace(/href="@([a-z-]+)"/g, (_, id) => { if (!pages.some((p) => p[0] === id)) throw Error('Broken link: ' + id); return `href="${url(id)}"`; });

  const out = join(root, 'dist', b.dir + (preview ? '-preview' : ''));
  // --keep writes over the last build instead of clearing it first
  if (!process.argv.includes('--keep')) rmSync(out, { recursive: true, force: true });
  mkdirSync(join(out, 'media'), { recursive: true });
  if (preview) {
    const all = pages.map(([id, t, , h], i) => `<main data-page="${id}" data-title="${esc(t)}"${i ? ' hidden' : ' id="main"'}>${h}</main>`).join('\n');
    writeFileSync(join(out, 'index.html'), links(doc(b.name, `A complete website for ${b.name}, a seller of arecanut, black pepper, coffee and cashew. It has a home page, a page for each product with closeup films and a slider that cracks the product open, a packaging page that shows every pack front and back, a packet shop with a basket, and a wholesale quote form.`, head('home').replace(/<a class="skip".*?<\/a>/, '') + all + foot)));
  } else for (const [id, t, d, h] of pages) writeFileSync(join(out, url(id)), links(doc(t, d, head(id) + `<main id="main">${h}</main>` + foot)));
  for (const f of ['base.css', b.pack + '.css', 'app.js']) cpSync(join(root, 'src', f), join(out, f));
  const missing = [...used].filter((f) => !existsSync(join(root, 'media', f)));
  if (missing.length) { console.error('Missing media:', missing.join(', ')); if (!process.argv.includes('--draft')) process.exit(1); }
  for (const f of used) if (!missing.includes(f)) cpSync(join(root, 'media', f), join(out, 'media', f));
  console.log(b.name, '->', out.replace(root + '/', ''), pages.length, 'pages,', used.size, 'media files');
}
for (const b of Object.values(brands)) site(b);
