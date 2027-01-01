// Everything the owner edits lives here: contact details, prices, terms, products, questions and policies.

import { readFileSync } from 'node:fs';
const sheet = JSON.parse(readFileSync(new URL('prices.json', import.meta.url), 'utf8'));
export const pricesUpdated = sheet.updated;

// While this is true the site shows short notes about what is still missing (terms to confirm, empty details).
// Set it to false once everything below is real.
export const draft = true;

export const siteUrl = ''; // e.g. https://www.example.com  (needed for the sitemap and the picture shown when a link is shared)
export const analytics = ''; // Google Analytics ID, e.g. G-XXXXXXX. Leave empty for no tracking.

export const contact = {
  whatsapp: '', // country code and number, digits only, e.g. 9198xxxxxxxx
  phone: '',
  email: '',
  address: '',
  hours: '',
  grievance: '', // name and contact of the person who handles complaints. Online sellers in India must show this.
};
export const company = { legalName: '', started: 2026 };

export const registrations = [
  ['FSSAI licence', '', 'Needed before any food is sold'],
  ['GSTIN', '', 'Needed to sell online and to send goods to other states'],
  ['Import Export Code', '', 'Needed before the first export'],
  ['Spices Board registration', '', 'Needed to export pepper and cardamom'],
  ['Spices Board cardamom dealer licence', '', 'Needed to buy and sell cardamom inside India'],
  ['Coffee Board exporter registration', '', 'Needed to export coffee'],
];

// PROPOSED TERMS. Read each line and change what you cannot promise.
export const terms = {
  reply: 'within one working day',
  delivery: { ...sheet.delivery, days: '3 to 7 working days' }, // packets, inside India. The charges come from the price sheet: small is up to 450 g, kg is 1 kg
  returns: 7, // days to report a damaged or wrong packet
  sample: 'Up to 500 g of the actual lot. You pay for the sample and the courier, and we take the sample price off your first bulk order.',
  payIndia: 'Part payment to book the lot and the balance before it leaves. Your quote gives the exact split.',
  payExport: 'Bank transfer, or a letter of credit for full loads. Your quote gives the terms.',
  ports: 'New Mangalore and Kochi are the closest ports. We can quote for another one.',
};

// Prices, with GST included, come from src/prices.json. tools/site-prices.py fills it from the price sheet. Each type lists its own packet sizes there.
// A type with no price there shows "Price on request", in these sizes.
export const sizes = ['100 g', '250 g', '1 kg'];

// name, sizes, smallest order, who it suits, picture
export const packs = [
  ['Packets', '50 g to 1 kg', '1 packet', 'For homes and shop shelves', 'cashew'],
  ['Bulk packs', '5, 10 and 25 kg', '1 bag', 'For kitchens, cafes and shops', 'bulk'],
  ['Trade sacks', '50 to 65 kg', '1 sack', 'For wholesalers and importers. Cashew comes in 22.68 kg cartons', 'sack'],
  ['Tonnes', '1 tonne and up', 'By quote', 'We confirm in writing how much we can load, and when', 'pile'],
];

