import Link from "next/link";

type HeroProps = {
  featuredHandle?: string;
};

export function Hero({ featuredHandle }: HeroProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-white/50 bg-hero-glow bg-ink px-6 py-12 text-white shadow-card sm:px-10 lg:px-12 lg:py-16">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.08),transparent_38%,rgba(255,255,255,0.05))]" />
        <div className="relative grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.26em] text-white/70">
              Senior frontend engineering sample
            </p>
            <h1 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
              A polished Shopify-ready storefront with API fallback resilience.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
              This demo focuses on the layer a senior frontend engineer owns in
              practice: composable React architecture, GraphQL data mapping, thoughtful
              loading and fallback states, and a Liquid section that translates the same
              merchandising logic into theme land.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#catalog"
                className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-sand"
              >
                Explore products
              </Link>
              {featuredHandle ? (
                <Link
                  href={`/products/${featuredHandle}`}
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Open product detail
                </Link>
              ) : null}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/8 p-5 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.22em] text-white/65">Data mode</p>
              <p className="mt-2 text-lg font-semibold">Shopify API or local mock source</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/8 p-5 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.22em] text-white/65">Architecture</p>
              <p className="mt-2 text-lg font-semibold">App Router, typed GraphQL, cart context</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/8 p-5 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.22em] text-white/65">Theme fluency</p>
              <p className="mt-2 text-lg font-semibold">Included Liquid section with schema</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
