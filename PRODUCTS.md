# Products — data file & format

Everything the shop shows comes from **one file**:

```
public/products.json
```

Edit it, commit, push. Vercel rebuilds and the shop updates. There is no admin
panel, no database and no login — the file *is* the CMS.

> ⚠️ The file ships with **three example products** pointing at
> `example.com`. Replace them with your own before you share your link.

---

## Format

A single JSON **array**. One object per product:

```json
[
  {
    "Sr no": 1,
    "Image url(1:1)": "https://example.com/photo.jpg",
    "Title": "Oversized Cotton T-Shirt",
    "Price": 1299,
    "Mrp": 1999,
    "Link": "https://example.com/product"
  }
]
```

### Fields

| Field | Required | What it does |
|---|---|---|
| **`Sr no`** | yes | Serial number. **This is the display order** — lowest first. |
| **`Image url(1:1)`** | no | A **square (1:1)** image URL. Anything else is cropped to square. Missing → placeholder box. |
| **`Title`** | yes | Product name. Long titles are clamped to two lines. |
| **`Price`** | yes | Selling price in ₹. `499`, `"499"`, `"₹499"` and `"1,299"` all work. |
| **`Mrp`** | no | Original price. Only used when it's **higher** than `Price` — it adds the strike-through and the **% off** badge. |
| **`Link`** | yes | Where **Buy** sends people. `amazon.in/dp/B0X` is fine — `https://` is added for you. |

### Field names are forgiving

The parser ignores case, spaces, punctuation and anything in brackets, so all of
these are read as the image field:

```
"Image url(1:1)"   "image url"   "imageUrl"   "image_url"   "Image"
```

Same for the rest — `"sr no"`, `"SR NO"`, `"srNo"` → `Sr no`; `"mrp"`, `"Mrp"`,
`"MRP"` → `Mrp`. Spelling a key slightly differently won't break the page.

**Values** that can't be understood are skipped rather than crashing: a missing
title hides that product, a bad price shows as `—`, a broken image falls back to
a placeholder icon.

---

## Rules of thumb

1. **Keep valid JSON.** A missing comma is the most common mistake — paste the
   file into a JSON validator (or any editor with JSON support) before pushing.
2. **One image, square, hosted somewhere stable** (your own server, or a CDN).
   Data URLs work too but make the file large.
3. **`Mrp` must be higher than `Price`** or the discount badge won't show.
4. **Reordering** = renumbering `Sr no`. The file order doesn't matter.
5. **Removing a product** = deleting its object.

---

## Example: adding a product

```json
{
  "Sr no": 4,
  "Image url(1:1)": "https://cdn.yoursite.com/bag.jpg",
  "Title": "Leather Crossbody Bag",
  "Price": 1499,
  "Mrp": 2499,
  "Link": "https://www.flipkart.com/your-product/p/itm"
}
```

Append it to the array (mind the comma after the previous object), save, commit,
push. The shop shows it within a minute.

---

## Where it's read

`src/lib/products.ts` exports `fetchProducts()`, which requests
`./products.json` from the same origin and normalises it with the rules above.
`src/App.tsx` calls it once on load. If the request fails the shop shows a
retry message instead of an empty page.

The whole path is: **your JSON file → `fetchProducts()` → cards on the site.**
