const {chromium}=require('playwright');const fs=require('fs');const K=require('./brandart.cjs');const {A,qm,emblem,PL,tile,veg,bars,ico,leaf,ball,palm}=K;
const FONT='<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Rozha+One&family=Mukta:wght@400;500;600;700;800&display=block" rel="stylesheet">';
const at=(s,h='',c='')=>`<div class="${c}" style="position:absolute;${s}">${h}</div>`;
const pic=(k,s)=>`<img src="${A+k}_w.webp" style="position:absolute;${s}">`;
// the crop in a full heap: centred on x, standing on y
const heap=(k,x,y,w,b=1)=>`<img src="${A+(k=='ground'?'ground_w':'heap_'+k)}.webp" style="position:absolute;left:${x-w/2}px;bottom:calc(100% - ${y}px);width:${w}px;filter:brightness(${b}) drop-shadow(0 14px 16px rgba(20,6,2,.30))">`;
// what each packet says. Origins, grades and tips match the website copy.
const P={
 areca:{n:'Arecanut',s:'Whole, white chali',o:'Coastal Karnataka and Malnad',g:'White chali',f:'Whole nut',i:0,c:'Cut one across the middle. Look for white flesh, sharp brown veins and no dark ring.',k:'Keep it dry, with a little air around it. Close the zip after every use.',ing:'Arecanut',cut:'areca'},
 pepper:{n:'Black pepper',s:'Whole peppercorns',o:'Kerala and Coorg',g:'Bold, sun-dried',f:'Whole',i:1,c:'Crush one between two spoons. The smell should reach you at once.',k:'Keep it whole, sealed and out of the light. Grind only what you need.',ing:'Black pepper',cut:'pepper'},
 coffee:{n:'Coffee',s:'Roasted beans',o:'Coorg and Chikkamagaluru',g:'Even roast',f:'Whole bean',i:2,c:'Snap a bean between two fingers. The inside should match the outside.',k:'Seal it after every use and keep it away from heat. Grind just before you brew.',ing:'Roasted coffee beans',cut:'coffee'},
 cashew:{n:'Cashew',s:'Whole kernels, W320',o:'Coastal Karnataka and Kerala',g:'W320',f:'Whole kernel',i:3,c:'Break one along its natural line. It should snap, and be ivory all the way through.',k:'Keep it airtight and cool. Once open, a jar in the fridge keeps it crisp.',ing:'Cashew kernels',cut:'cashew'},
 cardamom:{n:'Cardamom',s:'Whole green pods',o:'Idukki, Wayanad and Coorg',g:'Bold, 6 mm and up',f:'Whole pod',i:4,c:'Open one pod. The seeds should be dark, a little sticky and packed tight against each other.',k:'Keep the pods whole, sealed and out of the light. Open them only when you cook.',ing:'Green cardamom',cut:'cardamom'},
 arecacut:{b:'areca',n:'Arecanut',s:'Split nuts, ready to use',g:'White chali',f:'Split',ing:'Arecanut',cut:'arecacut',c:'Look at the cut face. The flesh should be white, with sharp brown veins and no dark ring.'},
 wpepper:{b:'pepper',n:'White pepper',s:'Whole peppercorns',g:'Washed, dried',f:'Whole',ing:'White pepper',cut:'wpepper',c:'Bite one gently. It should be clean, dry and hot, with no musty smell.'},
 ground:{b:'coffee',n:'Coffee',s:'Filter powder',g:'Even roast',f:'Ground',ing:'Roasted and ground coffee',cut:'ground',c:'Smell it as you open the zip, then brew one cup in a South Indian filter.',k:'Seal it after every use and finish it while it still smells fresh.'},
 cashew240:{b:'cashew',s:'Whole kernels, W240',g:'W240'},
 cardseed:{b:'cardamom',n:'Cardamom',s:'Seeds, taken out of the pod',g:'Dark, sound',f:'Seeds',ing:'Cardamom seeds',cut:'cardseed',c:'Bite one seed. It should be cool, sweet and strong at once, with no dusty taste.',k:'Seal it after every use. Seeds lose their smell faster than whole pods.'},
 cashewcut:{b:'cashew',n:'Cashew',s:'Splits, for cooking and sweets',g:'Splits',f:'Split kernel',ing:'Cashew kernels',cut:'cashewcut',c:'Break a piece. It should snap, and be the same ivory inside and out.'}};
