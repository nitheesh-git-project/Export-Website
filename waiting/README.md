# Waiting for approval

New pictures for each product type, made on 30 Dec 2026. The sites do not use anything in this folder.

To put them on both sites after approval, from the project folder:

```
cp waiting/type-pictures/*.webp media/
git apply waiting/site-changes.patch
npm run build && node tools/product-list.mjs && npm run build
```

Then delete this folder.
