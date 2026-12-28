// What makes each brand its own: words, logo, colours of each section and the extra artwork.
const sprig = (c) => `<g fill="${c}"><path d="M42 8c18 14 20 36 0 56-20-20-18-42 0-56Z"/><path d="M14 40c18-2 28 8 28 28-18 2-28-8-28-28ZM70 40c-18-2-28 8-28 28 18 2 28-8 28-28Z"/><circle cx="127" cy="30" r="9"/><circle cx="111" cy="44" r="9"/><circle cx="143" cy="44" r="9"/><circle cx="119" cy="62" r="9"/><circle cx="136" cy="62" r="9"/></g>`;
let n = 0;
const border = (c) => { const id = 'sprig' + n++; return `<svg class="border" width="100%" height="76" aria-hidden="true"><defs><pattern id="${id}" width="170" height="76" patternUnits="userSpaceOnUse">${sprig(c)}</pattern></defs><rect width="100%" height="76" fill="url(#${id})"/></svg>`; };
const palm = (x, y, h, c) => `<g fill="${c}"><rect x="${x - 3}" y="${y - h}" width="6" height="${h}"/>${[[-44, 6], [44, 6], [-34, -20], [34, -20], [-30, 28], [30, 28]].map(([dx, dy]) => `<path d="M${x} ${y - h}q${dx * .55} -24 ${dx} ${dy}q${-dx * .5} -10 ${-dx} ${-dy}Z"/>`).join('')}</g>`;
const tree = (x, y, r, c) => `<g fill="${c}"><rect x="${x - 3}" y="${y - r}" width="6" height="${r}"/><circle cx="${x}" cy="${y - r * 1.5}" r="${r}"/><circle cx="${x - r * .8}" cy="${y - r * 1.1}" r="${r * .7}"/><circle cx="${x + r * .8}" cy="${y - r * 1.1}" r="${r * .7}"/></g>`;
const land = `<svg class="land" viewBox="0 0 1440 430" role="img" aria-label="Side view of the land rising from the Karnataka and Kerala coast to the hills"><circle cx="330" cy="130" r="62" fill="#f2f0dc"/><path d="M620 430C760 250 830 210 930 170c70-30 110-90 180-110 60-10 90 50 150 40 70-10 110-60 180-50v380Z" fill="#c98a12"/><path d="M520 430c140-90 240-150 360-170 90-10 130-90 220-100 80 0 120 60 200 50 60-6 90-30 140-34v254Z" fill="#a63d1f"/><path d="M200 400c200-20 330-10 500-60 130-40 210-90 330-90 110 0 160 40 260 30 60-6 100-20 150-24v174H200Z" fill="#1d5a4a"/><path d="M0 372c90-8 180-4 260 6 160 14 330-2 480-10 240-14 440-28 700-40v102H0Z" fill="#123c3a"/><path d="M0 372c40-6 80-7 120-6 60 2 90 8 140 12-40 20-60 40-60 52H0Z" fill="#7fb4ad"/>${[[300, 384, 128], [352, 388, 164], [410, 386, 140], [470, 384, 176], [530, 380, 150], [640, 372, 132]].map((p) => palm(...p, '#123c3a')).join('')}${[[760, 366, 30], [830, 362, 38], [905, 356, 32], [980, 352, 42], [1060, 346, 34], [1140, 342, 44], [1225, 338, 36], [1310, 334, 46], [1395, 330, 38]].map((p) => tree(...p, '#0f4a3c')).join('')}</svg>`;

const emblem = `<svg class="emblem" viewBox="0 0 100 120" width="38" height="45" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" aria-hidden="true"><path d="M6 116V50a44 44 0 0 1 88 0v66Z"/><g fill="currentColor" stroke="none"><circle cx="50" cy="35" r="11"/><path d="M14 76 36 49l11 13 13-17 26 31Z"/></g><path d="M16 87q8.500-8 17 0t17 0 17 0 17 0M16 98q8.500-8 17 0t17 0 17 0 17 0M27 109q5.500-6 11.500 0t11.500 0 11.500 0 11.500 0"/></svg>`;

