import { useEffect, useState } from "react";

/** one product, as read from public/products.json */
export interface Product {
  /** serial number — also the display order, lowest first */
  srNo: number;
  /** square (1:1) image URL; empty shows a placeholder */
  imageUrl: string;
  title: string;
  /** optional — shown under the title on the product page */
  description?: string;
  /** selling price in ₹ */
  price: number;
  /** original price — only used when higher than price */
  mrp?: number;
  /** where the Buy button sends people; empty disables it */
  link: string;
}

export type LoadState = "loading" | "ready" | "error";

export const CURRENCY = "INR";

const fmt = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: CURRENCY,
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});
export const money = (n: number): string => fmt.format(n);

export const discount = (p: Product): number =>
  p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;

/** accepts "amazon.in/dp/…" or a full URL; returns "" when it isn't usable */
export function normaliseLink(input: string): string {
  const v = input.trim();
  if (!v) return "";
  try {
    const u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(v) ? v : `https://${v}`);
    if (u.protocol !== "http:" && u.protocol !== "https:") return "";
    if (!u.hostname.includes(".")) return "";
    return u.href;
  } catch {
    return "";
  }
}

const STORES: [RegExp, string][] = [
  [/(^|\.)(amazon\.[a-z.]+|amzn\.(to|in|eu)|a\.co)$/, "Amazon"],
  [/(^|\.)(flipkart\.com|fkrt\.(it|cc))$/, "Flipkart"],
  [/(^|\.)meesho\.com$/, "Meesho"],
  [/(^|\.)myntra\.com$/, "Myntra"],
  [/(^|\.)ajio\.com$/, "Ajio"],
  [/(^|\.)nykaa\.com$/, "Nykaa"],
  [/(^|\.)shopsy\.in$/, "Shopsy"],
];
const SECOND_LEVEL = ["co", "com", "org", "net", "gov", "ac"];

/** "Buy on ___" — a known store name, or the site's own name */
export function storeName(link: string): string {
  try {
    const host = new URL(link).hostname.toLowerCase().replace(/^www\./, "");
    for (const [re, name] of STORES) if (re.test(host)) return name;
    const parts = host.split(".");
    const pick =
      parts.length > 2 && SECOND_LEVEL.includes(parts[parts.length - 2])
        ? parts[parts.length - 3]
        : parts.length > 1
          ? parts[parts.length - 2]
          : parts[0];
    return pick.charAt(0).toUpperCase() + pick.slice(1);
  } catch {
    return "the store";
  }
}

/* --------------------- reading public/products.json --------------------- */

/** "Image url(1:1)" → "imageurl", "Sr no" → "srno" — case, spaces and punctuation ignored */
const norm = (k: string): string =>
  k
    .replace(/\([^)]*\)/g, "")
    .replace(/[^a-z0-9]/gi, "")
    .toLowerCase();

/** every spelling we accept for each field — see PRODUCTS.md */
const ALIASES: Record<string, string[]> = {
  srNo: ["srno", "sr", "sno", "no", "serial", "order", "id"],
  imageUrl: ["imageurl", "image", "img", "photo", "thumbnail", "pic"],
  title: ["title", "name", "product", "productname", "item"],
  description: ["description", "details", "about", "desc"],
  price: ["price", "sellingprice", "saleprice", "rate", "amount"],
  mrp: ["mrp", "oldprice", "originalprice", "listprice", "was"],
  link: ["link", "url", "productlink", "buylink", "href", "shopurl"],
};

function pick(raw: Record<string, unknown>, field: keyof typeof ALIASES): unknown {
  const wanted = ALIASES[field];
  for (const [k, v] of Object.entries(raw)) {
    if (wanted.includes(norm(k))) return v;
  }
  return undefined;
}

/** "₹1,299", "1,299", 1299 and "1299/-" all become 1299 */
const parseAmount = (v: unknown): number | undefined => {
  if (typeof v === "number" && isFinite(v) && v > 0) return v;
  if (typeof v !== "string") return undefined;
  const n = Number(v.replace(/[^\d.]/g, ""));
  return isFinite(n) && n > 0 ? n : undefined;
};

function read(raw: unknown, index: number): Product | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const o = raw as Record<string, unknown>;

  const titleValue = pick(o, "title");
  const title = typeof titleValue === "string" ? titleValue.trim() : "";
  const price = parseAmount(pick(o, "price"));
  if (!title || !price) return null; // hide anything we can't show rather than break the page

  const linkValue = pick(o, "link");
  const imageValue = pick(o, "imageUrl");
  const descValue = pick(o, "description");
  const srValue = parseAmount(pick(o, "srNo"));
  const mrpValue = parseAmount(pick(o, "mrp"));

  return {
    srNo: srValue ?? index + 1,
    imageUrl: typeof imageValue === "string" ? imageValue.trim() : "",
    title,
    ...(typeof descValue === "string" && descValue.trim() ? { description: descValue.trim() } : {}),
    price,
    ...(mrpValue && mrpValue > price ? { mrp: mrpValue } : {}),
    link: typeof linkValue === "string" ? normaliseLink(linkValue) : "",
  };
}

/**
 * Accepts a bare array or `{ "products": [...] }`, sorts by Sr no, and drops
 * entries it can't understand instead of failing the whole file.
 */
export function parseProducts(text: string): Product[] {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("products.json isn't valid JSON — check for a missing comma or quote.");
  }

  const list = Array.isArray(data)
    ? data
    : data && typeof data === "object" && Array.isArray((data as { products?: unknown[] }).products)
      ? (data as { products: unknown[] }).products
      : null;
  if (!list) throw new Error("products.json should be a JSON array of products.");

  return list
    .map((raw, i) => read(raw, i))
    .filter((p): p is Product => p !== null)
    .sort((a, b) => a.srNo - b.srNo);
}

/** fetches the file from the same origin; never resolves to a crash */
export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch("./products.json", { cache: "no-cache" });
  if (!res.ok) throw new Error(`products.json returned ${res.status}`);
  return parseProducts(await res.text());
}

export function useProducts(): { items: Product[]; state: LoadState; retry: () => void } {
  const [items, setItems] = useState<Product[]>([]);
  const [state, setState] = useState<LoadState>("loading");
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    let alive = true;
    setState("loading");
    fetchProducts()
      .then((p) => {
        if (alive) {
          setItems(p);
          setState("ready");
        }
      })
      .catch(() => {
        if (alive) setState("error");
      });
    return () => {
      alive = false;
    };
  }, [nonce]);

  return { items, state, retry: () => setNonce((n) => n + 1) };
}
