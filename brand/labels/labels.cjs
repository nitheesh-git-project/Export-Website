// Every packet label, front and back, for both designs.  node labels.cjs [name ...]
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), K = require('./brandart.cjs');
const { qm, emblem, PL, tile, veg, bars, ico } = K, IN = process.env.BEDS || path.join(__dirname, 'beds'), OUT = process.env.OUT || path.join(__dirname, 'out');
const FONT = '<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Rozha+One&family=Mukta:wght@400;500;600;700;800&display=block" rel="stylesheet">';
const at = (s, h = '', c = '') => `<div class="${c}" style="position:absolute;${s}">${h}</div>`;
// What each packet says. n: name, s: type, f: the three facts, bed: what lies behind the window, z: how close, i: window shape, c: check, k: keep, ing
const AR = { n: 'Arecanut', o: 'Coastal Karnataka and Malnad', i: 0, crop: 'areca', ing: 'Arecanut', c: 'Cut one across the middle. Look for white flesh, sharp brown veins and no dark ring.', k: 'Keep it dry, with a little air around it. Close the zip after every use.' };
const PE = { n: 'Black pepper', o: 'Kerala and Coorg', i: 1, crop: 'pepper', ing: 'Black pepper', c: 'Crush one between two spoons. The smell should reach you at once.', k: 'Keep it whole, sealed and out of the light. Grind only what you need.' };
const CA = { n: 'Cardamom', o: 'Idukki, Wayanad and Coorg', i: 4, crop: 'cardamom', ing: 'Green cardamom', c: 'Open one pod. The seeds should be dark, a little sticky and packed tight against each other.', k: 'Keep the pods whole, sealed and out of the light. Open them only when you cook.' };
const CO = { n: 'Coffee', o: 'Coorg and Chikkamagaluru', i: 2, crop: 'coffee', ing: 'Roasted coffee beans', c: 'Snap a bean between two fingers. The inside should match the outside.', k: 'Seal it after every use and keep it away from heat. Grind just before you brew.' };
const CS = { n: 'Cashew', i: 3, crop: 'cashew', ing: 'Cashew kernels', c: 'Break one along its natural line. It should snap, and be ivory all the way through.', k: 'Keep it airtight and cool. Once open, a jar in the fridge keeps it crisp.' };
const P = {
  cashew: { ...CS, s: 'Whole nuts', bed: 'cashew' },
  cashewprem: { ...CS, s: 'Premium whole nuts', bed: 'cashew', v: 1, z: 1.06, flip: 1 },
  cashew240: { ...CS, s: 'Jumbo whole nuts', bed: 'cashew', v: 2, z: 1.3 },
  cashewcut: { ...CS, s: 'Splits', bed: 'cashewcut', v: 3, c: 'Break a piece. It should snap, and be the same ivory inside and out.' },
  cashewbit: { ...CS, s: 'Pieces', bed: 'bits', v: 4, c: 'Break a piece. It should snap, and be the same ivory inside and out.' },
  areca: { ...AR, s: 'Whole, white chali', bed: 'areca' },
  arecacut: { ...AR, s: 'Split nuts', bed: 'arecacut', v: 1, c: 'Look at the cut face. The flesh should be white, with sharp brown veins and no dark ring.' },
  redareca: { ...AR, s: 'Red Rashi and Api', bed: 'red', v: 2, c: 'Look for an even red skin and a hard, dry nut. It should click when two are knocked together.' },
  arecadice: { ...AR, s: 'Diamond cut chips', bed: 'dice', v: 3, c: 'Look at the cut face. The flesh should be clean, with sharp brown veins and no dust.' },
  pepper: { ...PE, s: 'Whole peppercorns', bed: 'pepper' },
  pepperbold: { ...PE, s: 'Bold', bed: 'pepper', v: 1, z: 1.13, flip: 1 },
  pepperxb: { ...PE, s: 'Extra bold', bed: 'pepper', v: 2, z: 1.27 },
  wpepper: { ...PE, n: 'White pepper', ing: 'White pepper', s: 'Whole peppercorns', bed: 'wpepper', v: 3, c: 'Bite one gently. It should be clean, dry and hot, with no musty smell.' },
  cardamom: { ...CA, s: 'Green pods, 8 mm bold', bed: 'card', z: 1.12 },
  card7: { ...CA, s: 'Green pods, 7 mm', bed: 'card', v: 1, flip: 1 },
  card6: { ...CA, s: 'Green pods, 6 mm', bed: 'cardwide', v: 2, z: 1.14 },
  cardseed: { ...CA, s: 'Seeds, out of the pod', ing: 'Cardamom seeds', bed: 'cardseed', v: 3, c: 'Bite one seed. It should be cool, sweet and strong at once, with no dusty taste.', k: 'Seal it after every use. Seeds lose their smell faster than whole pods.' },
  coffee: { ...CO, s: 'Roasted beans', bed: 'coffee' },
  ground: { ...CO, s: 'Filter powder', ing: 'Roasted and ground coffee', bed: 'ground', v: 1, c: 'Smell it as you open the zip, then brew one cup in a South Indian filter.', k: 'Seal it after every use and finish it while it still smells fresh.' },
};
const bedOf = (k) => { const p = P[k], z = (p.z || 1) * 100; return `<div style="position:absolute;inset:-1px;background:url(file://${IN}/${p.bed}.webp) 50% 50%/cover;transform:scale(${(p.flip ? -1 : 1) * z / 100},${z / 100})"></div>`; };
// the film over the window: a soft shadow where the bag folds back, darker to the left and top where the light does not reach
const deep = (r, c = '20,8,2') => `<div style="position:absolute;inset:0;border-radius:${r};box-shadow:inset 0 26px 40px -6px rgba(${c},.62),inset 20px 0 38px -8px rgba(${c},.42),inset -14px -14px 36px -6px rgba(${c},.34)"></div>`;
let weight = '250 g';

