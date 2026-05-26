import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { getProducts } from "@/lib/shopify";

export default async function HomePage() {
  const result = await getProducts();

  return (
    <div className="pb-20">
      <Hero featuredHandle={result.products[0]?.handle} />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-pine">
              Curated drop
            </p>
            <h2 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
              Storefront collection preview
            </h2>
          </div>
          <div className="text-sm text-slate-600">
            Source:
            <span className="ml-2 rounded-full bg-white px-3 py-1 font-medium text-ink shadow-sm">
              {result.source === "shopify" ? "Shopify Storefront API" : "Local mock data"}
            </span>
          </div>
        </div>
        <ProductGrid
          products={result.products}
          errorMessage={result.error}
          source={result.source}
        />
      </section>
    </div>
  );
}