for(const k in P)if(P[k].b)P[k]={...P[P[k].b],...P[k]};
const W1={areca:470,pepper:470,coffee:430,cashew:600,cashew240:640,arecacut:470,wpepper:440,ground:640,cashewcut:600};
/* ---------- Fourfold ---------- */
const INK='#f7efe4';
const FC={areca:['#b93a1a','#f6b48c','#2a0d05'],pepper:['#20302e','#c3d2c4','#0d1716'],coffee:['#5a2119','#ee9a55','#260a06'],cashew:['#eeb02b','#8c2f16','#3b1508'],
 arecacut:['#f6b48c','#b93a1a','#2a0d05'],wpepper:['#c3d2c4','#20302e','#0d1716'],ground:['#ee9a55','#5a2119','#260a06'],cashewcut:['#8c2f16','#eeb02b','#3b1508'],cardamom:['#c6d25c','#2d4a22','#16260f'],cardseed:['#2d4a22','#c6d25c','#16260f'],cashew240:['#eeb02b','#8c2f16','#3b1508']};
const fi=k=>({cashew:'#3b1508',cashew240:'#3b1508',arecacut:'#3a1206',wpepper:'#14211f',ground:'#33100a',cardamom:'#1b2e13'}[k]||INK);
const disc=(i,r,y,c)=>{const L=i==0||i==3,x=L?1000-r:0,T=i<2;const d=[`M0 ${r}A${r} ${r} 0 0 1 ${r} 0V${r}Z`,`M0 0H${r}A${r} ${r} 0 0 1 0 ${r}Z`,`M${r} 0A${r} ${r} 0 0 1 0 ${r}V0Z`,`M${r} ${r}H0A${r} ${r} 0 0 1 ${r} 0Z`];
 const e=[`M0 ${r}A${r} ${r} 0 0 1 ${r} 0V${r}Z`,`M0 0H${r}A${r} ${r} 0 0 1 0 ${r}Z`,`M${r} 0A${r} ${r} 0 0 1 0 ${r}V0Z`,`M${r} ${r}H0A${r} ${r} 0 0 1 ${r} 0Z`];return `<svg width="${r}" height="${r}" style="position:absolute;left:${x}px;top:${y}px"><path d="${e[i]}" fill="${c}"/></svg>`};
