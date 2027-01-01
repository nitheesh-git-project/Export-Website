# Export website

Two complete designs for **Pooja Traders**, selling cashew, arecanut, black pepper, cardamom and coffee, from 50 g packets to trade sacks. Both show the same name. Fourfold and Malnad & Coast are only the names of the two designs, so pick one before launch.

- **Fourfold**: dark and cinematic
- **Malnad & Coast**: heritage colours, arches and block print borders

Both share the same products, prices and features. Only the look and the words differ.

## See it on your computer

You need Node 20 or newer. Nothing else to install.

    npm run build
    npm start

Then open http://localhost:4173/fourfold/ or http://localhost:4173/malnad-coast/

## Pages

Home, one page for each crop (types, grades, specification, uses, storage), packaging, shop, wholesale, export, your own label, farmers, about, questions, delivery and returns, privacy, terms of sale, basket and a "page not found" page.

## What to change before launch

Open `src/content.mjs`:

- `contact`: WhatsApp number, phone, email, address, opening hours and the complaints contact. Anything left empty shows as "To be added".
- `company`: the legal name of the business.
- `registrations`: FSSAI, GSTIN, Import Export Code, Spices Board (exporter registration, and the dealer licence for cardamom) and Coffee Board numbers.
- `terms`: delivery time, returns, samples, payment and ports. These are proposals. Change any that do not suit you.
- `products`: names, origins, types, grades and limits. **The prices are not here**, see below.
- `siteUrl`: your web address, once you have one. It switches on the sitemap and the picture shown when a link is shared.
- `analytics`: a Google Analytics ID, if you want to count visitors.
- `draft`: set it to `false` when all of the above is right. The dashed notes to the owner disappear.

### Prices and delivery

They come from the price sheet and are kept in `src/prices.json`: cashew from the table with an "Our selling price" column, everything else from the "Sales" tab. Each type has its own packet sizes there. To bring in the latest ones, download the sheet as an Excel file and run:

```
python3 -I tools/site-prices.py sheet.xlsx
npm run build
node tools/check-prices.mjs
```

Only the selling prices and delivery charges are copied, never the buying prices, the profit or the sellers. Types and sizes are matched by name in the `ON_SITE` list at the top of `tools/site-prices.py`. A price that jumps by more than half is held back and listed as KEPT, so a slip in the sheet cannot reach the site. A type without a price shows "Price on request". Delivery is worked out from the weight in the basket (`delivery` in `src/app.js`).

Ask a lawyer or your accountant to read the privacy, delivery and terms pages before launch.

After changing products or terms, make the product list and share pictures again:

    npm run build && node tools/product-list.mjs && npm run build

## Languages

English is the default. The language button in the header (and the row in the footer) switches every page to Hindi, Tamil, Kannada, Malayalam or Telugu, and the choice is remembered in the visitor's browser. Add `?lang=ta` to a link to open it in Tamil (`hi`, `ta`, `kn`, `ml`, `te`).

- The words are in `src/lang/<code>.json`: English on the left, the translation on the right. The extra words for the product list are in `src/lang/product-list.json`.
- After changing any English text, run `npm run build && node tools/translations.mjs`. It lists what still needs translating. Anything missing shows in English.
- WhatsApp and email messages go out in the visitor's language with an English copy below.
- Ask a native speaker of each language to read it once before launch, above all the privacy, delivery and terms pages.

The packaging design, label sources and symbols are in `brand/`.

The brand names, headlines and colours are in `src/brands.mjs`, `src/fourfold.css` and `src/malnad.css`.

## Good to know

- The films are 3D renders. The packs are our label designs, printed on photos of real pouches by computer, so they show how a pack will look, not packs you have in stock. The crop photos are stock. Swap in your own by replacing the files in `media/` with the same names.
- Orders, price requests and farmers' offers open as a ready written WhatsApp message or email. Online payment is not connected yet.
- The basket is kept in the visitor's own browser.
- The limits on the product pages come from Indian standards (FSSAI, IS 1798, Agmark, Coffee Board). They are the limits you promise to pack to, so check that your lots meet them.
- Harvest months, best before periods and the GST rates need your own check.