export const products = [
  {
    id: 'cashew', key: 'cashew', name: 'Cashew', origin: '', // no single place: each lot carries its own origin
    also: 'Plain kernels, whole and split',
    line: 'A whole kernel has to survive shelling, drying and peeling in one piece. The best ones stay ivory throughout.',
    summary: 'Whole nuts, splits and pieces', sizing: 'Regular, premium and jumbo', sack: '22.68 kg carton',
    points: [
      ['Ivory all the way through', 'No scorching and no dark spots.', 'macro2'],
      ['Splits with a crisp snap', 'A sign of a properly dried kernel.', 'crack'],
      ['Whole, unbroken curve', 'Not chipped, and full from end to end.', 'whole'],
    ],
    buy: [['Cashew nuts', null, 'cashew'], ['Premium cashew nuts', null, 'cashewprem'], ['Jumbo cashew nuts', null, 'cashew240'], ['Splits', null, 'cashewcut'], ['Pieces', null, 'cashewbit']],
    films: { cashew: 'Whole cashew kernel turning slowly, closeup film', cashewprem: 'Whole cashew kernels dropping into a brass bowl, closeup film', cashew240: 'A jumbo cashew kernel landing among regular ones, closeup film', cashewcut: 'Cashew kernel opening into two halves, closeup film', cashewbit: 'Cashew kernel breaking into pieces, closeup film' },
    types: [
      ['Cashew nuts and premium nuts', 'Whole kernels, for snacking, sweets and gravies.', 'Packets, bulk packs, cartons', 'cashew'],
      ['Jumbo cashew nuts', 'The biggest whole kernels we sell, for gifts and snacking.', 'Packets, bulk packs, cartons', 'cashew240'],
      ['Splits', 'Kernels opened into two halves. The same taste, for cooking and sweets.', 'Packets, bulk packs, cartons', 'cashewcut'],
      ['Pieces', 'Broken kernels, ready for gravies, baking and sweets.', 'Packets, bulk packs, cartons', 'cashewbit'],
    ],
    gradeTitle: 'Which one to choose', gradeHead: ['Type', 'Good for'],
    grades: [['Cashew nuts', 'Every day: a snack, a payasam, a pulao'], ['Premium cashew nuts', 'Serving to guests'], ['Jumbo cashew nuts', 'Gift boxes and dry fruit trays'], ['Splits', 'Sweets, and frying in ghee'], ['Pieces', 'Gravies, baking and grinding to a paste']],
    gradeNote: 'Not sure which one you need? Ask for a sample first.',
    spec: [
      ['Moisture', '5% or less', 'FSSAI'],
      ['Broken kernels in whole grades', '5% or less', 'Trade grade'],
      ['Total defects', '5% or less', 'FSSAI'],
      ['Surface damage', '2% or less', 'FSSAI'],
      ['Skin left on', '2% or less', 'FSSAI'],
      ['Black or brown spots', '0.5% or less', 'FSSAI'],
      ['Insect damage', '0.5% or less', 'FSSAI'],
      ['Foreign matter', '0.05% or less', 'FSSAI'],
      ['Free fatty acid (freshness of the oil)', '1.25% or less in whole kernels, 2% in pieces', 'FSSAI'],
    ],
    facts: [
      ['Plant', 'Anacardium occidentale, a tree'],
      ['Harvest', 'About February to May'],
      ['How it is processed', 'Steamed or roasted in the shell, shelled, dried, peeled and graded'],
      ['Tastes like', 'Mild, sweet and buttery'],
      ['Used for', 'Snacking, sweets, gravies and bakery'],
      ['Allergy', 'Cashew is a tree nut. Do not eat it if you have a nut allergy'],
      ['Best before', '6 months from packing, 12 months in vacuum packs'],
      ['HS code', '0801 32 (shelled)'],
      ['GST in India', '5%'],
      ['Country of origin', 'Written on every lot and pack'],
    ],
    check: 'Break one kernel along its natural line. It should snap, not bend, and the two faces should be the same ivory as the outside.',
    keep: 'Keep it airtight and cool. Once a pack is open, a jar in the fridge keeps the kernels crisp.',
    grown: 'Cashew trees like the warm, sandy slopes near the sea. Each nut hangs below its fruit and is shelled, dried and peeled before it is graded.',
    photo: ['cashewr', 'Pale cashew kernels, close up'],
    farm: 'Raw cashew nuts in the shell, sun-dried, from this season.',
  },
  {
    id: 'arecanut', key: 'areca', heap: 'arecamix', name: 'Arecanut', origin: 'Coastal Karnataka and Malnad',
    also: 'Also called betel nut, supari or adike',
    line: 'Cut a good nut and you will see it straight away: white flesh, brown marbling and a sound centre.',
    summary: 'White chali, Red Rashi and Api, split nuts and diamond cut chips', sizing: 'Moti, Shrivardhan, Jamnagar, Jeeni', sack: '65 kg sack',
    points: [
      ['White core, clean marbling', 'Pale flesh with sharp brown veins when you cut it.', 'macro2'],
      ['Solid to the centre', 'No hollow middle and no black patches.', 'inside'],
      ['Dehusked and sun-dried', 'A hard, dry nut that keeps in the sack.', 'macro1'],
    ],
    // one film per type, by pack picture
    films: { areca: 'White arecanuts rolling in and settling, closeup film', redareca: 'Red arecanuts tumbling into a heap, closeup film', arecacut: 'Arecanut opening into two halves, closeup film', arecadice: 'Arecanut cut into thin chips, closeup film' },
    // sold online: name, prices (filled in below), pack picture
    buy: [['Whole, white chali', null, 'areca'], ['Red Rashi and Api', null, 'redareca'], ['Split nuts', null, 'arecacut'], ['Diamond cut chips', null, 'arecadice']],
    // everything we supply: name, what it is, how it is packed, picture
    types: [
      ['White chali, whole', 'Ripe nuts, dried in the husk and then shelled.', 'Packets, bulk packs, 65 kg sacks', 'areca'],
      ['Red Rashi and Api', 'Tender nuts, husked, boiled and dried until deep red.', 'Packets, bulk packs, 65 kg sacks', 'redareca'],
      ['Split nuts', 'White chali cut in half, ready to use.', 'Packets, bulk packs', 'arecacut'],
      ['Diamond cut chips', 'Dried nuts cut into small, even chips.', 'Packets, bulk packs', 'arecadice'],
    ],
    gradeTitle: 'Size grades', gradeHead: ['Grade', 'Width of the nut'],
    grades: [['Moti', '25 mm and over'], ['Shrivardhan', '23 mm to under 25 mm'], ['Jamnagar', '20 mm to under 23 mm'], ['Jeeni', 'Under 20 mm']],
    gradeNote: 'Names and sizes follow the Agmark arecanut rules.',
    spec: [
      ['Moisture', '7% or less', 'FSSAI'],
      ['Blemished, cracked, broken or black-centred nuts', '12% or less', 'FSSAI'],
      ['Damaged by mould or insects', '3% or less', 'FSSAI'],
      ['Aflatoxin', '15 µg per kg or less', 'FSSAI'],
      ['Added colour', 'None', 'FSSAI'],
      ['Look', 'Dry, clean, fully dehusked and even in colour, with no hollow nuts', 'FSSAI'],
    ],
    facts: [
      ['Plant', 'Areca catechu, a palm'],
      ['Harvest', 'About November to March for white chali'],
      ['How it is processed', 'Dried in the husk under the sun, shelled, sorted by size'],
      ['Used for', 'Supari and paan, and for trade buyers who process it further'],
      ['Best before', '12 months from packing, kept dry and sealed'],
      ['HS code', '0802 80 (whole 0802 80 10, split 0802 80 20)'],
      ['GST in India', '5% on dried nuts'],
      ['Country of origin', 'India'],
    ],
    warn: 'Chewing arecanut (supari) is harmful to health and is linked to mouth cancer. It is not for children, or for anyone who is pregnant. Some countries, the United States among them, stop or restrict imports, so check the rules before you order.',
    check: 'Cut one nut in ten across the middle. Look for white flesh, sharp veins and no dark ring. Knock two nuts together: a dry nut clicks.',
    keep: 'Keep it dry and off the floor, with air around the sack. Damp is what turns the centre dark.',
    grown: 'Areca palms grow in shaded, watered gardens on the coast and in the Malnad foothills. For white chali the ripe nuts dry in their husk under the sun, then the husk comes off.',
    photo: ['areca', 'Ripe areca fruit gathered on the grass'],
    farm: 'White chali, Red Rashi and Api, or ripe fruit in the husk. Dry, and free of mould.',
  },
  {
    id: 'black-pepper', key: 'pepper', first: '100 g', name: 'Black pepper', origin: 'Kerala and Coorg',
    also: 'Black and white peppercorns',
    line: 'A peppercorn keeps its aroma in the skin and its heat in the core. Both need slow, thorough drying.',
    summary: 'Black, bold, extra bold and white peppercorns', sizing: '500 g/l, 550 g/l and extra bold', sack: '50 kg sack',
    points: [
      ['Aroma under the skin', 'The oils sit in the thin, dark outer layer.', 'heap'],
      ['White pepper inside', 'A ripe berry with its skin taken off.', 'white'],
      ['Dark, even wrinkles', 'A sign the berry was dried slowly and fully.', 'many'],
    ],
    // one film per type, by pack picture
    films: { pepper: 'Black peppercorns pouring into a heap, closeup film', pepperbold: 'Bold black peppercorns rolling into a heap, closeup film', pepperxb: 'Extra bold black peppercorns dropping into a heap, closeup film', wpepper: 'White peppercorns pouring into a heap, closeup film' },
    buy: [['Whole black peppercorns', null, 'pepper'], ['Black pepper, bold', null, 'pepperbold'], ['Black pepper, extra bold', null, 'pepperxb'], ['Whole white pepper', null, 'wpepper']],
    types: [
      ['Black, whole', 'Green berries dried in the sun until the skin wrinkles.', 'Packets, bulk packs, 50 kg sacks', 'pepper'],
      ['Black, bold and extra bold', 'The larger berries, sieved out and packed on their own.', 'Packets, bulk packs, 50 kg sacks', 'pepperxb'],
      ['White, whole', 'Ripe berries with the skin taken off, then dried.', 'Packets, bulk packs, 50 kg sacks', 'wpepper'],
    ],
    gradeTitle: 'Grades', gradeHead: ['Grade', 'What it means'],
    grades: [['500 g/l, garbled', 'One litre weighs 500 g or more. Cleaned and sieved'], ['550 g/l, garbled', 'Heavier, fuller berries from the same crop'], ['Bold', 'Large, full berries'], ['Extra bold', 'The largest berries, above 4.75 mm'], ['White pepper', 'One litre weighs 550 g or more']],
    gradeNote: 'Garbled is the trade word for cleaned and sorted. A heavier litre means fuller berries.',
    spec: [
      ['Moisture', '12% or less', 'IS 1798'],
      ['Weight of one litre', '490 g or more', 'IS 1798'],
      ['Light berries', '5% or less', 'IS 1798'],
      ['Pinheads and broken berries', '4% or less', 'IS 1798'],
      ['Stalks and other plant matter', '1% or less', 'IS 1798'],
      ['Stones, dust and other foreign matter', '0.5% or less', 'FSSAI'],
      ['Volatile oil (the aroma), dry basis', '2% or more', 'IS 1798'],
      ['Piperine (the heat), dry basis', '4% or more', 'IS 1798'],
      ['Salmonella in 25 g', 'Absent', 'IS 1798'],
    ],
    spec2: ['White pepper', [
      ['Moisture', '12% or less', 'FSSAI'],
      ['Weight of one litre', '550 g or more', 'FSSAI'],
      ['Light berries', '2% or less', 'FSSAI'],
      ['Black berries', '10% or less', 'FSSAI'],
      ['Broken berries', '3% or less', 'FSSAI'],
      ['Piperine (the heat), dry basis', '3% or more', 'FSSAI'],
    ]],
    facts: [
      ['Plant', 'Piper nigrum, a climbing vine'],
      ['Harvest', 'About November to February in the plains, to March in the hills'],
      ['How it is processed', 'Threshed, sun-dried, cleaned and sieved. White pepper is soaked to loosen the skin'],
      ['Tastes like', 'Sharp and warm, with a woody, slightly citrus smell'],
      ['Used for', 'Grinding, spice mixes, pickles, sauces and meat'],
      ['Best before', '24 months from packing for whole berries'],
      ['HS code', '0904 11 (not crushed or ground)'],
      ['GST in India', '5%'],
      ['Country of origin', 'India'],
    ],
    check: 'Pour a handful into water. Heavy, well-filled berries sink and light ones float. Then crush one: the smell should reach you at once.',
    keep: 'Keep it whole, sealed and out of the light. Grind only what you need, because ground pepper loses its aroma quickly.',
    grown: 'Pepper is a climbing vine. In Kerala and Coorg it grows up shade trees and areca palms, and the spikes are picked by hand when the first berries turn red.',
    alt: { inside: 'with the dark skin open and white pepper inside', heap: 'a heap of whole peppercorns', white: 'a heap of white peppercorns', many: 'many peppercorns side by side' },
    photo: ['pepper', 'Dried black peppercorns, close up'],
    farm: 'Black pepper, dried until the berries are hard. Garbled or straight from the yard.',
  },
  {
    id: 'cardamom', key: 'cardamom', first: '50 g', name: 'Cardamom', origin: 'Idukki, Wayanad and Coorg',
    also: 'Small green cardamom, also called elaichi',
    line: 'All the smell sits in the seeds. A good pod is green, closed and full, so nothing has escaped.',
    summary: 'Whole green pods and seeds', sizing: '6 mm, 7 mm and 8 mm sizes', sack: '50 kg lined sack',
    points: [
      ['Green and closed', 'A pod that has not split keeps its smell inside.', 'macro1'],
      ['Dark seeds, packed tight', 'Pale or shrunken seeds were picked too early.', 'crack'],
      ['Full to the tip', 'A heavy, rounded pod. Not flat and not hollow.', 'whole'],
    ],
    // one film per type, by pack picture
    films: { cardamom: 'Green cardamom pods, 8 mm, dropping into a heap, closeup film', card7: 'Green cardamom pods, 7 mm, dropping into a heap, closeup film', card6: 'Green cardamom pods, 6 mm, dropping into a heap, closeup film', cardseed: 'Cardamom seeds pouring out beside an open pod, closeup film' },
    buy: [['Green pods, 8 mm bold', null, 'cardamom'], ['Green pods, 7 mm', null, 'card7'], ['Green pods, 6 mm', null, 'card6'], ['Seeds', null, 'cardseed']],
    types: [
      ['Whole green pods', 'Picked just before they ripen, then dried slowly to keep the colour. Sorted into 8 mm, 7 mm and 6 mm.', 'Packets, bulk packs, 50 kg lined sacks', 'cardamom'],
      ['Seeds', 'The dark seeds alone, taken out of the pod. For grinding, tea and sweets.', 'Packets, bulk packs', 'cardseed'],
    ],
    gradeTitle: 'Size grades', gradeHead: ['Grade', 'Width of the pod and weight'],
    grades: [['Extra bold, AGEB', '7 mm and over. One litre weighs 435 g or more'], ['Bold, AGB', '6 mm and over. One litre weighs 415 g or more'], ['Superior, AGS', '5 mm and over. One litre weighs 385 g or more']],
    gradeNote: 'These are the trade grades for Alleppey green cardamom. A heavier litre means fuller pods.',
    specTitle: 'Whole pods',
    spec: [
      ['Moisture', '13% or less', 'FSSAI'],
      ['Empty and badly shaped pods', '3% or less, by count', 'FSSAI'],
      ['Immature and shrunken pods', '3% or less', 'FSSAI'],
      ['Insect damage', '1% or less', 'FSSAI'],
      ['Foreign matter', '1% or less', 'FSSAI'],
      ['Volatile oil (the aroma), dry basis', '3.5% or more', 'FSSAI'],
      ['Total ash, dry basis', '9.5% or less', 'FSSAI'],
      ['Added colour', 'None', 'FSSAI'],
    ],
    spec2: ['Seeds', [
      ['Moisture', '13% or less', 'FSSAI'],
      ['Light seeds (brown, red, broken or shrunken)', '3% or less', 'FSSAI'],
      ['Foreign matter', '2% or less', 'FSSAI'],
      ['Insect damage', '1% or less', 'FSSAI'],
      ['Volatile oil (the aroma), dry basis', '3.5% or more', 'FSSAI'],
    ]],
    facts: [
      ['Plant', 'Elettaria cardamomum, a tall plant of the ginger family'],
      ['Harvest', 'About August to February, picked in several rounds'],
      ['How it is processed', 'Washed, dried slowly in a warm room, rubbed clean and sieved by size'],
      ['Tastes like', 'Sweet, cool and fresh, with a strong smell'],
      ['Used for', 'Tea and coffee, sweets, biryani, spice mixes and baking'],
      ['Best before', '12 months from packing for whole pods, 6 months for seeds'],
      ['HS code', '0908 31 (not crushed or ground). In India, 0908 31 20 for Alleppey green'],
      ['GST in India', '5%'],
      ['Country of origin', 'India'],
    ],
    check: 'Open ten pods. Each one should hold dark, slightly sticky seeds packed close together. Rub one seed between your fingers: the smell should be strong and stay on your skin.',
    keep: 'Keep the pods whole, sealed, cool and in the dark. Light fades the green, and an open pod loses its smell in weeks.',
    grown: 'Cardamom grows in the cool, wet shade of the high hills. The pods form on long stalks close to the ground and are picked by hand, a few at a time, just before they ripen.',
    alt: { macro1: 'green pods in a wooden spoon, very close up', crack: 'a pod opening, with the dark seeds inside' },
    photo: ['cardamom', 'Green cardamom pods in a wooden bowl and spoon'],
    farm: 'Dried green pods, any size. Tell us how you dried them and how many kilos you have.',
  },
  {
    id: 'coffee', key: 'coffee', name: 'Coffee', origin: 'Coorg and Chikkamagaluru',
    also: 'Green beans, roasted beans and filter powder',
    line: 'We look at the crease, the colour and the way the bean snaps, because that is what you taste in the cup.',
    summary: 'Green beans, roasted beans and filter powder', sizing: 'Plantation A, Robusta Cherry AB and more', sack: '60 kg sack',
    points: [
      ['Whole or ground', 'The same roast, as beans or powder.', 'macro2'],
      ['Snaps clean', 'Dry and brittle, so it grinds evenly.', 'crack'],
      ['Clean centre cut', 'A straight crease and a sound, whole bean.', 'macro1'],
    ],
    // one film per type, by pack picture
    films: { coffee: 'Roasted coffee beans pouring into a heap, closeup film', ground: 'Filter coffee powder falling into a soft mound, closeup film' },
    buy: [['Roasted beans', null, 'coffee'], ['Filter powder', null, 'ground']],
    types: [
      ['Green beans', 'Unroasted arabica and robusta, for roasters and importers.', 'Bulk packs, 60 kg sacks', 'greencoffee'],
      ['Roasted beans', 'An even roast, kept as whole beans.', 'Packets, bulk packs', 'coffee'],
      ['Filter powder', 'The same roast, ground for the South Indian filter.', 'Packets, bulk packs', 'ground'],
    ],
    gradeTitle: 'Green bean grades', gradeHead: ['Grade', 'What it means'],
    grades: [['Arabica Plantation A', 'Washed arabica, large beans'], ['Arabica Cherry AB', 'Arabica dried in the fruit'], ['Robusta Parchment AB', 'Washed robusta, clean and mild'], ['Robusta Cherry AB', 'Robusta dried in the fruit, strong and full'], ['PB (peaberry)', 'Small round beans, one to a cherry']],
    gradeNote: 'Names follow the Coffee Board of India grades.',
    specTitle: 'Roasted beans and filter powder',
    spec: [
      ['Moisture', '5% or less', 'FSSAI'],
      ['Caffeine, dry basis', '1% or more', 'FSSAI'],
      ['Soluble solids (what ends up in the cup), dry basis', '26% to 35%', 'FSSAI'],
      ['Total ash, dry basis', '3% to 6%', 'FSSAI'],
      ['Added colour, flavour or glaze', 'None', 'FSSAI'],
      ['Chicory', 'None. Pure coffee only', 'Our own rule'],
    ],
    spec2: ['Green beans', [
      ['Moisture, robusta cherry', '11.5% or less', 'Indian Standard'],
      ['Moisture, washed robusta', '10.5% or less', 'Indian Standard'],
      ['Bean size, blacks and broken beans', 'As set for each Coffee Board grade', 'Coffee Board'],
      ['Smell', 'Fresh, with no mould or mustiness', 'FSSAI'],
    ]],
    facts: [
      ['Plant', 'Coffea arabica and Coffea canephora (robusta)'],
      ['Harvest', 'About November to January for arabica, December to February for robusta'],
      ['How it is processed', 'Washed or dried in the fruit, hulled, graded, then roasted for packets'],
      ['Tastes like', 'Arabica is mild with a gentle sharpness. Robusta is strong, full and good with milk'],
      ['Used for', 'Filter coffee, espresso blends and roasting'],
      ['Best before', '6 months from packing for roasted beans, 4 months for powder'],
      ['HS code', '0901 11 green, 0901 21 roasted'],
      ['GST in India', '5% on roasted coffee'],
      ['Country of origin', 'India'],
    ],
    check: 'Snap a roasted bean between two fingers. The inside should match the outside, with no pale centre. Green beans should look even, with no black or broken ones.',
    keep: 'Seal it after every use and keep it away from heat. Buy powder in small packets and finish it while it still smells fresh.',
    grown: 'In Coorg and Chikkamagaluru, coffee grows slowly under tall shade trees, often beside pepper vines. The cherries are picked ripe, then dried and hulled.',
    alt: { inside: 'split along the crease, filled with ground coffee', macro2: 'ground, very close up' },
    photo: ['coffee', 'Roasted coffee beans, close up'],
    farm: 'Arabica or robusta, as parchment, dry cherry or hulled green beans.',
  },
];