const round=(c)=>`<svg width="960" height="750" viewBox="0 0 960 750" style="position:absolute;left:20px;top:290px"><ellipse cx="480" cy="380" rx="462" ry="362" fill="${c}"/></svg>`;
const cells=(a,c,top,sz=25)=>at(`left:80px;right:80px;top:${top}px;display:grid;grid-template-columns:1.42fr .92fr 1fr;border-top:3px solid ${c};color:${c}`,a.map(([l,v],i)=>`<div style="padding:14px ${i<a.length-1?18:0}px 0 ${i?20:0}px;${i?`border-left:3px solid ${c}`:''};min-height:112px;font:500 ${sz}px/1.18 Archivo"><span style="opacity:.78;font-weight:400">${l}</span><br><b style="font-weight:650">${v}</b></div>`).join(''));
const seal=(c,bg,words='Press to close')=>at(`left:0;right:0;top:0;height:86px;background:${bg}`)+at(`left:44px;top:92px;font:500 20px Archivo;color:${c};opacity:.85`,'Tear here')+at(`left:0;right:0;top:104px;height:0;border-top:3px dashed ${c};opacity:.45;margin:0 40px 0 150px`);
const F={
 front(k){const p=P[k],[a,b,d]=FC[k],c=fi(k),r=730,y=290;
  const lg=p.n.length>9;
  return `<body style="background:${a};color:${c};font-family:Archivo">`+seal(c,d)
  +(p.i===4?round(b):disc(p.i,r,y,b)).replace(`width="${r}" height="${r}"`,`width="960" height="750" viewBox="0 0 ${r} ${r}" preserveAspectRatio="none"`).replace(/left:\d+px/,`left:${p.i==0||p.i==3?40:0}px`)
  +at(`left:76px;top:206px;display:flex;align-items:center;gap:20px`,qm(66,c,p.i,b==='#f6b48c'||b==='#c3d2c4'||b==='#ee9a55'?b:(b))+`<span style="font:650 56px/1 Archivo;font-stretch:122%;letter-spacing:-1.500px;color:${c};white-space:nowrap">Pooja Traders</span>`)
  +at(`right:80px;top:209px;text-align:right;font:550 27px/1.15 Archivo;color:${c}`,'Packed at<br>the source')
  +heap(k,500,p.i===4?1006:1046,({ground:860,arecacut:850,cashew240:890,cardamom:740,cardseed:790})[k]||940,{pepper:1.3,coffee:1.12}[k])
  +at(`left:74px;right:60px;top:1052px;font:600 ${lg?120:134}px/1 Archivo;font-stretch:${lg?88:104}%;letter-spacing:-4px;white-space:nowrap`,p.n)
  +at(`left:80px;top:${1183}px;font:500 39px/1 Archivo`,p.s)
  +at(`right:80px;top:1171px`,veg(42))
  +cells([['Grown in',p.o],['Grade',p.g],['Net quantity','<span style="font-size:44px;line-height:1;letter-spacing:-1px">250 g</span>']],c,1232,28)
 },
 back(k){const p=P[k],[a,b,d]=FC[k],c=fi(k);
  return `<body style="background:${a};color:${c};font-family:Archivo">`+seal(c,d)
  +at('left:80px;top:206px;display:flex;align-items:center;gap:14px',qm(44,c,p.i,b,'foil')+'<span style="font:650 38px/1 Archivo;font-stretch:122%;white-space:nowrap">Pooja Traders</span>')
  +at('right:80px;top:216px;font:500 24px/1 Archivo',p.n+(p.f?', '+p.f.toLowerCase():''))
  +at('left:78px;right:80px;top:290px;font:600 58px/1.03 Archivo;font-stretch:104%;letter-spacing:-1.500px','Open it up.<br>Check it yourself.')
  +at('left:80px;width:530px;top:430px;font:450 28px/1.32 Archivo',p.c)
  +pic(p.cut,`right:90px;top:${k.startsWith('cashew')||k=='ground'?430:400}px;width:${k.startsWith('cashew')||k=='ground'?220:170}px;filter:drop-shadow(0 10px 10px rgba(20,6,2,.35))`)
  +at(`left:80px;right:80px;top:590px;display:grid;grid-template-columns:1fr 1fr;gap:26px;border-top:3px solid ${c};padding-top:14px;font:450 23px/1.3 Archivo`,`<div><b>Keep it fresh</b><br>${p.k}</div><div><b>Grown in</b><br>${p.o}, India. Packed at the source, from small packets to trade sacks.</div>`)
  +panel(p,k,'Archivo','#17100c',752)
 },
 bulk(){const c='#20302e',b='#c3d2c4';return `<body style="background:${c};color:${INK};font-family:Archivo">`
  +`<svg width="1000" height="1000" viewBox="0 0 40 40" style="position:absolute;left:0;top:-90px;transform:scale(1.18)">${K.LEAF.map((d,i)=>`<path d="${d}" fill="${['#b93a1a',b,'#ee9a55','#eeb02b'][i]}"/>`).join('')}</svg>`
  +heap('pepper',500,1000,800,1.4)
  +at('left:0;right:0;top:985px;bottom:0;background:'+c)
  +at('left:70px;top:1010px;white-space:nowrap;font:650 104px/1 Archivo;font-stretch:122%;letter-spacing:-4px','Pooja Traders','foil')
  +at(`left:74px;right:74px;top:1128px;border-top:4px solid ${INK};padding-top:20px;display:flex;justify-content:space-between;align-items:flex-start`,`<div style="font:600 60px/1.05 Archivo">Black pepper<div style="font:500 36px/1.3 Archivo;margin-top:8px">Whole peppercorns<br>Kerala and Coorg</div></div><div style="text-align:right;font:650 128px/.9 Archivo;letter-spacing:-5px">10 kg<div style="font:450 28px/1 Archivo;letter-spacing:0;margin-top:16px">Net quantity</div></div>`)
 },
 bulkside(){const c='#20302e';return `<body style="background:${c};color:${INK};font-family:Archivo;width:500px">`
  +at('left:0;width:500px;top:200px;text-align:center',qm(150,INK))
  +at('left:250px;top:835px;white-space:nowrap;transform:translate(-50%,-50%) rotate(-90deg);font:650 92px/1.24 Archivo;font-stretch:118%;letter-spacing:-3px','Pooja<br>Traders')
  +at('left:70px;right:70px;top:1110px;border-top:4px solid;padding-top:18px;font:500 27px/1.4 Archivo','Grade: Bold, sun-dried<br>Lot no.<br>Packed on<br>Product of India')
 },
 sack(){const c='#1f1410',r='#b32a17';return `<body style="color:${c};font-family:Archivo">`
  +at(`left:0;right:0;top:172px;height:26px;background:${r}`)+at(`left:0;right:0;top:208px;height:9px;background:${r}`)
  +at('left:0;right:0;top:262px;text-align:center',qm(300,r))
  +at('left:0;right:0;top:592px;text-align:center;white-space:nowrap;font:750 104px/1 Archivo;font-stretch:118%;letter-spacing:-3px','Pooja Traders')
  +at(`left:120px;right:120px;top:744px;background:${c};height:140px`)+at('left:120px;right:120px;top:764px;text-align:center;color:#d8b888;font:700 98px/1 Archivo;font-stretch:96%','Black pepper')
  +at(`left:120px;right:120px;top:914px;display:grid;grid-template-columns:1fr 1fr;font:650 40px/1.36 Archivo`,'<div>Grade: Bold<br>Origin: Kerala<br>Lot no.</div><div style="text-align:right;font:800 128px/1 Archivo;letter-spacing:-4px">50 kg<div style="font:600 34px/1 Archivo;letter-spacing:0;margin-top:14px">Net weight</div></div>')
  +at(`left:120px;right:120px;top:1122px;border-top:9px solid ${c};padding-top:22px;display:flex;justify-content:space-between;align-items:center;font:750 50px/1 Archivo`,`Product of India<span style="display:flex;gap:22px">${['dry','hook','up'].map(i=>`<i style="width:66px;height:66px">${ico[i](c)}</i>`).join('')}</span>`)
  +at(`left:0;right:0;top:1262px;height:9px;background:${r}`)+at(`left:0;right:0;top:1281px;height:26px;background:${r}`)
 }};
