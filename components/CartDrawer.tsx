"use client";

import Image from "next/image";
import Link from "next/link";
import { formatMoney } from "@/lib/format-money";
import { useCart } from "./CartProvider";

export function CartDrawer() {
  const { closeCart, isOpen, items, removeItem, subtotal, updateQuantity } = useCart();
  const currencyCode = items[0]?.price.currencyCode ?? "USD";

  return (
    <>
      <div
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm transition ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeCart}
      />
      <aside
        aria-labelledby="cart-drawer-title"
        aria-modal="true"
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
      >
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-pine">
              Frontend cart
            </p>
            <h2 id="cart-drawer-title" className="mt-1 font-serif text-2xl text-ink">
              Your bag
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="rounded-full border border-stone-300 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-stone-400 hover:text-ink"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="rounded-[1.5rem] border border-dashed border-stone-300 bg-sand/60 p-8 text-center">
              <p className="font-serif text-2xl text-ink">Cart is empty</p>
              <p className="mt-2 text-sm text-slate-600">
                Add a product to demonstrate the cart state architecture.
              </p>
              <Link
                href="/"
                onClick={closeCart}
                className="mt-6 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Browse products
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="rounded-[1.5rem] border border-stone-200 p-4 shadow-sm"
                >
                  <div className="flex gap-4">
                    <div className="relative aspect-square h-24 overflow-hidden rounded-2xl bg-sand">
                      <Image
                        fill
                        alt={item.image.altText}
                        className="object-cover"
                        sizes="96px"
                        src={item.image.url}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <Link
                            href={`/products/${item.productHandle}`}
                            onClick={closeCart}
                            className="font-semibold text-ink transition hover:text-pine"
                          >
                            {item.productTitle}
                          </Link>
                          <p className="mt-1 text-sm text-slate-500">{item.variantTitle}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="text-sm text-slate-500 transition hover:text-red-500"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-4">
                        <div className="inline-flex items-center rounded-full border border-stone-300">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="px-3 py-2 text-sm"
                            aria-label={`Decrease quantity for ${item.productTitle}`}
                          >
                            -
                          </button>
                          <span className="min-w-10 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-3 py-2 text-sm"
                            aria-label={`Increase quantity for ${item.productTitle}`}
                          >
                            +
                          </button>
                        </div>
                        <p className="font-semibold text-ink">
                          {formatMoney(
                            Number(item.price.amount) * item.quantity,
                            item.price.currencyCode
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-stone-200 px-6 py-5">
          <div className="mb-4 flex items-center justify-between text-sm text-slate-600">
            <span>Subtotal</span>
            <span className="font-semibold text-ink">
              {formatMoney(subtotal, currencyCode)}
            </span>
          </div>
          <button
            type="button"
            className="w-full rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Checkout placeholder
          </button>
          <p className="mt-3 text-center text-xs text-slate-500">
            Intentionally frontend-only. This state is structured so it can be extended
            into Shopify cart or checkout mutations.
          </p>
        </div>
      </aside>
    </>
  );
}