// What a buyer can read on every packet, front and back.
export const onPack = [
  ['The crop on the front', 'A big photo of the crop, with its name, type and weight.'],
  ['A test you can do at home', 'The back tells you how to check the crop yourself, in one line.'],
  ['Batch, dates and price', 'A clear panel for the batch number, packing date, best before and MRP.'],
  ['A film of your lot', 'Space for a QR code that opens the closeup film of that batch.'],
  ['Open and close again', 'A zip at the top closes the pack again after every use.'],
  ['Stands on its own', 'A wide base, so it stands up on the shelf.'],
];

export const ownLabel = ['Your label, our crop', 'Selling under your own name? We can fill the same pouches, bulk bags and sacks with your design on them. Tell us the crop, the pack size and how many you need.'];

export const steps = [
  ['Tell us what you need', 'Crop, grade, quantity and where it should go.'],
  ['See the actual lot', `We reply ${terms.reply} with a price and a closeup video of your lot.`],
  ['Approve and we pack', 'You get the terms in writing. Then your order is packed, labelled and sent.'],
];

// who is visiting: what they want, what they get, page
export const paths = [
  ['Buy packets for my home', '50 g to 1 kg. Order online.', 'shop'],
  ['Stock my shop, cafe or kitchen', 'Bulk packs and sacks at wholesale prices.', 'wholesale'],
  ['Import to my country', 'Grades, papers, ports and HS codes.', 'export'],
  ['Sell under my own brand', 'Our crop in pouches with your label.', 'own-label'],
  ['Sell you my crop', 'For farmers, growers and farmer groups.', 'farmers'],
];