/* the legal panel. Blank lines wait for the owner's real details. */
const blank=w=>`<i style="display:inline-block;width:${w}px;border-bottom:2px solid;height:22px;opacity:.55"></i>`;
function panel(p,k,ff,ink,top,line='#17100c'){const areca=p.ing=='Arecanut';const R=(a,b)=>`<div style="display:flex;justify-content:space-between;gap:10px;border-bottom:1.500px solid ${line}66;padding:6px 0"><span>${a}</span><b style="font-weight:650;text-align:right">${b}</b></div>`;
 return at(`left:60px;right:60px;top:${top}px;height:${1352-top}px;background:#fbf7ef;color:${ink};border-radius:14px;padding:22px 26px;font:450 22.500px/1.3 ${ff};display:grid;grid-template-columns:1.18fr 1fr;gap:0 30px;align-content:start`,
 `<div>${R('Ingredients',p.ing)}${R('Net quantity','250 g')}${R('Batch no.',blank(130))}${R('Packed on',blank(130))}${R('Best before',blank(130))}${R('MRP, incl. of all taxes','₹ '+blank(100))}
 <div style="display:flex;gap:16px;align-items:center;margin-top:14px"><span style="flex:none;width:44px;height:44px">${veg(44)}</span><span>FSSAI licence no.<br>${blank(200)}</span></div>
 <p style="margin:14px 0 0"><b>Packed and marketed by</b><br>Company name and full address go here</p><p style="margin:10px 0 0"><b>Customer care</b><br>Phone and email go here</p><p style="margin:10px 0 0"><b>Country of origin:</b> India</p></div>
 <div>${areca?`<div style="border:4px solid ${ink};padding:14px 16px;font:750 34px/1.18 ${ff};text-align:center;padding:26px 16px">Chewing of supari is injurious to health</div>`:`<div style="border:3px solid ${ink};padding:8px 12px 10px"><b style="font-size:25px">Nutrition, per 100 g</b>${['Energy','Protein','Carbohydrate','of which sugars','Total fat','Sodium'].map(x=>`<div style="display:flex;justify-content:space-between;border-top:1.500px solid ${line}66;padding:4px 0${x.startsWith('of')?';padding-left:16px':''}"><span>${x}</span>${blank(56)}</div>`).join('')}</div>`}
 <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:26px"><div style="width:140px;height:140px;border:3px dashed ${ink};display:grid;place-items:center;text-align:center;font:600 16px/1.2 ${ff}">QR code:<br>film of<br>this lot</div><div style="text-align:center;font:500 16px/1.4 ${ff}">${bars(190,112,ink)}<br>Barcode sample</div></div></div>`)}
