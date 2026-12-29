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
// a film of the five crops being poured into open jute sacks. Each sack is a link, with its name on the cotton label sewn on it.
// The film pours the crops in its own order, so the links follow it and not the order of the shop.
const poured = ['arecanut', 'black-pepper', 'cardamom', 'coffee', 'cashew'];
// wide and tall are the sizes of the two pictures: one for laptops, one for tablets and phones
const pour = (film, wide, tall) => ({ products, pic, media }) => {
  const still = (at, cls = '') => [['wide', wide], ['tall', tall]].map(([k, [w, h]]) => `<div class="${k}${cls}">${pic(`${film}-${k}-${at}.webp`, '', w, h)}</div>`).join('');
  return `<div class="pour"><p class="tap">${hand}Tap a product to see its details</p><div class="scene"><div class="room">${still('first')}<video muted playsinline preload="none" tabindex="-1" aria-hidden="true" data-wide="${media(`${film}-wide.mp4`)}" data-tall="${media(`${film}-tall.mp4`)}"></video>${still('last', ' last')}<b class="dust"></b><ul>${poured.map((id) => products.find((p) => p.id === id)).map((p) => `<li><a href="@${p.id}"><i></i><strong>${p.name}${more}</strong><span>${p.summary}</span></a></li>`).join('')}</ul></div></div></div>`;
};

