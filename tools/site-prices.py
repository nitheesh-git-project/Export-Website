"""Copies the selling prices and delivery charges from the price sheet into src/prices.json.

    python3 -I tools/site-prices.py sheet.xlsx        (the sheet, downloaded as an Excel file)

Cashew comes from the table with an "Our selling price" column, every other crop from the "Sales" tab. Only the final prices are copied.
Buying prices, profit and sellers never leave the sheet.
A price that is missing, odd, or jumps by more than half keeps its old value and is listed as KEPT.
"""
import datetime as D
import json
import pathlib
import sys

import openpyxl

OUT = pathlib.Path(__file__).resolve().parent.parent / 'src' / 'prices.json'
SIZES = ['100 g', '250 g', '1 kg']
CARDAMOM = ['50 g', *SIZES]
# name in the sheet -> crop, type on the site, packet sizes
ON_SITE = {
    'Cashew Nuts': ('cashew', 'Cashew nuts', ['100 g', '250 g', '500 g', '1 kg']),
    'Premium Cashew Nuts': ('cashew', 'Premium cashew nuts', SIZES),
    'Jumbo Cashew Nuts': ('cashew', 'Jumbo cashew nuts', ['100 g', '200 g', '500 g', '1 kg']),
    'Cashew Splits': ('cashew', 'Splits', SIZES),
    'Cashew Pieces': ('cashew', 'Pieces', ['100 g', '250 g', '500 g', '1 kg']),
    'Arecanut, whole, white chali': ('arecanut', 'Whole, white chali', SIZES),
    'Arecanut, split nuts': ('arecanut', 'Split nuts', SIZES),
    'Arecanut, Red Rashi and Api': ('arecanut', 'Red Rashi and Api', SIZES),
    'Arecanut, diamond cut chips': ('arecanut', 'Diamond cut chips', SIZES),
    'Black pepper, whole peppercorns': ('black-pepper', 'Whole black peppercorns', SIZES),
    'Black pepper, bold': ('black-pepper', 'Black pepper, bold', SIZES),
    'Black pepper, extra bold': ('black-pepper', 'Black pepper, extra bold', SIZES),
    'White pepper': ('black-pepper', 'Whole white pepper', SIZES),
    'Cardamom, green pods, 8 mm': ('cardamom', 'Green pods, 8 mm bold', CARDAMOM),
    'Cardamom, green pods, 7 mm': ('cardamom', 'Green pods, 7 mm', CARDAMOM),
    'Cardamom, green pods, 6 mm': ('cardamom', 'Green pods, 6 mm', CARDAMOM),
    'Cardamom seeds': ('cardamom', 'Seeds', CARDAMOM),
    'Coffee, roasted beans': ('coffee', 'Roasted beans', SIZES),
    'Coffee, filter powder': ('coffee', 'Filter powder', SIZES),
}


def number(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool)


book = openpyxl.load_workbook(sys.argv[1], data_only=True)
found, send = {}, {'small': set(), 'kg': set()}


def read(tab, product, size, price, charge, crops):
    """Reads name, packet size, price and delivery below the row that holds these four headings."""
    want, cols = (product, size, price, charge), None
    for row in book[tab].iter_rows(values_only=True):
        head = [str(v or '').strip() for v in row]
        if all(x in head for x in want):
            cols = [head.index(x) for x in want]
        elif cols:
            name, pack, cost, courier = (row[c] for c in cols)
            if number(pack):
                pack = '1 kg' if pack == 1000 else f'{pack:g} g'
            if name in ON_SITE and ON_SITE[name][0] in crops and pack in ON_SITE[name][2]:
                found.setdefault(name, {}).setdefault(pack, cost)
                # 500 g costs more to send than the small packs, and the site works that out from these two
                if number(courier) and pack != '500 g':
                    send['kg' if pack == '1 kg' else 'small'].add(courier)
    if not cols:
        sys.exit(f'STOP: headings {want} not found. Nothing was written.')


crops = {crop for crop, _, _ in ON_SITE.values()}
read('Sales', 'Product', 'Quantity', 'Price to show on the site', 'Delivery, added at checkout', crops - {'cashew'})
cashew = ('Product', 'Pack', 'Our selling price', 'Delivery to customer')
tabs = [w.title for w in book if any(set(cashew) <= {str(v or '').strip() for v in row} for row in w.iter_rows(values_only=True))]
if len(tabs) != 1:
    sys.exit(f'STOP: found {len(tabs)} tabs with a table of cashew selling prices, expected one. Nothing was written.')
read(tabs[0], *cashew, {'cashew'})

old = json.loads(OUT.read_text('utf-8')) if OUT.exists() else {'prices': {}, 'delivery': {}}
kept, changed, prices = [], [], {}
for name, (crop, kind, sizes) in ON_SITE.items():
    was = old['prices'].get(crop, {}).get(kind)
    now = {s: found.get(name, {}).get(s) for s in sizes}
    v = list(now.values())
    if all(number(x) and 10 <= x <= 20000 for x in v) and all(a < b for a, b in zip(v, v[1:])):
        now = {s: round(x) for s, x in now.items()}
        if was and any(s in was and not was[s] / 1.5 <= x <= was[s] * 1.5 for s, x in now.items()):
            kept.append(f'{name}: {was} to {now} is too big a jump')
            now = was
    elif was:
        kept.append(f'{name}: the sheet has {now}')
        now = was
    else:
        kept.append(f'{name}: no price yet, the sheet has {now}')
        now = None  # so the site says "Price on request"
    if now != was:
        changed.append(f'{name}: {was} to {now}')
    prices.setdefault(crop, {})[kind] = now
if any(next(iter(kinds.values())) is None for kinds in prices.values()):
    sys.exit('STOP: the first type of every crop needs a price. Nothing was written.')

delivery = {}
for k, seen in send.items():
    was, v = old['delivery'].get(k), next(iter(seen)) if len(seen) == 1 else None
    if v is not None and 0 < v <= 2000 and (not was or was / 2 <= v <= was * 2):
        delivery[k] = round(v)
    elif was:
        delivery[k] = was
        kept.append(f'delivery {k}: the sheet has {sorted(seen)}')
    else:
        sys.exit(f'STOP: no clear delivery charge for {k}: {sorted(seen)}. Nothing was written.')
    if delivery[k] != was:
        changed.append(f'delivery {k}: {was} to {delivery[k]}')
if delivery['small'] > delivery['kg']:
    sys.exit('STOP: small packs cost more to send than 1 kg. Nothing was written.')

today = (D.datetime.now(D.timezone.utc) + D.timedelta(hours=5.5)).strftime('%d/%m/%Y')
OUT.write_text(json.dumps({'updated': today, 'delivery': delivery, 'prices': prices}, ensure_ascii=False, indent=2) + '\n', 'utf-8')
for x in changed:
    print('CHANGED', x)
for x in kept:
    print('KEPT', x)
print(f'{len(changed)} changed, {len(kept)} kept, checked on {today}')