// the first screen: all five crops at once, each one a link, with a line that says so
const more = '<svg class="more" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const hand = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12.500V5.200a1.700 1.700 0 0 1 3.400 0v5.600l5 1c1.500.3 2.300 1.400 2.100 2.900l-.7 4.100A3 3 0 0 1 15.800 21h-3.300a3.500 3.500 0 0 1-2.700-1.300l-4-5c-1.300-1.700.7-3.400 2.200-2.100L9 13.500M5.800 7a5 5 0 0 1 9.800 0"/></svg>';
const five = (cls) => ({ products, heap }) => `<div class="pickone"><p class="tap">${hand}Tap a product to see its details</p><ul class="${cls}">${products.map((p) => `<li class="${p.key}"><a href="@${p.id}">${heap(p.heap || p.key, '')}<strong>${p.name}${more}</strong><span>${p.summary}</span></a></li>`).join('')}</ul></div>`;
// Fourfold: a film of the five crops being poured into open jute sacks. Each sack is a link with its name printed on the cloth.
const pour = ({ products, pic, media }) => `<div class="pour"><p class="tap">${hand}Tap a product to see its details</p><div class="scene"><div class="room">${[['wide', 2400, 974], ['tall', 1272, 1156]].map(([k, w, h]) => `<div class="${k}">${pic(`pour-${k}-first.webp`, '', w, h)}</div>`).join('')}<video muted playsinline preload="none" tabindex="-1" aria-hidden="true" data-wide="${media('pour-wide.mp4')}" data-tall="${media('pour-tall.mp4')}"></video>${[['wide', 2400, 974], ['tall', 1272, 1156]].map(([k, w, h]) => `<div class="${k} last">${pic(`pour-${k}-last.webp`, '', w, h)}</div>`).join('')}<b class="dust"></b><ul>${products.map((p) => `<li><a href="@${p.id}"><i></i><strong>${p.name}${more}</strong><span>${p.summary}</span></a></li>`).join('')}</ul></div></div></div>`;

