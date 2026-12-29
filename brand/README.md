# Brand and packaging files

Both designs carry the name Pooja Traders. The file names keep the names of the two designs, Fourfold and Malnad & Coast.

- `fourfold-symbol.svg` and `malnad-coast-symbol.svg`: the two symbols, ready to scale to any size.
- `labels/`: the source of every label for both designs. `labels.cjs` makes the packet labels, front and back, and the 10 kg bag. `sacks.cjs` makes the jute sack prints. `beds/` holds the pictures of the crop seen through each window.

To make the label pictures again (needs Node and Playwright):

    node brand/labels/labels.cjs         # every packet and the 10 kg bag
    node brand/labels/labels.cjs pepper  # one type, front and back, both designs
    node brand/labels/sacks.cjs fourfold_sack malnad_sack

The pictures land in `brand/labels/out/`. Names, types, colours, origins and tips are at the top of `labels.cjs`. For each packet there are two extra pictures, `_win` and `_foil`: they show the printer where the clear window and the gold foil go.

## Before you print

Fill in the blanks on the back label: company name and address, FSSAI licence number, barcode, nutrition values from a lab test, MRP, batch number and dates. Ask your printer for their cutting template, and have the final label checked against the current FSSAI and Legal Metrology rules.

The barcode and the QR box are samples only.
