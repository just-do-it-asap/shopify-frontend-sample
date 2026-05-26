import Image from "next/image";
import Link from "next/link";
import { formatMoneyRange } from "@/lib/format-money";
import type { Product } from "@/lib/types";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-white/60 bg-white/85 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <Link href={`/products/${product.handle}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-sand">
          <Image
            fill
            alt={product.featuredImage.altText}
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
            src={product.featuredImage.url}
          />
        </div>
        <div className="space-y-3 p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-ink">{product.title}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-slate-600">
                {product.description}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-4">
            <p className="font-semibold text-pine">
              {formatMoneyRange(product.priceRange.minVariantPrice, product.priceRange.maxVariantPrice)}
            </p>
            <span className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-ink">
              {product.variants.length} variant{product.variants.length === 1 ? "" : "s"}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
