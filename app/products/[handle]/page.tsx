import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetails } from "@/components/ProductDetails";
import { getProductByHandle, getProducts } from "@/lib/shopify";

type ProductPageProps = {
  params: Promise<{
    handle: string;
  }>;
};

export async function generateMetadata({
  params
}: ProductPageProps): Promise<Metadata> {
  const { handle } = await params;
  const result = await getProductByHandle(handle);

  if (!result.product) {
    return {
      title: "Product not found | Atelier Market"
    };
  }

  return {
    title: `${result.product.title} | Atelier Market`,
    description: result.product.description
  };
}

export async function generateStaticParams() {
  const result = await getProducts();

  if (result.source !== "mock") {
    return [];
  }

  return result.products.map((product) => ({
    handle: product.handle
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params;
  const result = await getProductByHandle(handle);

  if (!result.product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <ProductDetails
        product={result.product}
        source={result.source}
        errorMessage={result.error}
      />
    </div>
  );
}