## Photo sources

The product pictures, packs, films and close-ups are built from these photos. Swap in photos of your own goods when you have them.

**On the packs**

| Used for | Source | Terms |
| --- | --- | --- |
| Arecanut: whole, red and split nuts | "Grade-Areca" by Praveen Naik and Bhawana Rudra, Mendeley Data, version 2, https://data.mendeley.com/datasets/4643p2z67z/2 | CC BY 4.0. The nuts were cut out and arranged again. Keep the credit on the "Terms of sale" page |
| Arecanut: cut halves | "Betel nuts" by Henryk Kotowski, https://commons.wikimedia.org/wiki/File:Betel_nuts3.jpg | CC BY 2.5. Cut out and arranged again. Keep the credit on the "Terms of sale" page |
| Arecanut: cut faces | K.E. Clancy, USDA APHIS PPQ, from idtools.org | No terms stated on the page. Credited on the "Terms of sale" page. Confirm before printing or replace |
| Arecanut: more cut halves | Pixabay photo 5396845 | Pixabay licence |
| Cashew: whole and jumbo nuts | Pexels photo 36631827 | Pexels licence |
| Cashew: premium nuts in a bowl | Pexels photo 4499222 | Pexels licence |
| Cardamom pods | WordPress Photo Directory 8669274741 | CC0 |
| Other cashew, pepper, cardamom and coffee pictures | Pexels photos 8093533, 13612369, 5442775, 4663476, 6179310, 4301516, 8559086, 10487732, 19986442, 4589124 and 10992757 | Pexels licence |
| The pouches and the 10 kg bag | Pexels photos 12024976, 12039675 and 12024938 | Pexels licence |
| The plants behind the crop | Köhler's Medizinal-Pflanzen (1887), http://www.biolib.de/koehler/index.html, and Wellcome Collection works zrx57cbu, acwt9ee4, hj7uq7xq and ttc8nwhe | Out of copyright |

**In the cashew films** (`media/film-cashew*`, one per type on the cashew page)

| Used for | Source | Terms |
| --- | --- | --- |
| The kernel in all five films | 3D scan "Cashew" by ScanSource 3D, https://sketchfab.com/3d-models/cashew-886580e057f442de8d662c57e8aab76d | CC BY 4.0. Cleaned, coloured, cut and animated. Keep the credit on the "Terms of sale" page |
| Its colours | Matched to Pexels photos 36631827 and 4663476 | Pexels licence |

**In the arecanut films** (`media/film-areca*` and `media/film-redareca*`, one per type on the arecanut page)

| Used for | Source | Terms |
| --- | --- | --- |
| Skins of the white nuts, the split halves and the chips | "Grade-Areca", as on the packs | CC BY 4.0. Wrapped on 3D shapes and animated. Keep the credit on the "Terms of sale" page |
| Red nuts and open cups (red film, and two nuts in the white film) | "close up of areca nut" by Thamizhpparithi Maari, as below | CC BY-SA 3.0. Keep the credit. The white and red films stay under the same licence |
| Cut faces | "Betel nuts" by Henryk Kotowski, and the USDA cut nut, as on the packs | CC BY 2.5, and no terms stated for the USDA photo. Credited on the "Terms of sale" page |

**In the pepper, cardamom and coffee films** (`media/film-pepper*`, `film-wpepper*`, `film-card*`, `film-coffee*` and `film-ground*`, one per type on each page)

| Used for | Source | Terms |
| --- | --- | --- |
| Every piece in the ten films | Own 3D models, moved by a physics program. No scans or bought models | None |
| Skins of the green cardamom pods | Pexels photo 10487768, wrapped on the 3D pods | Pexels licence |
| Look of the peppercorns | Matched to Pexels photos 8559086, 33948998 and 5442775 | Pexels licence |
| Look of the cardamom seeds | Matched to PxHere photo 898496 | CC0 |
| Look of the beans and the powder | Matched to WordPress Photo Directory 766958710a and Pexels photos 33788268, 4302269 and 5908468 | CC0 and Pexels licence |

