"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export function Header() {
  const { itemCount, toggleCart } = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-white/40 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-sm font-bold uppercase tracking-[0.25em] text-white">
            AM
          </div>
          <div>
            <p className="font-serif text-xl text-ink">Atelier Market</p>
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500">
              Shopify frontend sample
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-3">
          <Link
            href="/"
            className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-white hover:text-ink"
          >
            Catalog
          </Link>
          <button
            type="button"
            onClick={toggleCart}
            className="inline-flex items-center gap-3 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            aria-label={`Open cart with ${itemCount} items`}
          >
            Cart
            <span className="rounded-full bg-white/15 px-2 py-1 text-xs">{itemCount}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
