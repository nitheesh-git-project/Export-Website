// Every packet label for both designs, the 10 kg cashew bag and the back of the cashew packet, as flat artwork.
//   node brand/labels/labels.cjs                      (all of them)
//   node brand/labels/labels.cjs fourfold_pepper      (one; or a whole design: fourfold, malnad)
// Needs Playwright. The pictures land in out/, each with a second one, _foil, that shows where the gold foil goes.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const { qm, emblem, veg } = require('./brandart.cjs');
const ART = 'file://' + path.join(__dirname, 'art') + '/', C = (n) => ART + (n.startsWith('../pod/') ? 'pod_' : '') + path.parse(n).name + '.webp', OUT = path.join(__dirname, 'out');
const FONT = '<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Rozha+One&family=Mukta:wght@400;500;600;700&display=block" rel="stylesheet">';
const at = (s, h = '', c = '') => `<div class="${c}" style="position:absolute;${s}">${h}</div>`;
const im = (src, x, y, w, e = '', c = '') => `<img class="${c}" src="${C(src)}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;${e}">`;
const SH = 'filter:drop-shadow(0 6px 5px rgba(0,0,0,.45)) drop-shadow(0 26px 30px rgba(0,0,0,.38));', SL = 'filter:drop-shadow(0 5px 4px rgba(60,40,20,.34)) drop-shadow(0 20px 26px rgba(60,40,20,.22));';
const SD = 'filter:drop-shadow(0 6px 6px rgba(0,0,0,.26)) drop-shadow(0 22px 30px rgba(0,0,0,.24));';
const NAME = {   // every type: words on the pack, weight
  cashew: [['Cashew'], 'Whole nuts', '250 g'], cashewprem: [['Cashew'], 'Premium whole nuts', '250 g'], cashew240: [['Cashew'], 'Jumbo whole nuts', '200 g'], cashewcut: [['Cashew'], 'Splits', '250 g'], cashewbit: [['Cashew'], 'Pieces', '250 g'],
  areca: [['Arecanut'], 'Whole white chali', '250 g'], arecacut: [['Arecanut'], 'Split nuts', '250 g'], redareca: [['Arecanut'], 'Red Rashi and Api', '250 g'], arecadice: [['Arecanut'], 'Diamond cut chips', '250 g'],
  pepper: [['Black', 'pepper'], 'Whole', '100 g'], pepperbold: [['Black', 'pepper'], 'Bold', '100 g'], pepperxb: [['Black', 'pepper'], 'Extra bold', '100 g'], wpepper: [['White', 'pepper'], 'Whole', '100 g'],
  cardamom: [['Cardamom'], 'Green pods, 8 mm bold', '50 g'], card7: [['Cardamom'], 'Green pods, 7 mm', '50 g'], card6: [['Cardamom'], 'Green pods, 6 mm', '50 g'], cardseed: [['Cardamom'], 'Seeds, out of the pod', '50 g'],
  coffee: [['Coffee'], 'Roasted beans', '250 g'], ground: [['Coffee'], 'Filter powder', '250 g'],
};
const CROP = (b) => /^cashew/.test(b) ? 'cashew' : /areca/.test(b) ? 'areca' : /pepper/.test(b) ? 'pepper' : /^card/.test(b) ? 'cardamom' : 'coffee';
const GOLD = '#c89b4a', FOIL = 'linear-gradient(105deg,#b07f35 0%,#e6c885 26%,#c4943f 46%,#efd9a0 64%,#b98534 84%,#dcb970 100%)';
// the plant each crop grows on, repeated like a printed cloth: [picture, width, turn], row by row, half a step across on every other row
const G = {   // each entry: plant, left, top, width, turn, mirrored. Tops are measured on the tall pack; the short pack moves the lower ones up
  fourfold: {
    cashew: [['cashew', 520, 316, 560, 0, 0], ['cashew', -190, 350, 520, 6, 1], ['cashew', 560, 1000, 560, 4, 0], ['cashew', -120, 1010, 480, -6, 1]],
    areca: [['areca', -110, 326, 390, 0, 0], ['areca', 230, 366, 350, 0, 1], ['areca', 520, 326, 380, 0, 0], ['areca', 790, 366, 390, 0, 1], ['areca', -190, 770, 470, 0, 1], ['areca', 720, 790, 470, 0, 0], ['areca', -130, 1290, 440, 0, 0], ['areca', 270, 1350, 440, 0, 1], ['areca', 680, 1290, 440, 0, 1]],
    pepper: [['pepper', 610, 330, 470, 6, 0], ['pepper', -210, 420, 470, -14, 1], ['pepper', -120, 900, 470, 8, 0], ['pepper', 660, 830, 480, -6, 1], ['pepper', 260, 330, 400, 176, 0], ['pepper', -90, 1370, 440, -4, 1], ['pepper', 360, 1400, 420, 4, 0], ['pepper', 720, 1330, 440, 6, 0]],
    cardamom: [['cardamom', 480, 296, 690, 0, 0], ['cardamom', -210, 316, 690, 0, 1], ['cpod', 720, 742, 190, -20, 0], ['cpod', 40, 760, 170, 24, 1], ['cardamom', 600, 1290, 640, 0, 0], ['cardamom', -260, 1330, 640, 0, 1], ['cardamom', 250, 1420, 560, 0, 1]],
    coffee: [['coffee', 700, 300, 400, 14, 0], ['coffee2', -60, 320, 380, -16, 1], ['coffee2', 330, 330, 360, 10, 0], ['coffee', -150, 760, 400, -12, 1], ['coffee2', 760, 980, 400, 10, 0], ['coffee', 60, 1370, 380, 100, 0], ['coffee2', 420, 1420, 380, -20, 1]],
  },
  malnad: {
    cashew: [['cashew', 560, 340, 560, 0, 0], ['cashew', -110, 350, 540, 4, 1], ['cashew', 640, 1180, 520, 6, 0], ['cashew', -160, 1200, 520, -6, 1]],
    areca: [['areca', -130, 392, 420, 0, 0], ['areca', 715, 392, 420, 0, 1], ['areca', 190, 470, 300, 0, 1], ['areca', 520, 470, 300, 0, 0], ['areca', -170, 880, 430, 0, 1], ['areca', 750, 880, 430, 0, 0], ['areca', -90, 1300, 420, 0, 0], ['areca', 290, 1380, 420, 0, 1], ['areca', 660, 1300, 420, 0, 1]],
    pepper: [['pepper', 690, 370, 460, 8, 0], ['pepper', -160, 370, 460, -8, 1], ['pepper', 560, 830, 480, 4, 1], ['pepper', -150, 830, 440, -4, 0], ['pepper', 200, 900, 400, 10, 0], ['pepper', 700, 1290, 460, -6, 0], ['pepper', -110, 1350, 440, 6, 1], ['pepper', 290, 1400, 420, 0, 0]],
    cardamom: [['cardamom', 480, 356, 690, 0, 0], ['cardamom', -190, 356, 690, 0, 1], ['cpod', 800, 730, 190, -20, 0], ['cpod', 14, 730, 190, 20, 1], ['cardamom', 560, 1540, 560, 0, 0], ['cardamom', -120, 1540, 560, 0, 1]],
    coffee: [['coffee', -90, 380, 400, -10, 1], ['coffee', 690, 380, 400, 10, 0], ['coffee2', 330, 400, 360, 4, 0], ['coffee2', -140, 1010, 400, -14, 1], ['coffee2', 750, 1010, 400, 14, 0], ['coffee', 90, 1330, 360, 70, 0], ['coffee', 560, 1330, 360, -70, 1]],
  },
};
const grow = (br, b, H, css, ink = '') => at(`left:0;right:0;top:0;height:${H}px;overflow:hidden;${css}`, G[br][CROP(b)].filter((g) => !(br === 'malnad' && CROP(b) === 'coffee' && g[1] === 330 && g[2] === 400) && !(b === 'ground' && g[1] === 330)).map(([n, x, y, w, t, fl]) => `<img src="${ART}plant_${ink ? 'i_' : ''}${n}.webp" style="position:absolute;left:${x}px;top:${y - (y > 760 ? (1720 - H) * .62 : 0)}px;width:${w}px;transform:rotate(${t}deg) scaleX(${fl ? -1 : 1});filter:drop-shadow(0 6px 9px ${ink ? '#0000' : br === 'malnad' ? '#0009' : '#0000'})">`).join(''));
const M = {   // one colour family per crop, one shade per type
  cashew: ['#7a1722', '#4d0a13', 210], cashewprem: ['#97262a', '#5e1013', 210], cashew240: ['#4e1030', '#2e071b', 210], cashewcut: ['#8c3a4c', '#561d2b', 210], cashewbit: ['#5c2320', '#371110', 210],
  areca: ['#a5431d', '#6b240d', 198], arecacut: ['#bb6420', '#7d3b0c', 198], redareca: ['#7b2616', '#4a1108', 198], arecadice: ['#86571b', '#54330a', 198],
  pepper: ['#1b2a45', '#0c1526', 200], pepperbold: ['#26495a', '#112833', 200], pepperxb: ['#1c1d24', '#0b0c10', 200], wpepper: ['#5a7388', '#33485a', 200],
  cardamom: ['#0f4a34', '#062a1d', 172], card7: ['#2c6234', '#13391b', 172], card6: ['#557230', '#334817', 172], cardseed: ['#173a3a', '#081f20', 172],
  coffee: ['#4a2415', '#22100a', 224], ground: ['#74472a', '#472613', 224],
};
const foilLine = (d, w) => `<path class="foil" d="${d}" fill="none" stroke="url(#g)" stroke-width="${w}"/>`, defs = '<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#b07f35"/><stop offset=".28" stop-color="#ecd295"/><stop offset=".5" stop-color="#c4943f"/><stop offset=".74" stop-color="#f1dca6"/><stop offset="1" stop-color="#b98534"/></linearGradient></defs>';
const lock = (c, y, z) => at(`left:0;right:0;top:${y}px;display:flex;justify-content:center;align-items:center;gap:20px;color:${c}`, `<span class="foil" style="display:block">${emblem(z * 1.35, GOLD)}</span><span style="font:400 ${z}px/1 Rozha One;white-space:nowrap">Pooja Traders</span>`);
const LN = 'opacity:.17;filter:brightness(1.5);-webkit-mask-image:linear-gradient(#0003 0%,#000 30%,#000 55%,#0000 88%);';
const MG = { cashew: 'filter:brightness(1.08) saturate(1.05);opacity:.86;', areca: 'filter:brightness(.68) saturate(.78);opacity:.9;', pepper: 'filter:brightness(.62) saturate(.72);opacity:.9;', cardamom: 'filter:brightness(.62) saturate(.66);opacity:.86;', coffee: 'filter:brightness(1.12) saturate(1);opacity:.88;' };
const malnad = (b, H = 1720) => {
  const [bg, dk, z] = M[b], [nm, sub, wt] = NAME[b], k = CROP(b), s2 = H < 1700, cr = '#fbf0da', dy = (1720 - H) * .62, yn = 452, lh = z * .9;
  const band = `<svg width="1000" height="${H}" style="position:absolute;inset:0">${defs}<path d="M0 ${H - 196}Q500 ${H - 96} 1000 ${H - 196}V${H}H0Z" fill="${bg}"/>${foilLine(`M0 ${H - 196}Q500 ${H - 96} 1000 ${H - 196}`, 8)}${foilLine(`M0 ${H - 178}Q500 ${H - 78} 1000 ${H - 178}`, 2.5)}</svg>`;
  const pic = { cashew: im('tray_s.png', -40, 800 - dy, 1130, SD + 'transform:scaleX(-1) rotate(-4deg);') + band, areca: im('areca_tray.png', 88, 754 - dy, 824, SH), pepper: im('spoon.png', -4, 985 - dy, 790, SH), cardamom: im('card_sack.png', H < 1700 ? -90 : -122, H < 1700 ? 722 : 826, H < 1700 ? 1180 : 1240, 'filter:drop-shadow(0 -6px 34px #0007);-webkit-mask-image:linear-gradient(#000 84%,#000b 90%,#0004 95.5%,#0000 99%);'), coffee: im('coffee_bowl.png', 108, 772 - dy, 784, SH),
    cashewprem: im('cbowl_s.png', 66, 800 - dy, 868, SH), cashew240: im('jumbo_close.png', -200, 706 - dy, 1262, 'filter:drop-shadow(0 -4px 14px rgba(20,4,12,.22));') + band, cashewcut: im('split_tray_s.png', 112, 778 - dy, 776, SH), cashewbit: im('cashewbit_tray_s.png', 88, 754 - dy, 824, SH),
    arecacut: im('arecacut_tray.png', 88, 754 - dy, 824, SH), redareca: im('redareca_tray.png', 88, 754 - dy, 824, SH), arecadice: im('arecadice_tray.png', 88, 754 - dy, 824, SH),
    pepperbold: im('bbowl_g.png', 194, 936 - dy, 612, SH), pepperxb: im('pepperxb_tray.png', 170, 908 - dy, 660, SH), wpepper: im('wbowl_g.png', 196, 934 - dy, 608, SH),
    card7: im('pod_bowl.png', 108, 748 - dy, 784, SH), card6: im('pod_tray.png', 112, 752 - dy, 776, SH), cardseed: im('cardseed_tray.png', 88, 728 - dy, 824, SH) + im('openpod.png', 690, 1240 - dy, 158, SH + 'transform:rotate(38deg);') + im('../pod/02.png', 560, 1450 - dy, 150, SH + 'transform:rotate(-12deg);'),
    ground: im('scoop_g.png', -70, 900 - dy, 1070, SH) }[b];
  const ln = { cashew: ['line_cashew.png', -120, 430], areca: ['line_areca.png', -60, 420], pepper: ['line_pepper.png', 560, 380], cardamom: ['line_cardamom.png', -150, 420], coffee: ['line_coffee.png', -150, 420] }[k];
  return [`background:${bg};color:${cr};font-family:Mukta`, at(`inset:0;background:radial-gradient(75% 34% at 50% 64%,rgba(255,225,180,.20),rgba(0,0,0,0) 75%),linear-gradient(${dk}00 52%,${dk}d0 100%)`)
    + grow('malnad', b, H, MG[k])+ at(`inset:0;background:radial-gradient(58% 13% at 50% 33.5%,${bg}f2 40%,${bg}00 100%),linear-gradient(${dk}00 60%,${dk}b0 100%)`)
    + `<svg width="1000" height="${H}" style="position:absolute;inset:0">${defs}<path d="M0 0H1000V322Q500 436 0 322Z" fill="#fbf0da"/>${foilLine('M0 336Q500 450 1000 336', 8)}${foilLine('M0 354Q500 468 1000 354', 2.5)}</svg>`
    + lock(dk, 250, 66)
    + nm.map((t, i) => at(`left:-60px;right:-60px;top:${yn + i * lh}px;text-align:center;font:400 ${z}px/1 Rozha One;letter-spacing:-.012em;white-space:nowrap`, t)).join('')
    + at(`left:0;right:0;top:${yn + lh * nm.length + (k === 'coffee' ? 6 : z * .16)}px;text-align:center;font:500 54px/1 Mukta;color:#ecd295`, sub) + pic
    + at('left:74px;right:74px;bottom:64px;display:flex;align-items:center;justify-content:space-between', `<span style="font:500 38px/1 Mukta">Net weight <b style="font-weight:700">${wt}</b></span>${veg(40)}`), H];
};
const bag = () => { const H = 2600, y = 640, h = 1400, lh = 1400; return [`background:#2a1710;color:#2b160d;font-family:Mukta`, at(`left:78px;right:78px;top:${y}px;height:${h}px;background:#f5ead4;overflow:hidden`, at('left:22px;right:22px;top:22px;bottom:22px;border:3px solid #c4943f', '', 'foil')
    + im('line_coffee.png', 150, 250, 560, 'opacity:.16;filter:brightness(.55)') + at('left:0;right:0;top:74px;display:flex;flex-direction:column;align-items:center;gap:16px', `<span class="foil">${emblem(104, GOLD)}</span><span style="font:400 62px/1 Rozha One">Pooja Traders</span>`)
    + at('left:-40px;right:-40px;top:322px;text-align:center;font:400 226px/1 Rozha One;letter-spacing:-.012em', 'Coffee') + at('left:0;right:0;top:574px;text-align:center;font:500 47px/1 Mukta;color:#8a5a1c', 'Roasted beans') + im('coffee.jpg', 26, 672, 800, 'mix-blend-mode:multiply;')
    + at('left:66px;right:66px;bottom:62px;display:flex;align-items:center;justify-content:space-between', `<span style="font:500 40px/1 Mukta">Net weight <b style="font-weight:700">250 g</b></span>${veg(40)}`), 'label'), H]; };