/* ---------- Malnad & Coast ---------- */
const CR='#f6efd9',GO='#e6b64c';
// field, sky, sun, far hill, mid hill, near ground, leaf, vein, name colour
const MC={areca:['#9c3a1c','#f6d9a0','#d9562b','#d98b57','#a9532f','#5b2413','#2f6b46','#a9c98a'],pepper:['#12403c','#f3e2b4','#e2952c','#8fb39a','#3f7d68','#0d2f2c','#2c6e45','#b4cf92'],coffee:['#54202c','#f7d5b0','#c93a2a','#c98b83','#8b4650','#34111a','#2b6844','#a8c98c'],cashew:['#cf8a14','#bfe0d8','#f7efd2','#6fae9f','#2f7a72','#12403c','#2f6f47','#b9d394'],
 arecacut:['#d9743c','#f8e6bd','#a83a1a','#e0a372','#b3623a','#5b2413','#2f6b46','#a9c98a'],wpepper:['#7fa596','#f7ecc9','#d98a28','#a9c4ae','#4f8a74','#12403c','#2c6e45','#b4cf92'],ground:['#8c3f34','#f5dcb8','#d9562b','#cf9a86','#9a5a50','#34111a','#2b6844','#a8c98c'],cashew240:['#cf8a14','#bfe0d8','#f7efd2','#6fae9f','#2f7a72','#12403c','#2f6f47','#b9d394'],cardamom:['#6f8a1f','#f6ebbf','#e08a2c','#b7c98a','#7a9a48','#22401c','#3f8a3c','#cfe39c'],cardseed:['#b9c255','#f6ebbf','#c9561f','#c9d59a','#86a552','#22401c','#3f8a3c','#cfe39c'],cashewcut:['#1f6b64','#f7dc9e','#d9562b','#8fbfae','#cf8a14','#12403c','#2f6f47','#b9d394']};
