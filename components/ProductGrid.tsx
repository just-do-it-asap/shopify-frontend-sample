import type { ProductSource } from "@/lib/shopify";
import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

type ProductGridProps = {
  products: Product[];
  source: ProductSource;
  errorMessage?: string;
};

export function ProductGrid({ products, source, errorMessage }: ProductGridProps) {
  return (
    <div id="catalog">
      {errorMessage ? (
        <div className="mb-6 rounded-[1.5rem] border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
          Shopify data could not be loaded, so the UI fell back to local mock products.
          <span className="mt-1 block text-amber-800/80">{errorMessage}</span>
        </div>
      ) : null}

      {products.length === 0 ? (
        <div className="rounded-[1.75rem] border border-dashed border-stone-300 bg-white/70 px-6 py-12 text-center">
          <p className="font-serif text-2xl text-ink">No products returned</p>
          <p className="mt-2 text-sm text-slate-600">
            Check the Storefront API token, store domain, and permissions if you expected
            live data.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <p className="mt-6 text-xs uppercase tracking-[0.2em] text-slate-500">
        Rendering from {source === "shopify" ? "live Shopify data" : "mock catalog data"}
      </p>
    </div>
  );
}
