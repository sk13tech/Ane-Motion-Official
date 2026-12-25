import { useMemo, useState } from "react";
import { SearchLg, ShoppingBag01 } from "@untitledui/icons";
import { type LoadState, type Product } from "../lib/products";
import { ProductCard, productGrid } from "./ProductCard";
import { Container, Reveal, btnGhost, field } from "./ui";

/** compact header — the products, not the title, are the point of this page */
export function Shop({
  items,
  state,
  retry,
}: {
  items: Product[];
  state: LoadState;
  retry: () => void;
}) {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();

  /** title, description and price all match — "1299" finds a ₹1,299 product */
  const visible = useMemo(() => {
    if (!query) return items;
    return items.filter((p) =>
      `${p.title} ${p.description ?? ""} ${p.price}`.toLowerCase().includes(query),
    );
  }, [query, items]);

  const searching = query.length > 0;
  const clear = () => setQ("");

  const header = (
    <div>
      {/* title and search on one row, centred against each other */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <div>
          <p className="label text-[var(--accent-ink)]">Shop</p>
          <h1 className="mt-1.5 text-[30px] font-semibold leading-tight tracking-[-0.02em] sm:text-[38px]">
            Shop the picks
          </h1>
        </div>

          {items.length > 0 && (
            <div className="relative w-full sm:w-72">
              <SearchLg
                size={18}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
              />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search products"
                aria-label="Search products"
                // the native ✕ on type="search" would duplicate ours
                className={`${field} pr-10 pl-10 [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden`}
              />
              {searching && (
                <button
                  type="button"
                  onClick={clear}
                  aria-label="Clear search"
                  title="Clear search"
                  className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          )}
        </div>

        <p className="mt-3 max-w-xl text-[15px] leading-6 text-[var(--muted)]">
          Tap Buy to open the store and check out there.
        </p>
      </div>
  );

  if (state === "loading") {
    return (
      <Container className="pb-16 pt-10 sm:pb-24 sm:pt-14">
        {header}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:max-w-[860px]" aria-busy="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className="overflow-hidden rounded-xl border border-[var(--line)] bg-white">
              <div className="aspect-square animate-pulse bg-[var(--surface)]" />
              <div className="space-y-2 p-3">
                <div className="h-3.5 w-4/5 animate-pulse rounded bg-[var(--surface)]" />
                <div className="h-4 w-1/3 animate-pulse rounded bg-[var(--surface)]" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    );
  }

  if (state === "error") {
    return (
      <Container className="pb-16 pt-10 sm:pb-24 sm:pt-14">
        {header}
        <div className="mx-auto mt-16 grid max-w-md place-items-center text-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]">
            <ShoppingBag01 size={26} />
          </span>
          <h2 className="mt-5 text-xl font-semibold tracking-[-0.01em]">Products couldn&apos;t be loaded</h2>
          <p className="mt-2 text-[15px] leading-6 text-[var(--muted)]">
            The shop reads <code className="rounded bg-[var(--surface)] px-1.5 py-0.5 text-[13px]">products.json</code>{" "}
            — it may be missing, or not valid JSON.
          </p>
          <button type="button" onClick={retry} className={`${btnGhost} mt-6`}>
            Try again
          </button>
        </div>
      </Container>
    );
  }

  if (items.length === 0) {
    return (
      <Container className="pb-16 pt-10 sm:pb-24 sm:pt-14">
        {header}
        <div className="mx-auto grid max-w-md place-items-center py-20 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]">
            <ShoppingBag01 size={26} />
          </span>
          <h2 className="mt-5 text-xl font-semibold tracking-[-0.01em]">New products are on the way</h2>
          <p className="mt-2 text-[15px] leading-6 text-[var(--muted)]">
            Nothing is listed just yet. Follow a channel to hear about it first.
          </p>
          <a href="#/" className={`${btnGhost} mt-6`}>
            Back to channels
          </a>
        </div>
      </Container>
    );
  }

  return (
    <Container className="pb-16 pt-10 sm:pb-24 sm:pt-14">
      {header}

      {visible.length === 0 ? (
        <div className="mx-auto max-w-md py-20 text-center">
          <h2 className="text-xl font-semibold tracking-[-0.01em]">No matches for “{q}”</h2>
          <button type="button" onClick={() => setQ("")} className={`${btnGhost} mt-5`}>
            Clear search
          </button>
        </div>
      ) : (
        <>
          {searching && (
            <p className="label mb-4 text-[var(--muted)]">
              {visible.length} {visible.length === 1 ? "match" : "matches"} for “{q.trim()}”
            </p>
          )}
          <div className={`mt-8 grid ${productGrid(visible.length)}`}>
            {visible.map((p) => (
              <Reveal key={p.srNo}>
                <ProductCard p={p} />
              </Reveal>
            ))}
          </div>
          <p className="mt-10 max-w-xl text-sm leading-6 text-[var(--muted)]">
            You complete your purchase on the seller&apos;s own website. Prices and availability are set by the
            seller and can change.
          </p>
        </>
      )}
    </Container>
  );
}
