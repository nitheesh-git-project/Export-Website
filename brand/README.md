# Brand and packaging files

Both designs carry the name Pooja Traders. The file names keep the names of the two designs, Fourfold and Malnad & Coast.

- `fourfold-symbol.svg` and `malnad-coast-symbol.svg`: the two symbols, ready to scale to any size.
- `labels/`: the source of every label for both designs. `labels.cjs` makes the 19 packet labels, the back of the cashew packet and the 10 kg cashew bag. `art/` holds the crop and plant pictures they use. `sacks.cjs` makes the jute sack prints.

To make the label pictures again (needs Node and Playwright):

    node brand/labels/labels.cjs                  # every label, both designs
    node brand/labels/labels.cjs fourfold_pepper  # one label
    node brand/labels/sacks.cjs fourfold_sack malnad_sack

The pictures land in `brand/labels/out/`. Names, types, weights and colours are in `labels.cjs`. For each label there is a second picture, `_foil`, that shows the printer where the gold foil goes.

The packs on the site are these labels printed on photos of real pouches by computer. The sources of every photo and drawing are in the main `README.md`. Two arecanut photos need a credit wherever the packs are shown.

## Before you print

These pictures are 1,500 pixels wide, enough for the site and for a printed proof. For a full print run, ask your printer if they need larger photos, best of all of your own goods.

Fill in the blanks on the back label: company name and address, FSSAI licence number, barcode, nutrition values from a lab test, MRP, batch number and dates. Ask your printer for their cutting template, and have the final label checked against the current FSSAI and Legal Metrology rules.

The barcode and the QR box are samples only.