const scene=(k,w,h)=>{const [f,sky,sun,h1,h2,h3,g,v]=MC[k],b=P[k].b||k;const X=w,Y=h;return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block"><rect width="${w}" height="${h}" fill="${sky}"/>${Array.from({length:24},(_,i)=>`<path d="M${w/2} ${h*.5}L${w/2+900*Math.cos((i*15-1.900)*.01745)} ${h*.5+900*Math.sin((i*15-1.900)*.01745)}L${w/2+900*Math.cos((i*15+1.900)*.01745)} ${h*.5+900*Math.sin((i*15+1.900)*.01745)}Z" fill="${sun}" opacity=".22"/>`).join('')}<circle cx="${w/2}" cy="${h*.5}" r="${h*.33}" fill="${sun}"/>
 <path d="M0 ${h*.62}Q${w*.12} ${h*.40} ${w*.22} ${h*.5}T${w*.4} ${h*.52}Q${w*.55} ${h*.36} ${w*.68} ${h*.5}T${w} ${h*.42}V${h}H0Z" fill="${h1}"/><path d="M0 ${h*.7}Q${w*.18} ${h*.56} ${w*.34} ${h*.66}T${w*.7} ${h*.64}T${w} ${h*.6}V${h}H0Z" fill="${h2}"/><path d="M0 ${h*.8}Q${w*.25} ${h*.72} ${w*.5} ${h*.78}T${w} ${h*.76}V${h}H0Z" fill="${h3}"/>
 <g fill="none" stroke="${sky}" stroke-width="4" stroke-linecap="round" opacity=".55">${[.86,.92,.98].map((t,i)=>`<path d="M${w*.05+i*18} ${h*t}q20-11 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/>`).join('')}</g>
 <g transform="translate(-8 ${h-560*h/560}) scale(${h/560})">${PL[b](g,v)}</g><g transform="translate(${w+8} ${h-560*h/560}) scale(${-h/560} ${h/560})">${PL[b](g,v)}</g></svg>`};
const arch=(l,t,w,h,r,s)=>`left:${l}px;top:${t}px;width:${w}px;height:${h}px;border-radius:${r}px ${r}px 18px 18px;${s}`;
const mseal=k=>{const [f,,,,,d]=MC[k];return at(`left:0;right:0;top:0;height:86px;background:${d}`)+at(`left:0;right:0;top:86px;height:7px;background:${GO}`,'','foil')+at(`left:44px;top:103px;font:600 20px Mukta;color:${CR}`,'Tear here')};
const M={
 front(k){const p=P[k],[f,sky,sun,h1,h2,d]=MC[k],lg=p.n.length>9;
  return `<body style="background:${f};color:${CR};font-family:Mukta"><div style="position:absolute;inset:0;background:${tile(p.b||k,CR)} 0 0/150px;opacity:.17"></div>`+mseal(k)
  +at(arch(86,196,828,1150,414,`background:${GO}`),'','foil')+at(arch(95,205,810,1132,405,`background:${d}`))+at(arch(107,217,786,1108,393,`background:${CR};overflow:hidden`),
    at('left:0;top:262px',scene(k,786,500)))
  +at('left:0;right:0;top:246px;text-align:center',emblem(116,d))
  +at(`left:0;right:0;top:374px;text-align:center;font:400 66px/1 Rozha One;color:${d}`,'Pooja Traders')
  +at(`left:0;right:0;top:437px;text-align:center;font:700 31px/1 Mukta;color:${d}`,'From the hills and the shore')
  +at(arch(107,217,786,752,393,'overflow:hidden'),at('left:-107px;top:-217px;width:1000px;height:1000px',heap(k,500,972,({ground:640,arecacut:570,cashew240:590,cardamom:620,cardseed:640})[k]||700)))
  // ribbon with the crop's name
  +at('left:0;top:948px',`<svg width="1000" height="200" viewBox="0 0 1000 200"><path d="M30 44H150V184H30L64 114Z" fill="${d}"/><path d="M970 44H850V184H970L936 114Z" fill="${d}"/><path d="M96 160H150V184Z" fill="#000" opacity=".5"/><path d="M904 160H850V184Z" fill="#000" opacity=".5"/><rect x="96" y="14" width="808" height="146" fill="${f}"/><g class="foil"><rect x="96" y="24" width="808" height="4" fill="${GO}"/><rect x="96" y="146" width="808" height="4" fill="${GO}"/></g></svg>`)
  +at(`left:96px;right:96px;top:${lg?984:978}px;text-align:center;font:400 ${lg?108:122}px/1 Rozha One;color:${{cashew:d,cashew240:d,wpepper:d,cardseed:d}[k]||CR}`,p.n)
  +at(`left:0;right:0;top:1119px;text-align:center;color:${d};font:700 44px/1.1 Mukta`,p.s)
  +at(`left:136px;right:136px;top:1180px;border-top:3px solid ${d};display:grid;grid-template-columns:1.42fr .86fr .98fr;color:${d};font:500 29px/1.1 Mukta;padding-top:12px`,[['Grown in',p.o],['Grade',p.g],['Net quantity','<span style="font:400 54px/1 Rozha One">250 g</span>']].map(([a,b],i)=>`<div style="padding:0 ${i<2?14:0}px 0 ${i?16:0}px;${i?`border-left:3px solid ${d}`:''};min-height:100px">${a}<br><b style="font-weight:700">${b}</b></div>`).join(''))
  +at('right:140px;top:1122px',veg(42))
 },
 back(k){const p=P[k],[f,sky,sun,h1,h2,d]=MC[k];
  return `<body style="background:${f};color:${CR};font-family:Mukta"><div style="position:absolute;inset:0;background:${tile(p.b||k,CR)} 0 0/150px;opacity:.17"></div>`+mseal(k)
  +at(`left:60px;right:60px;top:196px;height:540px;background:${CR};border-radius:14px;overflow:hidden;box-shadow:0 0 0 5px ${GO}`,at('left:0;bottom:0;transform:scale(1.12);transform-origin:0 100%',scene(k,786,190)),'')
  +at('left:100px;top:222px',emblem(92,d))
  +at(`left:200px;top:238px;font:400 48px/1 Rozha One;color:${d}`,`Pooja Traders<div style="font:600 23px/1.5 Mukta">${p.n}, ${p.s.toLowerCase().replace(/w(\d)/,'W$1')}</div>`)
  +at(`left:100px;right:100px;top:334px;color:${d};display:grid;grid-template-columns:1.15fr 1fr;gap:34px;font:500 24px/1.3 Mukta`,`<div><b style="font:400 40px/1.1 Rozha One">Try it, then trust it</b><br>${p.c}</div><div><b style="font:400 30px/1.35 Rozha One">Keep it fresh</b><br>${p.k}</div>`)
  +panel(p,k,'Mukta',d,756,d)
 },
 bulk(){const k='coffee',[f,sky,sun,h1,h2,d]=MC[k];return `<body style="background:#e3a527;color:${d};font-family:Mukta"><div style="position:absolute;inset:0;background:${tile('coffee',d)} 0 0/160px;opacity:.2"></div>`
  +at(arch(66,120,868,1010,434,`background:${d}`))+at(arch(80,134,840,982,420,`background:${CR};overflow:hidden`),at('left:0;top:360px;transform:scale(1.07);transform-origin:0 0',scene(k,786,560)))
  +at('left:0;right:0;top:172px;text-align:center',emblem(150,d))+at(`left:0;right:0;top:338px;text-align:center;font:400 106px/1 Rozha One`,'Pooja Traders')
  +at('left:0;right:0;top:445px;text-align:center;font:600 34px/1 Mukta','From the hills and the shore')
  +heap(k,500,1000,700)
  +at(`left:0;right:0;top:1010px;height:290px;background:${f}`)+at(`left:0;right:0;top:1022px;height:5px;background:${GO}`)+at(`left:0;right:0;top:1283px;height:5px;background:${GO}`)
  +at(`left:76px;right:76px;top:1050px;color:${CR};display:flex;justify-content:space-between;align-items:center`,`<div style="font:400 112px/1 Rozha One">Coffee<div style="font:600 36px/1.25 Mukta;margin-top:8px">Roasted beans<br>Coorg and Chikkamagaluru</div></div><div style="text-align:right;font:400 148px/.9 Rozha One">10 kg<div style="font:600 32px/1 Mukta;margin-top:18px">Net quantity</div></div>`)
 },
 bulkside(){const [f,,,,,d]=MC.coffee;return `<body style="background:#e3a527;color:${d};font-family:Mukta;width:500px"><div style="position:absolute;inset:0;width:500px;background:${tile('coffee',d)} 0 0/160px;opacity:.2"></div>`
  +at('left:0;width:500px;top:190px;text-align:center',emblem(190,d,CR))+at('left:250px;top:770px;white-space:nowrap;transform:translate(-50%,-50%) rotate(-90deg);font:400 100px/1.2 Rozha One','Pooja<br>Traders')
  +at(`left:0;width:500px;top:1010px;height:290px;background:${f};color:${CR};padding:30px 60px;font:600 31px/1.45 Mukta`,'Even roast, whole bean<br>Lot no.<br>Packed on<br>Product of India')
 },
 sack(){const d='#12403c',r='#8f2f17';return `<body style="color:${d};font-family:Mukta">`
  +[60,84,900,924].map((x,i)=>at(`left:${x}px;top:0;bottom:0;width:${i==0||i==3?14:9}px;background:${i%3?r:d}`)).join('')
  +at('left:0;right:0;top:200px;text-align:center',emblem(320,d))
  +at('left:0;right:0;top:540px;text-align:center;font:400 112px/1 Rozha One','Pooja Traders')
  +at(`left:150px;right:150px;top:676px;height:70px;background:${tile('areca',r)} 50% 0/140px`)
  +at(`left:0;right:0;top:778px;text-align:center;color:${r};font:400 150px/1 Rozha One`,'Arecanut')
  +at(`left:150px;right:150px;top:950px;border-top:8px solid ${d};padding-top:18px;display:grid;grid-template-columns:1fr 1fr;font:700 40px/1.32 Mukta`,`<div>White chali, whole<br>Coastal Karnataka<br>Lot no.</div><div style="text-align:right;font:400 136px/1 Rozha One">65 kg<div style="font:700 34px/1 Mukta;margin-top:10px">Net weight</div></div>`)
  +at(`left:150px;right:150px;top:1176px;border-top:8px solid ${d};padding-top:20px;display:flex;justify-content:space-between;align-items:center;font:800 50px/1 Mukta`,`Product of India<span style="display:flex;gap:20px">${['dry','hook','sun'].map(i=>`<i style="width:64px;height:64px">${ico[i](d)}</i>`).join('')}</span>`)
 }};
const S={fourfold:F,malnad:M};
const MASK='<style>body,body *{background-image:none!important;color:#000!important;border-color:#000!important;box-shadow:none!important;fill:#000;stroke:#000;filter:none!important}svg *{fill:#000!important;stroke:#000!important}img{filter:brightness(0)!important}.foil,.foil *{color:#fff!important}div.foil:empty{background:#fff!important}svg.foil *,g.foil *,.foil svg *{fill:#fff!important}</style>';
module.exports={P,FC,MC,GO,CR,INK,scene,FONT,S};
if(require.main===module)(async()=>{fs.mkdirSync(__dirname+'/out',{recursive:true});const px=process.env.HTTPS_PROXY||process.env.https_proxy;const b=await chromium.launch(px?{proxy:{server:px}}:{});const only=process.argv.slice(2);
 const jobs=[];for(const br in S){for(const k in P){jobs.push([br,k,()=>S[br].front(k),1]);jobs.push([br,k+'-back',()=>S[br].back(k),0])}for(const x of['bulk','bulkside','sack'])jobs.push([br,x,S[br][x],0])}
 const L=jobs.filter(([a,k])=>!only.length||only.some(o=>(a+'_'+k).startsWith(o)));
 const run=async(q)=>{const p=await b.newPage({viewport:{width:1000,height:1420},deviceScaleFactor:2});p.on('requestfailed',r=>console.log('fail',r.url().slice(0,90)));
  while(q.length){const [br,k,fn,m]=q.shift(),t=k=='sack',w=k=='bulkside'?500:1000,file=`${__dirname}/l_${br}_${k}.html`;await p.setViewportSize({width:w,height:1420});
   for(const mask of m?[0,1]:[0]){fs.writeFileSync(file,`<!doctype html><meta charset=utf8>${FONT}<style>*{box-sizing:border-box}i{font-style:normal}body{margin:0;width:${w}px;height:1420px;position:relative;overflow:hidden;-webkit-font-smoothing:antialiased}</style>${fn()}${mask?MASK:''}`);
    await p.goto('file://'+file);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(120);
    if(mask)await p.evaluate(()=>{for(const e of document.querySelectorAll('body,body *')){if(e.closest('.foil'))continue;const c=getComputedStyle(e).backgroundColor;if(c!='rgba(0, 0, 0, 0)')e.style.setProperty('background-color','#000','important')}});if(!mask){const o=await p.evaluate(()=>[...document.querySelectorAll('div')].filter(e=>e.scrollWidth>e.clientWidth+2&&e.clientWidth>40&&getComputedStyle(e).display!='inline'&&!e.querySelector('svg')).map(e=>e.textContent.slice(0,30)+' '+e.scrollWidth+'>'+e.clientWidth).slice(0,4));if(o.length)console.log(br,k,o.join(' | '))}
    await p.screenshot({path:`${__dirname}/out/${br}_${k}${mask?'_foil':''}.png`,omitBackground:t})}
   fs.unlinkSync(file)}};
 const q=L.slice();await Promise.all([run(q),run(q),run(q)]);await b.close();console.log(L.length,'labels')})();
