import { useState } from "react";
import { ArrowUpRight, ShoppingBag01 } from "@untitledui/icons";
import { discount, money, storeName, type Product } from "../lib/products";

/**
 * Dense marketplace grid: two columns on a phone, six on a wide screen,
 * with the whole card acting as the link — the way Meesho and Flipkart do it.
 * Column classes stay whole literals so Tailwind can see them.
 */
export const productGrid = (n: number): string =>
  n >= 5
    ? "grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6"
    : n === 4
      ? "grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4"
      : n === 3
        ? "grid-cols-2 gap-3 sm:grid-cols-3 lg:max-w-[860px]"
        : n === 2
          ? "grid-cols-2 gap-3 sm:max-w-[560px]"
          : "max-w-[260px]";

export function ProductCard({ p }: { p: Product }) {
  const [broken, setBroken] = useState(false);
  const off = discount(p);
  const hasLink = Boolean(p.link);
  const store = hasLink ? storeName(p.link) : "";

  const body = (
    <>
      <div className="relative aspect-square overflow-hidden bg-[var(--surface)]">
        {p.imageUrl && !broken ? (
          <img
            src={p.imageUrl}
            alt={p.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setBroken(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="grid h-full place-items-center text-[#D0D5DD]">
            <ShoppingBag01 size={40} />
          </div>
        )}
        {off > 0 && (
          <span className="absolute left-2 top-2 rounded-full bg-[var(--accent)] px-2 py-0.5 text-[12px] font-semibold text-white">
            {off}% off
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3">
        <h3 className="line-clamp-2 text-[13.5px] font-medium leading-[1.4] tracking-[-0.005em] text-[var(--ink)]">
          {p.title}
        </h3>
        {p.description && (
          <p className="mt-1 line-clamp-2 text-[12.5px] leading-[1.45] text-[var(--muted)]">
            {p.description}
          </p>
        )}

        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
          <span className="tnum text-[15px] font-semibold tracking-[-0.01em]">{money(p.price)}</span>
          {p.mrp && p.mrp > p.price && (
            <span className="tnum text-[12px] text-[var(--muted)] line-through">{money(p.mrp)}</span>
          )}
        </div>

        <div className="mt-auto pt-3">
          {hasLink ? (
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="flex w-full items-center justify-center gap-1 rounded-lg bg-[var(--accent)] px-2 py-2 text-center text-[13px] font-semibold leading-tight text-white transition-colors hover:bg-[#175CD3]"
            >
              Buy on {store}
              <ArrowUpRight size={14} />
            </a>
          ) : (
            <span
              title="Add a Link to this product in products.json"
              className="flex w-full cursor-not-allowed items-center justify-center rounded-lg border border-dashed border-[var(--line)] px-2 py-2 text-center text-[13px] font-semibold leading-tight text-[var(--muted)]"
            >
              Link missing
            </span>
          )}
        </div>
      </div>
    </>
  );

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-white">
      {body}
    </article>
  );
}
