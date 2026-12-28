"""Copies the selling prices and delivery charges from the "Sales" tab of the price sheet into src/prices.json.

    python3 -I tools/site-prices.py sheet.xlsx        (the sheet, downloaded as an Excel file)

Only the final prices are copied. Buying prices, profit and sellers never leave the sheet.
A price that is missing, odd, or jumps by more than half keeps its old value and is listed as KEPT.
"""
import datetime as D
import json
import pathlib
import sys

import openpyxl

OUT = pathlib.Path(__file__).resolve().parent.parent / 'src' / 'prices.json'
SIZES = ['100 g', '250 g', '1 kg']
# name in the sheet -> crop and type on the site
ON_SITE = {
    'Arecanut, whole, white chali': ('arecanut', 'Whole, white chali'),
    'Arecanut, split nuts': ('arecanut', 'Split nuts'),
    'Black pepper, bold': ('black-pepper', 'Whole black peppercorns'),
    'White pepper': ('black-pepper', 'Whole white pepper'),
    'Cardamom, green pods, 8 mm': ('cardamom', 'Whole green pods'),
    'Cardamom seeds': ('cardamom', 'Seeds'),
    'Coffee, roasted beans': ('coffee', 'Roasted beans'),
    'Coffee, filter powder': ('coffee', 'Filter powder'),
    'Cashew, whole W320': ('cashew', 'Whole kernels, W320'),
    'Cashew, whole W240': ('cashew', 'Whole kernels, W240'),
    'Cashew, splits': ('cashew', 'Splits'),
}


def number(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool)


ws = openpyxl.load_workbook(sys.argv[1], data_only=True)['Sales']
head = [str(c.value or '').strip() for c in ws[4]]
wanted = ('Product', 'Quantity', 'Price to show on the site', 'Delivery, added at checkout')
gone = [x for x in wanted if x not in head]
if gone:
    sys.exit(f'STOP: headings missing in row 4 of the Sales tab: {gone}. Nothing was written.')
cols = [head.index(x) for x in wanted]

found, send = {}, {'small': set(), 'kg': set()}
for row in ws.iter_rows(min_row=5, values_only=True):
    name, size, price, charge = (row[c] for c in cols)
    if name in ON_SITE and size in SIZES:
        found.setdefault(name, {})[size] = price
        if number(charge):
            send['kg' if size == '1 kg' else 'small'].add(charge)

old = json.loads(OUT.read_text('utf-8')) if OUT.exists() else {'prices': {}, 'delivery': {}}
kept, changed, prices = [], [], {}
for name, (crop, kind) in ON_SITE.items():
    was = old['prices'].get(crop, {}).get(kind)
    now = [found.get(name, {}).get(s) for s in SIZES]
    if all(number(v) and 10 <= v <= 20000 for v in now) and now[0] < now[1] < now[2]:
        now = [round(v) for v in now]
        if was and any(not a / 1.5 <= b <= a * 1.5 for a, b in zip(was, now)):
            kept.append(f'{name}: {was} to {now} is too big a jump')
            now = was
    elif was:
        kept.append(f'{name}: the sheet has {now}')
        now = was
    else:
        now = None  # no price yet, so the site says "Price on request"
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