export const proof = [
  ['A video of your own lot', 'Filmed close up before you pay. Not a stock clip.'],
  ['A sample in your hand', 'Order up to 500 g of the same lot first.'],
  ['A lab report for the lot', 'Moisture and defects, checked against the limits on each product page.'],
  ['Everything in writing', 'Grade, weight, price and date, agreed before you pay.'],
];

export const places = [
  ['The coast', 'Arecanut and cashew', 'Coastal Karnataka and Kerala. Warm, humid and close to the sea.'],
  ['The foothills', 'Arecanut and pepper', 'Gardens in the hill country, where pepper vines climb the areca palms.'],
  ['The hills', 'Coffee, cardamom and pepper', 'Coorg, Chikkamagaluru, Wayanad and Idukki. Coffee and cardamom grow under tall shade trees.'],
];

export const papers = [
  ['Commercial invoice and packing list', 'For every shipment'],
  ['Certificate of origin', 'Shows which country the goods come from'],
  ['Phytosanitary certificate', 'Plant health check, issued by the Indian government'],
  ['Lab test report', 'For your lot, against the limits you agree'],
  ['Fumigation certificate', 'If your country asks for it'],
  ['Spices Board or Coffee Board papers', 'For pepper, cardamom and coffee'],
];

export const farmSteps = [
  ['Send photos', 'The crop, how much you have, and where it is.'],
  ['We check a sample', 'We look at moisture, size and damage, and tell you what we found.'],
  ['Agree the price first', 'You get the rate, the weight and the payment date in writing before loading.'],
  ['Weigh it together', 'You or your person stands at the scale.'],
  ['Get paid by bank transfer', 'On the date written on the price note.'],
];