// one-colour print: black engraving turned into each pack's own ink
const tint = (hx) => { const n = [1, 3, 5].map((i) => parseInt(hx.slice(i, i + 2), 16) / 255); return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg'><filter id='t' color-interpolation-filters='sRGB'><feColorMatrix values='0 0 0 0 ${n[0]} 0 0 0 0 ${n[1]} 0 0 0 0 ${n[2]} 0 0 0 1 0'/></filter></svg>`)}#t")`; };
const FI = { cashew: [.42, tint('#c96f12')], areca: [.40, tint('#a23a20')], pepper: [.30, tint('#1f1d1c')], cardamom: [.42, tint('#2c6e3c')], coffee: [.38, tint('#5c3220')] };
const F = {
  cashew: ['#c96f12', '#5b2c06', 276], cashewprem: ['#9a4a0c', '#4b2205', 276], cashew240: ['#b28305', '#543c02', 276], cashewcut: ['#d9591a', '#66260a', 276], cashewbit: ['#7f5a22', '#43300f', 276],
  areca: ['#a23a20', '#4a150a', 238], arecacut: ['#c65f42', '#5e2213', 238], redareca: ['#6a1a12', '#3f0d08', 238], arecadice: ['#8f4d43', '#45201a', 238],
  pepper: ['#1f1d1c', '#1f1d1c', 262], pepperbold: ['#3c4f5a', '#1c272e', 262], pepperxb: ['#372a44', '#1f1728', 262], wpepper: ['#83897c', '#33372f', 262],
  cardamom: ['#2c6e3c', '#143d20', 208], card7: ['#578424', '#2b450f', 208], card6: ['#84951a', '#404a08', 208], cardseed: ['#1d3f35', '#10271f', 208],
  coffee: ['#5c3220', '#35190e', 292], ground: ['#96603a', '#49290f', 292],
};
const fourfold = (b, H = 1720) => {
  const [ac, c, z] = F[b], [nm, sub, wt] = NAME[b], k = CROP(b), dy = (1720 - H) * .62, yn = 372, lh = z * .8, ye = yn + lh * nm.length + z * .2;
  const pic = { cashew: im('tray_s.png', -210, 860 - dy, 1160, SL + 'transform:rotate(-4deg);'), areca: im('areca_heap.png', -22, 776 - dy, 1046, '-webkit-mask-image:linear-gradient(#000 86%,#0000 99%)'), pepper: im('pile_g.jpg', H < 1700 ? 190 : 130, H < 1700 ? 865 : 850, H < 1700 ? 640 : 740, 'mix-blend-mode:multiply;'), cardamom: im('card_fx.png', 10, 806 - dy, 980, '-webkit-mask-image:linear-gradient(#0000 1%,#000 6%,#000 93%,#0000 99%)'), coffee: im('coffee_heap.jpg', -28, 800 - dy, 1050, 'mix-blend-mode:multiply;'),
    cashewprem: im('cbowl_s.png', 50, 846 - dy, 900, SL), cashew240: im('jumbo_close.png', -200, 690 - dy, 1262, 'filter:drop-shadow(0 -3px 10px rgba(80,60,30,.14));'), cashewcut: im('split_heap_s.png', -24, 852 - dy, 1048), cashewbit: im('cashewbit_heap_s.png', -22, 800 - dy, 1046),
    arecacut: im('arecacut_heap.png', -22, 776 - dy, 1046), redareca: im('redareca_heap.png', -22, 776 - dy, 1046), arecadice: im('arecadice_heap.png', -22, 790 - dy, 1046),
    pepperbold: im('bbowl_g.png', 186, 946 - dy, 640, SL), pepperxb: im('pepperxb_heap.png', -22, 836 - dy, 1046), wpepper: im('wbowl_g.png', 180, 938 - dy, 650, SL),
    card7: im('pod_heap7.png', -30, 818 - dy, 1060), card6: im('pod_heap6.png', -20, 782 - dy, 1040), cardseed: im('cardseed_heap.png', -52, 760 - dy, 1104) + im('openpod.png', 716, 1240 - dy, 170, SL + 'transform:rotate(38deg);') + im('../pod/02.png', 160, 1356 - dy, 156, SL + 'transform:rotate(-14deg);'),
    ground: im('gpile.jpg', -20, 806 - dy, 1040, 'mix-blend-mode:multiply;') }[b];
  return [`background:#f7f3ea;color:${c};font-family:Archivo`, (process.env.INK ? grow('fourfold', b, H, `opacity:${FI[k][0]};filter:${FI[k][1]}`, 1) : grow('fourfold', b, H, { cashew: 'opacity:.56;filter:brightness(1.22) saturate(1.45)', areca: 'opacity:.52;filter:saturate(.8)', pepper: 'opacity:.42;filter:saturate(.85)', cardamom: 'opacity:.36;filter:saturate(.7)', coffee: 'opacity:.52;filter:brightness(1.22) saturate(1.4)' }[k])) + at(`left:0;right:0;top:322px;height:${ye - 322 + 150}px;background:linear-gradient(#f7f3ea00,#f7f3eab0 30%,#f7f3eae0 78%,#f7f3ea00)`) + pic + at(`left:0;right:0;top:0;height:322px;background:${ac}`)
    + at(`left:64px;right:64px;top:244px;display:flex;align-items:center;gap:16px;color:#fff`, qm(50, '#fff', 3, '#fff') + `<span style="font:600 45px/1 Archivo;font-stretch:112%;letter-spacing:-.015em;white-space:nowrap">Pooja Traders</span>`)
    + nm.map((t, i) => at(`left:${62 - z * .04}px;top:${yn + i * lh}px;font:720 ${z}px/.9 Archivo;font-stretch:80%;letter-spacing:-.035em;white-space:nowrap`, t)).join('')
    + at(`left:64px;right:64px;top:${ye + 14}px;display:flex;justify-content:space-between;align-items:center;border-top:4px solid ${c};padding-top:22px;font:640 48px/1 Archivo;letter-spacing:-.015em`, `<span>${sub}</span><span style="display:flex;gap:22px;align-items:center">${wt}${veg(36)}</span>`), H];
};
// ---------- the 10 kg bag: the same look on a big flat-bottomed bag
const BULK = {
  malnad: () => { const H = 1640, b = 'cashew', [bg, dk] = M[b]; return [`background:${bg};color:#fbf0da;font-family:Mukta`, at(`inset:0;background:radial-gradient(75% 34% at 50% 60%,rgba(255,225,180,.20),rgba(0,0,0,0) 75%),linear-gradient(${dk}00 52%,${dk}d0 100%)`)
    + at('left:0;right:0;top:-120px;height:1760px', grow('malnad', b, 1760, MG.cashew)) + at(`inset:0;background:radial-gradient(58% 13% at 50% 28%,${bg}f2 40%,${bg}00 100%),linear-gradient(${dk}00 60%,${dk}b0 100%)`)
    + `<svg width="1000" height="${H}" style="position:absolute;inset:0">${defs}<path d="M0 0H1000V236Q500 340 0 236Z" fill="#fbf0da"/>${foilLine('M0 250Q500 354 1000 250', 8)}${foilLine('M0 268Q500 372 1000 268', 2.5)}</svg>` + lock(dk, 158, 70)
    + at('left:-60px;right:-60px;top:350px;text-align:center;font:400 214px/1 Rozha One;letter-spacing:-.012em', 'Cashew') + at('left:0;right:0;top:566px;text-align:center;font:500 56px/1 Mukta;color:#ecd295', 'Whole nuts')
    + im('tray_s.png', -40, 660, 1130, SD + 'transform:scaleX(-1) rotate(-4deg);') + `<svg width="1000" height="${H}" style="position:absolute;inset:0">${defs}<path d="M0 1270Q500 1370 1000 1270V${H}H0Z" fill="${bg}"/>${foilLine('M0 1270Q500 1370 1000 1270', 8)}${foilLine('M0 1288Q500 1388 1000 1288', 2.5)}</svg>`
    + at('left:80px;right:80px;top:1392px;display:flex;align-items:center;justify-content:space-between', `<span style="font:500 46px/1 Mukta">Net weight <b style="font-weight:700;font-size:92px;margin-left:14px">10 kg</b></span>${veg(52)}`), H]; },
  fourfold: () => { const H = 1640, b = 'cashew', [ac, c] = F[b]; return [`background:#f7f3ea;color:${c};font-family:Archivo`, at('left:0;right:0;top:-90px;height:1730px', grow('fourfold', b, 1730, 'opacity:.56;filter:brightness(1.22) saturate(1.45)')) + at('left:0;right:0;top:232px;height:480px;background:linear-gradient(#f7f3ea00,#f7f3eab0 30%,#f7f3eae0 78%,#f7f3ea00)')
    + im('tray_s.png', -210, 740, 1160, SL + 'transform:rotate(-4deg);') + at(`left:0;right:0;top:0;height:232px;background:${ac}`) + at(`left:0;right:0;top:1372px;bottom:0;background:${ac}`)
    + at('left:64px;right:64px;top:140px;display:flex;align-items:center;gap:16px;color:#fff', qm(56, '#fff', 3, '#fff') + '<span style="font:600 50px/1 Archivo;font-stretch:112%;letter-spacing:-.015em;white-space:nowrap">Pooja Traders</span>')
    + at('left:52px;top:286px;font:720 286px/.9 Archivo;font-stretch:80%;letter-spacing:-.035em', 'Cashew') + at(`left:64px;right:64px;top:584px;display:flex;justify-content:space-between;align-items:center;border-top:4px solid ${c};padding-top:22px;font:640 52px/1 Archivo;letter-spacing:-.015em`, `<span>Whole nuts</span>${veg(46)}`)
    + at('left:64px;right:64px;top:1414px;display:flex;justify-content:space-between;align-items:baseline;color:#fff;font:600 46px/1 Archivo', '<span>Net weight</span><span style="font:720 104px/1 Archivo;font-stretch:86%;letter-spacing:-.03em">10 kg</span>'), H]; },
};
// ---------- the back of the packet. Blank lines wait for the owner's real details; the barcode and QR box are samples
const blank = (w) => `<i style="display:inline-block;width:${w}px;border-bottom:2px solid;height:22px;opacity:.55"></i>`;
const bars = (w, h, c) => { let x = 0, o = '', n = 7; while (x < w) { n = (n * 73 + 41) % 101; const a = 2 + n % 5, g = 2 + n % 4; o += `<rect x="${x}" width="${Math.min(a, w - x)}" height="${h}"/>`; x += a + g; } return `<svg width="${w}" height="${h}" fill="${c}">${o}</svg>`; };
const panel = (ing, wt, ff, ink, top, bottom) => { const R = (a, b) => `<div style="display:flex;justify-content:space-between;gap:10px;border-bottom:1.5px solid #17100c66;padding:9px 0"><span>${a}</span><b style="font-weight:650;text-align:right">${b}</b></div>`;
  return at(`left:70px;right:70px;top:${top}px;bottom:${bottom}px;background:#fffdf8;color:${ink};border:2px solid ${ink}33;border-radius:14px;padding:26px 28px;font:450 25px/1.32 ${ff};display:grid;grid-template-columns:1.18fr 1fr;gap:0 32px;align-content:space-between`,
    `<div>${R('Ingredients', ing)}${R('Net weight', wt)}${R('Batch no.', blank(130))}${R('Packed on', blank(130))}${R('Best before', blank(130))}${R('MRP, incl. of all taxes', '₹ ' + blank(90))}<div style="display:flex;gap:16px;align-items:center;margin-top:22px"><span style="flex:none;width:48px;height:48px">${veg(48)}</span><span>FSSAI licence no.<br>${blank(200)}</span></div><p style="margin:22px 0 0"><b>Packed and marketed by</b><br>Company name and full address go here</p><p style="margin:16px 0 0"><b>Customer care</b><br>Phone and email go here</p><p style="margin:16px 0 0"><b>Country of origin:</b> ${blank(110)}</p></div>
    <div><div style="border:3px solid ${ink};padding:10px 14px 12px"><b style="font-size:27px">Nutrition, per 100 g</b>${['Energy', 'Protein', 'Carbohydrate', 'of which sugars', 'Total fat', 'Sodium'].map((x) => `<div style="display:flex;justify-content:space-between;border-top:1.5px solid #17100c66;padding:6px 0${x.startsWith('of') ? ';padding-left:16px' : ''}"><span>${x}</span>${blank(56)}</div>`).join('')}</div><div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:44px"><div style="width:146px;height:146px;border:3px dashed ${ink};display:grid;place-items:center;text-align:center;font:600 17px/1.2 ${ff}">QR code:<br>film of<br>this lot</div><div style="text-align:center;font:500 17px/1.4 ${ff}">${bars(190, 116, ink)}<br>Barcode sample</div></div></div>`); };
const TIPS = ['Break one along its natural line. It should snap, and be ivory all the way through.', 'Keep it airtight and cool. Once open, a jar in the fridge keeps it crisp.'];
const two = (l) => `<div><b style="font-weight:700">Check it yourself</b><br>${TIPS[0]}</div><div><b style="font-weight:700">Keep it fresh</b><br>${TIPS[1]}</div>`;
const BACK = {
  malnad: () => { const H = 1720, b = 'cashew', [bg, dk] = M[b]; return [`background:${bg};color:#fbf0da;font-family:Mukta`, at(`inset:0;background:linear-gradient(${dk}00 30%,${dk}b0 100%)`) + grow('malnad', b, H, 'opacity:.34;filter:brightness(.9)')
    + `<svg width="1000" height="${H}" style="position:absolute;inset:0">${defs}<path d="M0 0H1000V322Q500 436 0 322Z" fill="#fbf0da"/>${foilLine('M0 336Q500 450 1000 336', 8)}${foilLine('M0 354Q500 468 1000 354', 2.5)}</svg>` + lock(dk, 250, 66)
    + at('left:0;right:0;top:446px;text-align:center;font:400 104px/1 Rozha One', 'Cashew') + at('left:0;right:0;top:556px;text-align:center;font:500 44px/1 Mukta;color:#ecd295', 'Whole nuts')
    + at('left:80px;right:80px;top:640px;display:grid;grid-template-columns:1fr 1fr;gap:44px;border-top:2.5px solid #ecd295;padding-top:20px;font:500 31px/1.28 Mukta', two()) + panel('Cashew kernels', '250 g', 'Mukta', '#2a1206', 880, 142), H]; },
  fourfold: () => { const H = 1720, b = 'cashew', [ac, c] = F[b]; return [`background:#f7f3ea;color:${c};font-family:Archivo`, grow('fourfold', b, H, 'opacity:.26;filter:brightness(1.22) saturate(1.45)') + at(`left:0;right:0;top:0;height:322px;background:${ac}`)
    + at('left:64px;right:64px;top:244px;display:flex;align-items:center;gap:16px;color:#fff', qm(50, '#fff', 3, '#fff') + '<span style="font:600 45px/1 Archivo;font-stretch:112%;letter-spacing:-.015em;white-space:nowrap">Pooja Traders</span>')
    + at('left:64px;top:380px;font:720 132px/.9 Archivo;font-stretch:80%;letter-spacing:-.035em', 'Cashew') + at('left:70px;top:512px;font:640 44px/1 Archivo;letter-spacing:-.015em', 'Whole nuts')
    + at(`left:70px;right:70px;top:592px;display:grid;grid-template-columns:1fr 1fr;gap:44px;border-top:4px solid ${c};padding-top:22px;font:480 30px/1.34 Archivo`, two()) + panel('Cashew kernels', '250 g', 'Archivo', '#17100c', 850, 142), H]; },
};
(async () => {
  fs.mkdirSync(OUT, { recursive: true }); const want = process.argv.slice(2), jobs = [];
  for (const [br, T] of [['fourfold', fourfold], ['malnad', malnad]]) for (const k of Object.keys(NAME)) { if (!want.length || want.includes(`${br}_${k}`) || want.includes(br)) jobs.push([`${br}_${k}`, T(k)]); }
  for (const [n, f] of [...Object.entries(BULK).map(([k, f]) => [k + '_bulk', f]), ...Object.entries(BACK).map(([k, f]) => [k + '_cashewback', f])]) if (!want.length || want.includes(n)) jobs.push([n, f()]);
  const b = await chromium.launch(); await Promise.all([0, 1, 2].map(async () => {
    const pg = await b.newPage({ deviceScaleFactor: 1.5 });
    for (let j; (j = jobs.shift());) {
      const [n, [st, h, H]] = j, f = path.join(OUT, n + '.html'); fs.writeFileSync(f, `<!DOCTYPE html><meta charset="utf-8">${FONT}<style>*{box-sizing:border-box;margin:0}body{position:relative;width:1000px;height:${H}px;overflow:hidden;${st}}svg{display:block}</style>${h}`);
      await pg.setViewportSize({ width: 1000, height: H }); await pg.goto('file://' + f); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(150);
      const o = await pg.evaluate(() => [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src)); if (o.length) console.log(n, 'missing', o.join());
      await pg.screenshot({ path: path.join(OUT, n + '.png') });
      await pg.addStyleTag({ content: 'body{background:#000!important}*{visibility:hidden!important}.foil,.foil *,path.foil{visibility:visible!important}' }); await pg.screenshot({ path: path.join(OUT, n + '_foil.png') });
    }
  })); await b.close();
})();
