# Brand and packaging files

Both designs carry the name Pooja Traders. The file names keep the names of the two designs, Fourfold and Malnad & Coast.

- `fourfold-symbol.svg` and `malnad-coast-symbol.svg`: the two symbols, ready to scale to any size.
- `labels/`: the source of every label, front and back, for both brands.

To make the label pictures again (needs Node and Playwright):

    node brand/labels/labels.cjs                  # every label
    node brand/labels/labels.cjs fourfold_pepper  # one label, front and back

The pictures land in `brand/labels/out/`. Names, grades, origins and tips are at the top of `labels.cjs`.

## Before you print

Fill in the blanks on the back label: company name and address, FSSAI licence number, barcode, nutrition values from a lab test, MRP, batch number and dates. Ask your printer for their cutting template, and have the final label checked against the current FSSAI and Legal Metrology rules.

The barcode and the QR box are samples only.
