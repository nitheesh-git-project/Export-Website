# Export website

Two complete designs for **Pooja Traders**, selling cashew, arecanut, black pepper, cardamom and coffee, from 100 g packets to trade sacks. Both show the same name. Fourfold and Malnad & Coast are only the names of the two designs, so pick one before launch.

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

- The films and packs are 3D renders and the photos are stock. Swap in your own by replacing the files in `media/` with the same names.
- Orders, price requests and farmers' offers open as a ready written WhatsApp message or email. Online payment is not connected yet.
- The basket is kept in the visitor's own browser.
- The limits on the product pages come from Indian standards (FSSAI, IS 1798, Agmark, Coffee Board). They are the limits you promise to pack to, so check that your lots meet them.
- Harvest months, best before periods and the GST rates need your own check.

## Photo sources

The films, pack labels and close-ups are built from these photos. Swap in photos of your own goods when you have them.

| Used for | Source | Terms |
| --- | --- | --- |
| Black and white pepper | Pexels photo 33948998 | Pexels licence |
| Pepper close-up | Pexels photo 5001423 | Pexels licence |
| Cardamom pods (film, packs, close-up and page photo) | Pexels photo 10487768 | Pexels licence |
| Cardamom seeds inside the pod | Pexels photo 19986442 | Pexels licence |
| Coffee bean | Pexels photo 33788268 | Pexels licence |
| Ground coffee | Pexels photo 5908468 | Pexels licence |
| Cashew (fine skin grain in the film) | Pexels photo 6803749 | Pexels licence |
| Cashew (kernel, split halves, close-ups) | Pexels photo 4663476 | Pexels licence |
| Arecanut skin and cut faces | K.E. Clancy, USDA APHIS PPQ, from the Fruit and Seed Family ID on idtools.org | No terms stated on the page. Confirm before launch or replace |
| Areca palm in "Where it grows" | Pexels photo 35536889 (taken in Bangladesh, not your own farm) | Pexels licence |
| Ripe areca fruit | Pexels photo 37636717 | Pexels licence |

The pictures of red boiled arecanut and green coffee are the same nuts and beans with the colour changed. Diamond cut arecanut and cashew pieces are the same 3D nuts, cut smaller. The four black pepper and three cardamom size pictures show the same crop at different sizes, so swap in photos of your own grades when you have them.

The films are 3D scenes made from these photos, not footage of your own lots.