// Questions people ask. The first five show on the home page.
export const faq = [
  ['Can I order just one packet?', 'Yes. Packets start at 50 g and you can order one. Bulk packs start at one bag and sacks at one sack.', 'Ordering'],
  ['How much can you supply?', 'From a single packet to tonnes. We are a new company, so we do not print a monthly figure we cannot back up. Your quote tells you how much we can load and by when.', 'Ordering'],
  ['How do I know the quality is good?', 'You see a closeup video of your own lot, you can order a sample of it, and the limits we pack to are on every product page.', 'Quality'],
  ['Do you export?', 'We are set up to supply buyers abroad once our export registrations are in place. Tell us the crop, the quantity and the port, and we will quote.', 'Export'],
  ['I am a farmer. Do you buy from me?', 'Yes. Send photos, the quantity and your village from the farmers page. We check a sample and agree the price before anything is loaded.', 'Farmers'],
  ['How fast do you reply?', `We aim to reply ${terms.reply}.`, 'Ordering'],
  ['Can I get a sample?', terms.sample, 'Quality'],
  ['Can I ask for a lab test?', 'Yes. Tell us which tests you need, such as moisture, aflatoxin or pesticide residue. We send the report for your lot before it leaves.', 'Quality'],
  ['How do I pay for packets?', 'For now you send the order on WhatsApp and we confirm how to pay. Online payment is coming.', 'Payment'],
  ['How do I pay for bulk orders?', terms.payIndia, 'Payment'],
  ['Do prices include GST?', 'Packet prices include GST. Bulk quotes show GST on its own line, so you can claim it if you are registered.', 'Payment'],
  ['How long does delivery take?', `Packets take about ${terms.delivery.days} inside India. For bulk orders the date is written in your quote.`, 'Delivery'],
  ['What does delivery cost?', `It goes by weight: ₹${terms.delivery.small} up to 450 g and ₹${terms.delivery.kg} for 1 kg. Your basket shows the exact amount before you order. Bulk freight is quoted for each order.`, 'Delivery'],
  ['Which countries can you not send arecanut to?', 'The rules change often. The United States stops most arecanut imports, and other countries limit them too. Check with your customs office first. We can quote for the other four crops.', 'Export'],
  ['Do you quote in dollars?', 'Yes. Prices on this site are in Indian rupees. Quotes for other countries can be in US dollars.', 'Export'],
];

