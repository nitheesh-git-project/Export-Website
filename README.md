# Export website

Two complete designs for one business selling arecanut, black pepper, coffee and cashew, from 100 g packets to trade sacks.

- **Fourfold**: dark and cinematic
- **Malnad & Coast**: heritage colours, arches and block print borders

Both share the same products, prices and features. Only the look and the words differ.

## See it on your computer

You need Node 20 or newer. Nothing else to install.

    npm run build
    npm start

Then open http://localhost:4173/fourfold/ or http://localhost:4173/malnad-coast/

## What to change before launch

Open `src/content.mjs`:

- `contact`: phone, WhatsApp number, email and address. Anything left empty shows as "To be added".
- `registrations`: FSSAI, GSTIN, Import Export Code and Spices Board numbers.
- `products`: names, origins, types, prices and pack weights. The prices are samples. Put your own in, then set `samplePrices` to `false`.

The packaging design, label sources and symbols are in `brand/`.

The brand names, headlines and colours are in `src/brands.mjs`, `src/fourfold.css` and `src/malnad.css`.

## Good to know

- The films and packs are 3D renders and some photos are stock. Swap in your own footage by replacing the files in `media/` with the same names.
- Orders and quotes open as a ready written WhatsApp message or email. Online payment is not connected yet.
- The basket is kept in the visitor's own browser.

## Photo sources

The films, pack labels and close-ups are built from these photos. Swap in photos of your own goods when you have them.

| Used for | Source | Terms |
| --- | --- | --- |
| Black and white pepper | Pexels photo 33948998 | Pexels licence |
| Pepper close-up | Pexels photo 5001423 | Pexels licence |
| Coffee bean | Pexels photo 33788268 | Pexels licence |
| Ground coffee | Pexels photo 5908468 | Pexels licence |
| Cashew (fine skin grain in the film) | Pexels photo 6803749 | Pexels licence |
| Cashew (kernel, split halves, close-ups) | Pexels photo 4663476 | Pexels licence |
| Arecanut skin and cut faces | K.E. Clancy, USDA APHIS PPQ, from the Fruit and Seed Family ID on idtools.org | No terms stated on the page. Confirm before launch or replace |

The films are 3D scenes made from these photos, not footage of your own lots.
