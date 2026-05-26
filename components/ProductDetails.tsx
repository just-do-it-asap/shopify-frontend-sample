"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { formatMoney, formatMoneyRange } from "@/lib/format-money";
import type { Product, ProductVariant } from "@/lib/types";
import { useCart } from "./CartProvider";

type ProductDetailsProps = {
  product: Product;
  source: "shopify" | "mock";
  errorMessage?: string;
};

export function ProductDetails({
  product,
  source,
  errorMessage
}: ProductDetailsProps) {
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id ?? "");
  const { addItem } = useCart();

  const selectedVariant = useMemo<ProductVariant | undefined>(
    () => product.variants.find((variant) => variant.id === selectedVariantId) ?? product.variants[0],
    [product.variants, selectedVariantId]
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-white/80 shadow-card">
        <div className="relative aspect-[4/5] bg-sand">
          <Image
            fill
            priority
            alt={product.featuredImage.altText}
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
            src={product.featuredImage.url}
          />
        </div>
      </div>

      <div className="rounded-[2rem] border border-white/60 bg-white/85 p-6 shadow-card sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-mist px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-pine">
            {source === "shopify" ? "Live Shopify product" : "Mock fallback product"}
          </span>
          {selectedVariant?.availableForSale ? (
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              In stock
            </span>
          ) : (
            <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-medium text-rose-700">
              Out of stock
            </span>
          )}
        </div>

        <h1 className="mt-4 font-serif text-4xl text-ink">{product.title}</h1>
        <p className="mt-4 text-xl font-semibold text-pine">
          {selectedVariant
            ? formatMoney(Number(selectedVariant.price.amount), selectedVariant.price.currencyCode)
            : formatMoneyRange(
                product.priceRange.minVariantPrice,
                product.priceRange.maxVariantPrice
              )}
        </p>

        <div
          className="prose-copy mt-6 text-base leading-7 text-slate-600"
          dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
        />

        {errorMessage ? (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            The live Shopify request failed, so this page is rendering a local product fallback.
            <span className="mt-1 block text-amber-800/80">{errorMessage}</span>
          </div>
        ) : null}

        <div className="mt-8">
          <label
            htmlFor="variant-selector"
            className="mb-3 block text-sm font-semibold uppercase tracking-[0.18em] text-slate-500"
          >
            Variant
          </label>
          <select
            id="variant-selector"
            value={selectedVariantId}
            onChange={(event) => setSelectedVariantId(event.target.value)}
            className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm text-ink outline-none ring-0 transition focus:border-pine"
          >
            {product.variants.map((variant) => (
              <option key={variant.id} value={variant.id}>
                {variant.title} ·{" "}
                {formatMoney(Number(variant.price.amount), variant.price.currencyCode)}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          disabled={!selectedVariant || !selectedVariant.availableForSale}
          onClick={() => selectedVariant && addItem(product, selectedVariant)}
          className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-ink px-5 py-4 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}