export const policies = {
  delivery: ['Delivery and returns', 'How packets reach you, and what happens if something is wrong.', [
    ['Where we deliver', 'Packets go to addresses inside India. For other countries, please ask for a quote.'],
    ['How long it takes', `About ${terms.delivery.days} after we confirm your order.`],
    ['What it costs', `It goes by weight: ₹${terms.delivery.small} up to 450 g and ₹${terms.delivery.kg} for 1 kg. Your basket shows the exact amount before you order.`],
    ['Damaged or wrong packet', `Send us a photo within ${terms.returns} days of delivery. We will send a new packet or return your money, whichever you prefer.`],
    ['Opened packets', 'This is food, so we cannot take back a packet that was opened, unless something is wrong with it.'],
    ['Cancelling', 'You can cancel free of charge until the packet has left us.'],
    ['Bulk orders', 'Bulk goods are checked against the lot video, the sample and the written quote. Tell us about a problem before you use or resell the goods.'],
  ]],
  privacy: ['Privacy', 'What we know about you, and what we do with it.', [
    ['What we collect', 'Only what you type into a form: your name, phone number, address, company and what you want to buy or sell.'],
    ['How it reaches us', 'The forms on this site write a message for you. It is sent from your own WhatsApp or email, and only when you press send.'],
    ['Your basket', 'It is kept in your own browser. We cannot see it until you send the order.'],
    ['What we use it for', 'To answer you, send your order and keep the records the law asks for. We do not sell your details.'],
    ['Who else sees it', 'The courier gets your name, address and phone number, so the packet can reach you.'],
    ['Your choice', 'Ask us at any time to show, correct or delete what we hold about you.'],
  ]],
  terms: ['Terms of sale', 'The simple rules for buying from us.', [
    ['Prices', 'Packet prices are in Indian rupees and include GST. Bulk prices are given in a written quote and hold until the date on it.'],
    ['When an order counts', 'Your order is accepted when we confirm it. Until then nobody owes anything.'],
    ['Pictures and films', 'The films are computer-made. The packs are our designs, shown with photos of the crops. Crops are natural and vary, so each bulk lot is filmed for you.'],
    ['Photo credits', 'Cashew films: made from the 3D scan <a href="https://sketchfab.com/3d-models/cashew-886580e057f442de8d662c57e8aab76d" target="_blank" rel="noopener">Cashew</a> by ScanSource 3D (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>). We cleaned, coloured, cut and moved it. Arecanut pictures and films: <a href="https://data.mendeley.com/datasets/4643p2z67z/2" target="_blank" rel="noopener">Grade-Areca</a> by Praveen Naik and Bhawana Rudra (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>), <a href="https://commons.wikimedia.org/wiki/File:Betel_nuts3.jpg" target="_blank" rel="noopener">Betel nuts</a> by Henryk Kotowski (<a href="https://creativecommons.org/licenses/by/2.5/" target="_blank" rel="noopener">CC BY 2.5</a>), <a href="https://commons.wikimedia.org/wiki/File:%22close_up_of_areca_nut%22.jpg" target="_blank" rel="noopener">dried arecanut</a> by Thamizhpparithi Maari and <a href="https://www.tropicos.org/ImageFullView.aspx?imageid=100527232" target="_blank" rel="noopener">cut arecanut</a> by Tom Incrocci and Claire Cohen, Missouri Botanical Garden (<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>), and a cut nut by K.E. Clancy, USDA. We cut out the nuts, changed the colours and arranged them again, and wrapped them on 3D shapes for the films. The red, split, chip and mixed arecanut pictures, and the white and red nut films, can be reused under CC BY-SA 3.0. The pepper, cardamom and coffee films are 3D models that we made to match real photos. The other photos are free to use, and the plant drawings are from old botany books.'],
    ['Weight', 'The net weight is printed on every pack.'],
    ['Arecanut', 'Sold to adults only. Chewing it is harmful to health. The buyer must check that it is allowed in their country.'],
    ['Problems', 'Write to us first and we will try to put it right. Indian law applies to every sale.'],
  ]],
};

// puts the sheet's prices into the products
for (const p of products) for (const v of p.buy) {
  if (!(v[0] in (sheet.prices[p.id] || {}))) throw Error(`No line in src/prices.json for ${p.id}, ${v[0]}`);
  v[1] = sheet.prices[p.id][v[0]] || Object.fromEntries(sizes.map((s) => [s, null]));
}