/* ---------- Fourfold: one plain colour, one big word, one leaf-shaped window ---------- */
const CR0 = '#fbf4e8';
// pouch, ink, line under the type
const FC = {
  cashew: ['#e9a51f', '#2e1206', '#8c2f16'], cashewprem: ['#8c2f16', CR0, '#eeb02b'], cashew240: ['#f3c65a', '#2e1206', '#8c2f16'], cashewcut: ['#cf6f1d', CR0, '#ffd98a'], cashewbit: ['#f2d9a4', '#3b1508', '#b9551b'],
  areca: ['#b0361a', CR0, '#f6b48c'], arecacut: ['#f0a77c', '#2f0f05', '#9a2c12'], redareca: ['#5d1510', CR0, '#e9724a'], arecadice: ['#d9603a', CR0, '#ffd2ae'],
  pepper: ['#1f3330', CR0, '#9fc0b2'], pepperbold: ['#3f625b', CR0, '#c3d8cb'], pepperxb: ['#101a19', CR0, '#d5a54a'], wpepper: ['#c9d8c9', '#14211f', '#3f625b'],
  cardamom: ['#2d5226', CR0, '#c6d25c'], card7: ['#6f8f2c', CR0, '#e4eb9c'], card6: ['#c3d05a', '#1b2e13', '#3f6a2a'], cardseed: ['#1b2c1a', CR0, '#b9c94e'],
  coffee: ['#4e1c15', CR0, '#ee9a55'], ground: ['#e8925027'.slice(0, 7), '#33100a', '#5a2119'],
};
// the window takes one leaf of the mark, a different one for each crop; cardamom takes the round space in the middle
const RAD = ['560px 34px 34px 34px', '34px 34px 560px 34px', '34px 560px 34px 34px', '34px 34px 34px 560px', '430px'];
const F = {
  front(k) {
    const p = P[k], [a, c, l] = FC[k], big = { Arecanut: 192, 'Black pepper': 146, 'White pepper': 144, Cardamom: 160, Coffee: 236, Cashew: 212 }[p.n], r = RAD[p.i];
    return `<body style="background:${a};color:${c};font-family:Archivo">`
      + at(`left:80px;top:164px;display:flex;align-items:center;gap:16px`, qm(58, c, p.i, l) + `<span style="font:650 50px/1 Archivo;font-stretch:122%;letter-spacing:-1.300px;white-space:nowrap">Pooja Traders</span>`)
      + at('right:80px;top:170px', veg(48))
      + at(`left:${80 - big * .045}px;top:${272 + (236 - big) * .32}px;font:650 ${big}px/1 Archivo;font-stretch:${p.n.length > 9 ? 100 : 108}%;letter-spacing:${-big * .04}px;white-space:nowrap`, p.n)
      + at(`left:82px;top:512px;font:560 60px/1 Archivo;letter-spacing:-.8px;white-space:nowrap;color:${l}`, p.s)
      + at(`left:60px;right:60px;top:612px;height:586px;border-radius:${r};overflow:hidden;background:${a}`, bedOf(k) + deep(r), 'win')
      + facts(p, c, l, 'Archivo', 1232, 80);
  },
  back(k) {
    const p = P[k], [a, c, l] = FC[k];
    return `<body style="background:${a};color:${c};font-family:Archivo">`
      + at('left:80px;top:164px;display:flex;align-items:center;gap:14px', qm(44, c, p.i, l) + '<span style="font:650 38px/1 Archivo;font-stretch:122%;white-space:nowrap">Pooja Traders</span>')
      + at('left:78px;right:80px;top:262px;font:640 74px/1.02 Archivo;font-stretch:104%;letter-spacing:-2.400px', p.n + `<div style="font:560 40px/1.2 Archivo;letter-spacing:-.4px;color:${l}">${p.s}</div>`)
      + at(`left:80px;right:80px;top:430px;display:grid;grid-template-columns:1fr 1fr;gap:36px;border-top:3px solid ${l};padding-top:18px;font:450 28px/1.32 Archivo`, `<div><b style="font-weight:650">Check it yourself</b><br>${p.c}</div><div><b style="font-weight:650">Keep it fresh</b><br>${p.k}</div>`)
      + panel(p, k, 'Archivo', '#17100c', 730);
  },
};
function facts(p, c, l, ff, top, x, pw = 700) {
  const cells = [p.o ? ['Grown in', p.o] : ['Inside', p.ing], ['Net weight', weight]];
  return at(`left:${x}px;right:${x}px;top:${top}px;display:flex;justify-content:space-between;gap:26px;color:${c};font:480 29px/1.16 ${ff}`, cells.map(([a, b], i) => `<div style="white-space:nowrap"><span style="color:${l}">${a}</span><br><b style="font-weight:${pw};font-size:${i ? 58 : 38}px;line-height:1.12">${b}</b></div>`).join(''));
}
/* the legal panel. Blank lines wait for the owner's real details. */
const blank = (w) => `<i style="display:inline-block;width:${w}px;border-bottom:2px solid;height:22px;opacity:.55"></i>`;
function panel(p, k, ff, ink, top, line = '#17100c') {
  const areca = p.ing === 'Arecanut', R = (a, b) => `<div style="display:flex;justify-content:space-between;gap:10px;border-bottom:1.500px solid ${line}66;padding:7px 0"><span>${a}</span><b style="font-weight:650;text-align:right">${b}</b></div>`;
  return at(`left:60px;right:60px;top:${top}px;height:${1352 - top}px;background:#fbf7ef;color:${ink};border-radius:14px;padding:22px 26px;font:450 22.500px/1.3 ${ff};display:grid;grid-template-columns:1.18fr 1fr;gap:0 30px;align-content:start`,
    `<div>${R('Ingredients', p.ing)}${R('Net weight', weight)}${R('Batch no.', blank(130))}${R('Packed on', blank(130))}${R('Best before', blank(130))}${R('MRP, incl. of all taxes', '₹ ' + blank(100))}
 <div style="display:flex;gap:16px;align-items:center;margin-top:16px"><span style="flex:none;width:44px;height:44px">${veg(44)}</span><span>FSSAI licence no.<br>${blank(200)}</span></div>
 <p style="margin:16px 0 0"><b>Packed and marketed by</b><br>Company name and full address go here</p><p style="margin:12px 0 0"><b>Customer care</b><br>Phone and email go here</p><p style="margin:12px 0 0"><b>Country of origin:</b> ${p.crop === 'cashew' ? blank(120) : 'India'}</p></div>
 <div>${areca ? `<div style="border:4px solid ${ink};font:750 34px/1.18 ${ff};text-align:center;padding:26px 16px">Chewing of supari is injurious to health</div>` : `<div style="border:3px solid ${ink};padding:8px 12px 10px"><b style="font-size:25px">Nutrition, per 100 g</b>${['Energy', 'Protein', 'Carbohydrate', 'of which sugars', 'Total fat', 'Sodium'].map((x) => `<div style="display:flex;justify-content:space-between;border-top:1.500px solid ${line}66;padding:4px 0${x.startsWith('of') ? ';padding-left:16px' : ''}"><span>${x}</span>${blank(56)}</div>`).join('')}</div>`}
 <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:30px"><div style="width:140px;height:140px;border:3px dashed ${ink};display:grid;place-items:center;text-align:center;font:600 16px/1.2 ${ff}">QR code:<br>film of<br>this lot</div><div style="text-align:center;font:500 16px/1.4 ${ff}">${bars(190, 112, ink)}<br>Barcode sample</div></div></div>`);
}