export const brands = {
  fourfold: {
    dir: 'fourfold', name: 'Pooja Traders', pack: 'fourfold', bar: '#0f0b09', counter: true, tag: 'Crops from South India',
    fonts: 'family=Archivo:wdth,wght@100..125,300..700',
    scripts: { hi: 'family=Anek+Devanagari:wdth,wght@100..125,300..700', ta: 'family=Anek+Tamil:wdth,wght@100..125,300..700', kn: 'family=Anek+Kannada:wdth,wght@100..125,300..700', ml: 'family=Anek+Malayalam:wdth,wght@100..125,300..700', te: 'family=Anek+Telugu:wdth,wght@100..125,300..700' },
    logo: `<svg viewBox="0 0 40 40" width="38" height="38" fill="#ef4b32" aria-hidden="true"><path d="M0 19A19 19 0 0 1 19 0V19Z"/><path d="M21 0H40A19 19 0 0 1 21 19Z"/><path d="M40 21A19 19 0 0 1 21 40V21Z"/><path d="M19 40H0A19 19 0 0 1 19 21Z"/></svg><span>Pooja <b>Traders</b><small>Crops from South India</small></span>`,
    hero: ['Arecanut, pepper, cardamom, coffee and cashew from South India', 'We sell wholesale, for export and by the packet. From 100&nbsp;g to full tonnes, grown in Karnataka and Kerala.'],
    crops: pour, under: true,
    supply: ['What we sell', 'Five crops, every grade, from a kitchen packet to a trade sack.'],
    packs: ['How much you can order', 'The same crop goes into every size. Only the pack changes.'],
    paths: 'I want to',
    inside: ['Look inside each one', 'We crack every crop open, because the inside tells you the quality.'],
    proof: ['We are new, so check us first', 'We started in 2026 and have no long client list to show you. This is what you get before you pay.'],
    packing: ['Every crop has its own shape', 'Four crops take a leaf of our mark. Cardamom takes the round space in the middle. Each one has its own colour too, so you can find yours from across the shop.'],
    colours: ['Whole or cut, you can tell', 'The whole crop wears the deep colour. The split, ground or white version swaps the two colours around.'],
    shop: ['Take one home', 'Sealed packets, sold online. The same crop we sell by the sack.'],
    steps: 'You see your lot before you pay',
    quote: ['Ask for a price', 'Fill in what you know. We reply with a price and a video of the actual lot.'],
    order: 'Pick your packets',
    top: '', beforePacks: '', beforeFoot: '',
    place: ({ places, pic }) => `<section class="place"><div class="photo wide-photo">${pic('ph-palm.webp', 'Areca fruit growing on the palm', 1400, 931)}</div><div class="wrap"><h2>Where it grows</h2><div class="three">${places.map(([a, c, t]) => `<div><h3>${a}</h3><p><strong>${c}</strong></p><p>${t}</p></div>`).join('')}</div></div></section>`,
  },
  malnad: {
    dir: 'malnad-coast', name: 'Pooja Traders', pack: 'malnad', bar: '#123c3a', tag: 'From Karnataka and Kerala',
    fonts: 'family=Mukta:wght@400;500;600;700&family=Rozha+One',
    scripts: { ta: 'family=Mukta+Malar:wght@400;500;600;700&family=Noto+Serif+Tamil:wght@700', kn: 'family=Noto+Sans+Kannada:wght@400;500;600;700&family=Noto+Serif+Kannada:wght@700', ml: 'family=Noto+Sans+Malayalam:wght@400;500;600;700&family=Noto+Serif+Malayalam:wght@700', te: 'family=Noto+Sans+Telugu:wght@400;500;600;700&family=Noto+Serif+Telugu:wght@700' },
    logo: `${emblem}<span>Pooja <b>Traders</b><small>From Karnataka and Kerala</small></span>`,
    hero: ['Arecanut, pepper, cardamom, coffee and cashew from the hills and the coast', 'Sold wholesale, for export and by the packet, from 100&nbsp;g to full tonnes. Malnad is the hill country of Karnataka. The coast runs from there down to Kerala.'],
    crops: five('arcade'),
    supply: ['What we sell', 'Coffee, cardamom and pepper from the hills, arecanut and cashew from the plains below.'],
    packs: ['How much you can order', 'For a kitchen shelf or a warehouse floor. The same crop goes into every size.'],
    paths: 'I want to',
    inside: ['Look inside each one', 'We crack every crop open, because the inside tells you the quality.'],
    proof: ['We are new, so check us first', 'We started in 2026 and have no long client list to show you. This is what you get before you pay.'],
    packing: ['A label that shows where it grew', 'The arch holds the plant itself, with the hills behind it and the water in front. Every crop has its own scene, colour and pattern.'],
    colours: ['One family, eleven labels', 'The frame stays the same and the scene changes, so the shelf reads as one brand and every crop stands out.'],
    shop: ['From our shelf to yours', 'Small packets, sold online. Choose a size and we pack it fresh for you.'],
    steps: 'See your lot before you agree a price',
    quote: ['Ask for a price', 'Tell us the crop, the pack and the place. We reply with a price and a video of the actual lot.'],
    order: 'Fill your shelf',
    top: border('#e3aa27'), beforePacks: '', beforeFoot: border('#f2f0dc'),
    place: ({ places }) => `<section class="grows"><div class="wrap two"><h2>Where each crop grows</h2><p class="lead">Climb from the sea to the top of the Ghats and the crop changes with the height and the rain.</p></div>${land}<div class="ground"><div class="wrap three">${places.map(([a, c, t]) => `<div><h3>${a}</h3><p><strong>${c}</strong></p><p>${t}</p></div>`).join('')}</div></div></section>`,
  },
};
