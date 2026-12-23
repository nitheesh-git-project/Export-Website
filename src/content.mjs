// Everything a shop owner would edit lives here: products, prices, packs, contact details.

export const contact = {
  whatsapp: '', // country code and number, digits only, e.g. 9198xxxxxxxx
  phone: '',
  email: '',
  address: '',
};

export const registrations = [
  ['FSSAI licence', ''],
  ['GSTIN', ''],
  ['Import Export Code', ''],
  ['Spices Board registration', ''],
];

// SAMPLE PRICES in rupees for 100 g, 250 g and 1 kg. Replace before launch.
export const samplePrices = true;
export const sizes = ['100 g', '250 g', '1 kg'];

export const products = [
  {
    id: 'arecanut', key: 'areca', name: 'Arecanut', origin: 'Coastal Karnataka and Malnad',
    line: 'Cut a good nut and you will see it straight away: white flesh, brown marbling and a sound centre.',
    points: [
      ['White core, clean marbling', 'Pale flesh with sharp brown veins when you cut it.', 'macro2'],
      ['Solid to the centre', 'No hollow middle and no black patches.', 'inside'],
      ['Dehusked and sun-dried', 'A hard, dry nut that keeps in the sack.', 'macro1'],
    ],
    buy: [['Whole, white chali', [90, 190, 720]], ['Split nuts', [95, 200, 760]]],
    forms: [
      ['White chali, whole', 'Ripe nuts, dried in the husk and then shelled', 'Packets, bulk packs, 65 kg sacks'],
      ['Red boiled', 'Tender nuts, husked, boiled and dried', 'Bulk packs, 65 kg sacks'],
      ['Split and cut', 'Halved or sliced, ready to use', 'Packets, bulk packs'],
    ],
    check: 'Cut one nut in ten across the middle. Look for white flesh, sharp veins and no dark ring. Knock two nuts together: a dry nut clicks.',
    keep: 'Keep it dry and off the floor, with air around the sack. Damp is what turns the centre dark.',
    grown: 'Areca palms grow in shaded, watered gardens on the coast and in the Malnad foothills. For white chali the ripe nuts dry in their husk under the sun, then the husk comes off.',
    photo: ['areca', 'Ripe areca fruit gathered on the grass'],
    bulk: ['10 kg', '65 kg'],
  },
  {
    id: 'black-pepper', key: 'pepper', name: 'Black pepper', origin: 'Kerala and Coorg',
    line: 'A peppercorn keeps its aroma in the skin and its heat in the core. Both need slow, thorough drying.',
    points: [
      ['Aroma under the skin', 'The oils sit in the thin, dark outer layer.', 'macro1'],
      ['White pepper inside', 'Take the dark skin off a ripe berry and this is what is left.', 'macro2'],
      ['Dark, even wrinkles', 'A sign the berry was dried slowly and fully.', 'whole'],
    ],
    buy: [['Whole black peppercorns', [130, 290, 1090]], ['Whole white pepper', [170, 390, 1490]]],
    forms: [
      ['Black, whole', 'Green berries dried in the sun until the skin wrinkles', 'Packets, bulk packs, 50 kg sacks'],
      ['White, whole', 'Ripe berries with the skin taken off, then dried', 'Packets, bulk packs, 50 kg sacks'],
    ],
    check: 'Pour a handful into water. Heavy, well-filled berries sink and light ones float. Then crush one: the smell should reach you at once.',
    keep: 'Keep it whole, sealed and out of the light. Grind only what you need, because ground pepper loses its aroma quickly.',
    grown: 'Pepper is a climbing vine. In Kerala and Coorg it grows up shade trees and areca palms, and the spikes are picked by hand when the first berries turn red.',
    alt: { inside: 'with the dark skin open and white pepper inside', macro2: 'as white pepper, very close up' },
    photo: ['pepper', 'Dried black peppercorns, close up'],
    bulk: ['10 kg', '50 kg'],
  },
  {
    id: 'coffee', key: 'coffee', name: 'Coffee', origin: 'Coorg and Chikkamagaluru',
    line: 'We look at the crease, the colour and the way the bean snaps, because that is what you taste in the cup.',
    points: [
      ['Whole or ground', 'Buy the beans, or the same roast ground for the filter.', 'macro2'],
      ['Snaps clean', 'Dry and brittle, so it grinds evenly.', 'crack'],
      ['Clean centre cut', 'A straight crease and a sound, whole bean.', 'macro1'],
    ],
    buy: [['Roasted beans', [120, 270, 990]], ['Filter powder', [110, 250, 920]]],
    forms: [
      ['Green beans', 'Unroasted, for roasters and importers', 'Bulk packs, 60 kg sacks'],
      ['Roasted beans', 'Even roast, whole bean', 'Packets, bulk packs'],
      ['Filter powder', 'Ground for the South Indian filter', 'Packets, bulk packs'],
    ],
    check: 'Snap a roasted bean between two fingers. The inside should match the outside, with no pale centre. Green beans should look even, with no black or broken ones.',
    keep: 'Seal it after every use and keep it away from heat. Buy powder in small packets and finish it while it still smells fresh.',
    grown: 'In Coorg and Chikkamagaluru, coffee grows slowly under tall shade trees, often beside pepper vines. The cherries are picked ripe, then dried and hulled.',
    alt: { inside: 'split along the crease, filled with ground coffee', macro2: 'ground, very close up' },
    photo: ['coffee', 'Roasted coffee beans, close up'],
    bulk: ['10 kg', '60 kg'],
  },
  {
    id: 'cashew', key: 'cashew', name: 'Cashew', origin: 'Coastal Karnataka and Kerala',
    line: 'A whole kernel has to survive shelling, drying and peeling in one piece. The best ones stay ivory throughout.',
    points: [
      ['Ivory all the way through', 'No scorching and no dark spots.', 'macro2'],
      ['Splits with a crisp snap', 'A sign of a properly dried kernel.', 'crack'],
      ['Whole, unbroken curve', 'Graded by size, from W180 to W320.', 'whole'],
    ],
    buy: [['Whole kernels, W320', [150, 340, 1290]], ['Whole kernels, W240', [170, 390, 1490]], ['Splits', [130, 290, 1090]]],
    forms: [
      ['W180', 'The largest whole kernel, about 180 to a pound', 'Packets, bulk packs'],
      ['W240', 'Large whole kernel, about 240 to a pound', 'Packets, bulk packs'],
      ['W320', 'The everyday whole kernel, about 320 to a pound', 'Packets, bulk packs'],
      ['Splits and pieces', 'Same kernel, broken in shelling. Good for cooking and sweets', 'Packets, bulk packs'],
    ],
    check: 'Break one kernel along its natural line. It should snap, not bend, and the two faces should be the same ivory as the outside.',
    keep: 'Keep it airtight and cool. Once a pack is open, a jar in the fridge keeps the kernels crisp.',
    grown: 'Cashew trees like the warm, sandy slopes near the sea. Each nut hangs below its fruit and is shelled, dried and peeled before it is graded.',
    photo: ['cashewr', 'Pale cashew kernels, close up'],
    bulk: ['10 kg', 'On request'],
  },
];

export const packs = [
  ['Retail packet', '100 g to 1 kg', 'For homes and shops. Buy it online.'],
  ['Bulk pack', '5 to 25 kg', 'For kitchens, cafes and private label.'],
  ['Trade sack', '50 to 65 kg', 'For wholesalers and importers.'],
];

export const steps = [
  ['Tell us what you need', 'Crop, grade, quantity and where it should go.'],
  ['See the actual lot', 'We send closeup video of your lot with the price.'],
  ['Approve and we pack', 'Your order is packed, labelled and sent.'],
];