/* ---------- Malnad & Coast: an arched window in a gold frame, the plant on both sides, a cream name plate ---------- */
const CR = '#f8f1dc', GOLD = '#e6b64c';
// pouch, dark ink on the plate, leaf, vein, accent
const MC = {
  cashew: ['#e2a32c', '#123c3a', '#1f6a45', '#d9e8ac', '#a63d1f'], cashewprem: ['#123c3a', '#123c3a', '#3f8a5a', '#b9d394', '#a63d1f'], cashew240: ['#a94a1c', '#3b1508', '#2f6f47', '#d6e2a8', '#a94a1c'], cashewcut: ['#2b7a70', '#12403c', '#16483f', '#b9d394', '#b25a12'], cashewbit: ['#8a5a1c', '#3b2408', '#2f6f47', '#d6e2a8', '#8a5a1c'],
  areca: ['#98361a', '#4a1a0c', '#2f6b46', '#bcd6a0', '#98361a'], arecacut: ['#cf6a35', '#5b2413', '#2f6b46', '#bcd6a0', '#a83a1a'], redareca: ['#5a1614', '#4a100e', '#2f6b46', '#bcd6a0', '#9c2a1c'], arecadice: ['#7a5a2a', '#3b2408', '#2f6b46', '#bcd6a0', '#7a5a2a'],
  pepper: ['#12403c', '#0d2f2c', '#2f7a50', '#b4cf92', '#8a5a12'], pepperbold: ['#33685a', '#0d2f2c', '#1f5a3e', '#cfe0ad', '#33685a'], pepperxb: ['#1a2422', '#1a2422', '#2f7a50', '#b4cf92', '#9a6a14'], wpepper: ['#8fb3a4', '#12403c', '#2c6e45', '#dcebc0', '#2f6f60'],
  cardamom: ['#3f6a24', '#22401c', '#6fa03c', '#dbe9ab', '#6b7a18'], card7: ['#7d9626', '#22401c', '#3f7a34', '#dbe9ab', '#5c7418'], card6: ['#b3bd4e', '#22401c', '#3f8a3c', '#e8f0bf', '#5c7418'], cardseed: ['#24401f', '#22401c', '#5f9440', '#dbe9ab', '#6b7a18'],
  coffee: ['#54202c', '#34111a', '#2b6844', '#b9d6a0', '#8c2a2a'], ground: ['#8c3f34', '#34111a', '#2b6844', '#b9d6a0', '#8c3f34'],
};
const light = (h) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); return r * .3 + g * .59 + b * .11 > 140; };
const M = {
  front(k) {
    const p = P[k], [f, d, g, v, ac] = MC[k], lg = p.n.length > 7, R = '330px 330px 22px 22px', b = p.crop, ink = light(f) ? d : CR, GO = light(f) ? '#fbf6e6' : GOLD, rule = GOLD;
    const [px, py, ps] = { areca: [-93, 440, 1.1], pepper: [-4, 420, 1.08], coffee: [-40, 430, 1.05], cashew: [6, 440, 1.02], cardamom: [-14, 420, 1.1] }[b];
    const plant = (m) => `<g transform="translate(${m ? 1000 - px : px} ${py}) scale(${m ? -ps : ps} ${ps})">${PL[b](g, v)}</g>`;
    return `<body style="background:${f};color:${ink};font-family:Mukta"><div style="position:absolute;inset:0;background:${tile(b, ink)} 0 0/150px;opacity:.10"></div>`
      + at('left:0;right:0;top:148px;text-align:center', emblem(92, ink))
      + at(`left:0;right:0;top:252px;text-align:center;font:400 80px/1 Rozha One;white-space:nowrap`, 'Pooja Traders')
      + at('left:0;top:0', `<svg width="1000" height="1420" viewBox="0 0 1000 1420" style="display:block">${plant(0)}${plant(1)}</svg>`)
      + at(`left:158px;top:358px;width:684px;height:720px;border-radius:342px 342px 30px 30px;background:${GO}`, '', 'foil')
      + at(`left:170px;top:370px;width:660px;height:700px;border-radius:${R};overflow:hidden;background:${d}`, bedOf(k) + deep(R, '14,10,4'), 'win')
      // the name plate
      + at(`left:62px;right:62px;top:958px;height:398px;border-radius:26px;background:${GO}`, '', 'foil')
      + at(`left:72px;right:72px;top:968px;height:378px;border-radius:18px;background:${CR}`)
      + at(`left:72px;right:72px;top:${p.n.length > 9 ? 997 : lg ? 990 : 980}px;text-align:center;font:400 ${p.n.length > 9 ? 121 : lg ? 136 : 156}px/1 Rozha One;color:${d};white-space:nowrap`, p.n)
      + at(`left:72px;right:72px;top:1128px;text-align:center;font:700 52px/1.1 Mukta;color:${ac};white-space:nowrap`, p.s)
      + at(`left:112px;right:112px;top:1204px;border-top:3px solid ${rule}`)
      + facts(p, d, ac, 'Mukta', 1218, 112)
      + at('right:112px;top:1132px', veg(46));
  },
  back(k) {
    const p = P[k], [f, d, , , ac] = MC[k], ink = light(f) ? d : CR, GO = light(f) ? ac : GOLD;
    return `<body style="background:${f};color:${ink};font-family:Mukta"><div style="position:absolute;inset:0;background:${tile(p.crop, ink)} 0 0/150px;opacity:.10"></div>`
      + at('left:80px;top:150px', emblem(92, ink)) + at('left:180px;top:178px;font:400 52px/1 Rozha One', 'Pooja Traders')
      + at('left:80px;right:80px;top:286px;font:400 78px/1 Rozha One', p.n + `<div style="font:700 38px/1.3 Mukta;color:${GO}">${p.s}</div>`)
      + at(`left:80px;right:80px;top:450px;border-top:3px solid ${GO};padding-top:16px;display:grid;grid-template-columns:1fr 1fr;gap:36px;font:500 28px/1.3 Mukta`, `<div><b style="font:400 34px/1.35 Rozha One">Check it yourself</b><br>${p.c}</div><div><b style="font:400 34px/1.35 Rozha One">Keep it fresh</b><br>${p.k}</div>`)
      + panel(p, k, 'Mukta', d, 756, d);
  },
};
/* ---------- the 10 kg bag: the same front, a wider view of the crop, and a side panel ---------- */
P.bulk = { ...P.cashew, bed: 'cashewwide' }; FC.bulk = FC.cashew; MC.bulk = MC.cashew;
const upright = (h) => `<div style="position:absolute;left:250px;top:930px;transform:translate(-50%,-50%) rotate(-90deg);white-space:nowrap;display:flex;align-items:center;gap:26px">${h}</div>`;
F.side = () => { const [a, c, l] = FC.bulk; return `<body style="background:${a};color:${c};font-family:Archivo;width:500px">` + upright(qm(92, c, 3, l) + '<span style="font:650 92px/1 Archivo;font-stretch:118%;letter-spacing:-2.400px">Pooja Traders</span>'); };
M.side = () => { const [f, d] = MC.bulk; return `<body style="background:${f};color:${d};font-family:Mukta;width:500px"><div style="position:absolute;inset:0;background:${tile('cashew', d)} 0 0/150px;opacity:.10"></div>` + upright(emblem(120, d) + '<span style="font:400 104px/1 Rozha One">Pooja Traders</span>'); };
module.exports = { P, FC, MC };
if (require.main === module) (async () => {
  fs.mkdirSync(OUT, { recursive: true }); const want = process.argv.slice(2), jobs = [];
  for (const [br, T] of [['fourfold', F], ['malnad', M]]) for (const k in P) for (const side of ['front', k === 'bulk' ? 'side' : 'back']) { const n = `${br}_${k}${side === 'back' ? '-back' : side === 'side' ? 'side' : ''}`; if (!want.length || want.includes(k) || want.includes(n)) { weight = k === 'bulk' ? '10 kg' : '250 g'; jobs.push([n, T[side](k)]); } }
  const b = await chromium.launch(); await Promise.all([0, 1, 2].map(async () => {
    const pg = await b.newPage({ viewport: { width: 1000, height: 1420 }, deviceScaleFactor: +process.env.DPR || 2 });
    for (let j; (j = jobs.shift());) {
      const file = path.join(OUT, j[0] + '.html'); fs.writeFileSync(file, `<!DOCTYPE html><meta charset="utf-8">${FONT}<style>*{box-sizing:border-box;margin:0}body{position:relative;width:1000px;height:1420px;overflow:hidden}svg{display:block;margin:auto}</style>${j[1]}`);
      await pg.setViewportSize({ width: j[0].endsWith('side') ? 500 : 1000, height: 1420 }); await pg.goto('file://' + file); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(150);
      const o = await pg.evaluate(() => [...document.querySelectorAll('body>div')].filter((e) => !e.classList.contains('win') && !e.querySelector('svg') && e.scrollWidth > e.clientWidth + 2).map((e) => e.textContent.slice(0, 30) + ' ' + e.scrollWidth + '>' + e.clientWidth)); if (o.length) console.log(j[0], o.join(' | '));
      await pg.screenshot({ path: path.join(OUT, j[0] + '.png') });
      // where the film is clear and where the foil goes, for the 3D pack
      if (!/(-back|side)$/.test(j[0])) for (const m of ['win', 'foil']) { await pg.addStyleTag({ content: `body{background:#000!important}body>div{background:#000!important;color:transparent!important;border-color:transparent!important}body>div *{visibility:hidden!important}body>div.win{background:${m === 'win' ? '#fff' : '#000'}!important;box-shadow:none}body>div.foil{background:${m === 'foil' ? '#fff' : '#000'}!important}` }); await pg.screenshot({ path: path.join(OUT, `${j[0]}_${m}.png`) }); } fs.unlinkSync(file);
    }
  })); await b.close();
})();