export const brands = {
  fourfold: {
    // the colour that stands behind each packet in the shop
    behind: { cashew: '#8c2f16', cashewprem: '#eeb02b', cashew240: '#7a3512', cashewcut: '#f3d49a', cashewbit: '#b9551b', areca: '#f6b48c', redareca: '#e9a183', arecacut: '#8a2a15', arecadice: '#f0c3a2', pepper: '#c3d2c4', pepperbold: '#d5e0cc', pepperxb: '#d3b06a', wpepper: '#2c4642', cardamom: '#c6d25c', card7: '#e0e7a8', card6: '#3d6130', cardseed: '#b7c56a', coffee: '#ee9a55', ground: '#5a2119' },
    dir: 'fourfold', name: 'Pooja Traders', pack: 'fourfold', bar: '#0f0b09', counter: true, tag: 'Crops from South India',
    fonts: 'family=Archivo:wdth,wght@100..125,300..700',
    scripts: { hi: 'family=Anek+Devanagari:wdth,wght@100..125,300..700', ta: 'family=Anek+Tamil:wdth,wght@100..125,300..700', kn: 'family=Anek+Kannada:wdth,wght@100..125,300..700', ml: 'family=Anek+Malayalam:wdth,wght@100..125,300..700', te: 'family=Anek+Telugu:wdth,wght@100..125,300..700' },
    logo: `<svg viewBox="0 0 40 40" width="38" height="38" fill="#ef4b32" aria-hidden="true"><path d="M0 19A19 19 0 0 1 19 0V19Z"/><path d="M21 0H40A19 19 0 0 1 21 19Z"/><path d="M40 21A19 19 0 0 1 21 40V21Z"/><path d="M19 40H0A19 19 0 0 1 19 21Z"/></svg><span>Pooja <b>Traders</b><small>Crops from South India</small></span>`,
    hero: ['Arecanut, pepper, cardamom, coffee and cashew from South India', 'We sell wholesale, for export and by the packet. From 100&nbsp;g to full tonnes, grown in Karnataka and Kerala.'],
    crops: pour('pour', [2399, 971], [1274, 1272]), under: true,
    supply: ['What we sell', 'Five crops, every grade, from a kitchen packet to a trade sack.'],
    packs: ['How much you can order', 'The same crop goes into every size. Only the pack changes.'],
    paths: 'I want to',
    inside: ['Look inside each one', 'We crack every crop open, because the inside tells you the quality.'],
    proof: ['We are new, so check us first', 'We started in 2026 and have no long client list to show you. This is what you get before you pay.'],
    packing: ['See the crop before you buy it', 'Every packet has a clear window, cut like a leaf of our mark. The big name and the colour help you find yours from across the shop.'],
    colours: ['A colour for every type', 'No two packets look the same, so you can pick the right one from the shelf without reading a word.'],
    shop: ['Take one home', 'Sealed packets, sold online. The same crop we sell by the sack.'],
    steps: 'You see your lot before you pay',
    quote: ['Ask for a price', 'Fill in what you know. We reply with a price and a video of the actual lot.'],
    order: 'Pick your packets',
    top: '', beforePacks: '', beforeFoot: '',
    place: ({ places, pic }) => `<section class="place"><div class="photo wide-photo">${pic('ph-palm.webp', 'Areca fruit growing on the palm', 1400, 931)}</div><div class="wrap"><h2>Where it grows</h2><div class="three">${places.map(([a, c, t]) => `<div><h3>${a}</h3><p><strong>${c}</strong></p><p>${t}</p></div>`).join('')}</div></div></section>`,
  },
  malnad: {
    behind: { cashew: '#b5432a', cashewprem: '#e3aa27', cashew240: '#f0d9a0', cashewcut: '#f0c9a0', cashewbit: '#f2dfa8', areca: '#e3aa27', redareca: '#f0c9a0', arecacut: '#5b2413', arecadice: '#eed7a8', pepper: '#f0c9a0', pepperbold: '#ebdcae', pepperxb: '#e3aa27', wpepper: '#123c3a', cardamom: '#dfe8a6', card7: '#f0ebc0', card6: '#2f5423', cardseed: '#c9d873', coffee: '#a9c9bd', ground: '#f0c9a0' },
    dir: 'malnad-coast', name: 'Pooja Traders', pack: 'malnad', bar: '#123c3a', tag: 'From Karnataka and Kerala',
    fonts: 'family=Mukta:wght@400;500;600;700&family=Rozha+One',
    scripts: { ta: 'family=Mukta+Malar:wght@400;500;600;700&family=Noto+Serif+Tamil:wght@700', kn: 'family=Noto+Sans+Kannada:wght@400;500;600;700&family=Noto+Serif+Kannada:wght@700', ml: 'family=Noto+Sans+Malayalam:wght@400;500;600;700&family=Noto+Serif+Malayalam:wght@700', te: 'family=Noto+Sans+Telugu:wght@400;500;600;700&family=Noto+Serif+Telugu:wght@700' },
    logo: `${emblem}<span>Pooja <b>Traders</b><small>From Karnataka and Kerala</small></span>`,
    hero: ['Arecanut, pepper, cardamom, coffee and cashew from the hills and the coast', 'Sold wholesale, for export and by the packet, from 100&nbsp;g to full tonnes. Malnad is the hill country of Karnataka. The coast runs from there down to Kerala.'],
    crops: pour('arch', [2418, 1032], [1368, 1538]), under: true,
    supply: ['What we sell', 'Coffee, cardamom and pepper from the hills, arecanut from the plains below, and plain cashews.'],
    packs: ['How much you can order', 'For a kitchen shelf or a warehouse floor. The same crop goes into every size.'],
    paths: 'I want to',
    inside: ['Look inside each one', 'We crack every crop open, because the inside tells you the quality.'],
    proof: ['We are new, so check us first', 'We started in 2026 and have no long client list to show you. This is what you get before you pay.'],
    packing: ['See the crop before you buy it', 'The arch is a clear window, with the plant itself growing on both sides. The cream plate below gives the name, the type and the weight.'],
    colours: ['One family, nineteen labels', 'The arch stays the same. The plant, the pattern and the colour change, so every type stands out on the shelf.'],
    shop: ['From our shelf to yours', 'Small packets, sold online. Choose a size and we pack it fresh for you.'],
    steps: 'See your lot before you agree a price',
    quote: ['Ask for a price', 'Tell us the crop, the pack and the place. We reply with a price and a video of the actual lot.'],
    order: 'Fill your shelf',
    top: border('#e3aa27'), beforePacks: '', beforeFoot: border('#f2f0dc'),
    place: ({ places }) => `<section class="grows"><div class="wrap two"><h2>Where each crop grows</h2><p class="lead">Climb from the sea to the top of the Ghats and the crop changes with the height and the rain.</p></div>${land}<div class="ground"><div class="wrap three">${places.map(([a, c, t]) => `<div><h3>${a}</h3><p><strong>${c}</strong></p><p>${t}</p></div>`).join('')}</div></div></section>`,
  },
};