**In the pictures of each type** (`media/heap-*.webp`, used on the product pages, the home page table, the farmers page and the product list)

| Used for | Source | Terms |
| --- | --- | --- |
| Cashew nuts, premium and jumbo | Pexels photo 36631827 | Pexels licence |
| Cashew splits | Pexels photo 4663476 | Pexels licence |
| Cashew pieces | The broken nuts from Pexels photo 4663476 | Pexels licence |
| White chali, whole | "Grade-Areca", as on the packs | CC BY 4.0. Keep the credit on the "Terms of sale" page |
| Red Rashi and Api | "close up of areca nut" by Thamizhpparithi Maari, https://commons.wikimedia.org/wiki/File:%22close_up_of_areca_nut%22.jpg | CC BY-SA 3.0. Keep the credit. The picture stays under the same licence |
| Arecanut, split nuts | "Grade-Areca", "Betel nuts" by Henryk Kotowski, Pixabay photo 5396845 and the USDA cut nut, as on the packs, and two photos by Tom Incrocci and Claire Cohen, Missouri Botanical Garden, https://www.tropicos.org/ImageFullView.aspx?imageid=100529272 and https://www.tropicos.org/ImageFullView.aspx?imageid=100529271 | See the table above for the first four. Missouri photos: CC BY-SA 3.0. Keep the credit. The picture stays under the same licence |
| Arecanut, diamond cut chips | Photo of cut arecanut by Tom Incrocci and Claire Cohen, Missouri Botanical Garden, https://www.tropicos.org/ImageFullView.aspx?imageid=100527232 | CC BY-SA 3.0. Keep the credit. The picture stays under the same licence |
| Arecanut, mixed | Nuts from the white, red and split pictures above | CC BY-SA 3.0. Keep the credit. The picture stays under the same licence |
| Black pepper, whole | Pexels photo 5442775 | Pexels licence |
| Black pepper, bold and extra bold | Pexels photo 8559086 | Pexels licence |
| White pepper | Pexels photo 5442775 | Pexels licence |
| Cardamom pods | WordPress Photo Directory 8669274741 | CC0 |
| Cardamom seeds | PxHere photo 898496, https://pxhere.com/en/photo/898496 | CC0 |
| Green coffee | Pexels photo 4815900 | Pexels licence |
| Roasted coffee | WordPress Photo Directory 766958710a | CC0 |
| Filter powder | Pexels photo 4302269 | Pexels licence |

**In the films and close-ups**

| Used for | Source | Terms |
| --- | --- | --- |
| Black and white pepper | Pexels photo 33948998 | Pexels licence |
| Pepper close-up | Pexels photo 5001423 | Pexels licence |
| Cardamom pods (film, close-up and page photo) | Pexels photo 10487768 | Pexels licence |
| Cardamom seeds inside the pod | Pexels photo 19986442 | Pexels licence |
| Coffee bean | Pexels photo 33788268 | Pexels licence |
| Ground coffee | Pexels photo 5908468 | Pexels licence |
| Cashew (fine skin grain in the film) | Pexels photo 6803749 | Pexels licence |
| Cashew (kernel, split halves, close-ups) | Pexels photo 4663476 | Pexels licence |
| Arecanut skin and cut faces | K.E. Clancy, USDA APHIS PPQ, from the Fruit and Seed Family ID on idtools.org | No terms stated on the page. Confirm before launch or replace |
| Areca palm in "Where it grows" | Pexels photo 35536889 (taken in Bangladesh, not your own farm) | Pexels licence |
| Ripe areca fruit | Pexels photo 37636717 | Pexels licence |

The white chali, split nut, chip, mixed arecanut and cashew piece pictures are real nuts cut out of these photos and arranged in a new pile by computer. The others, with Red Rashi and the cardamom seeds, are each one part of one photo. The colour and light are adjusted, and the small photos (chips, seeds, some split nuts) are enlarged by computer. The bold and extra bold pepper picture shows a closer view, not a measured grade. Swap in photos of your own grades when you have them.

The films are 3D scenes made from these photos, not footage of your own lots.
