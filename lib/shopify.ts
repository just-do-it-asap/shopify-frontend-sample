import { mockProducts } from "./mock-data";
import type { Product, ProductImage, ProductVariant } from "./types";

const SHOPIFY_API_VERSION = process.env.SHOPIFY_API_VERSION ?? "2026-04";
const SHOPIFY_STORE_DOMAIN = process.env.SHOPIFY_STORE_DOMAIN;
const SHOPIFY_STOREFRONT_ACCESS_TOKEN = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

export type ProductSource = "shopify" | "mock";

type ShopifyResponse<T> = {
  data?: T;
  errors?: Array<{
    message: string;
  }>;
};

type ProductsQueryResponse = {
  products: {
    edges: Array<{
      node: ShopifyProductNode;
    }>;
  };
};

type ProductByHandleResponse = {
  product: ShopifyProductNode | null;
};

type ShopifyProductNode = {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml: string;
  featuredImage: ShopifyImage | null;
  images: {
    edges: Array<{
      node: ShopifyImage;
    }>;
  };
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
    maxVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  variants: {
    edges: Array<{
      node: ShopifyVariant;
    }>;
  };
};

type ShopifyImage = {
  url: string;
  altText: string | null;
  width: number | null;
  height: number | null;
};

type ShopifyVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: {
    amount: string;
    currencyCode: string;
  };
};

type QueryOptions<TVariables> = {
  query: string;
  variables?: TVariables;
  cache?: RequestCache;
  revalidate?: number;
};

type ProductListResult = {
  products: Product[];
  source: ProductSource;
  error?: string;
};

type ProductResult = {
  product: Product | null;
  source: ProductSource;
  error?: string;
};

const PRODUCT_CARD_FRAGMENT = `
  id
  handle
  title
  description
  descriptionHtml
  featuredImage {
    url
    altText
    width
    height
  }
  images(first: 4) {
    edges {
      node {
        url
        altText
        width
        height
      }
    }
  }
  priceRange {
    minVariantPrice {
      amount
      currencyCode
    }
    maxVariantPrice {
      amount
      currencyCode
    }
  }
  variants(first: 12) {
    edges {
      node {
        id
        title
        availableForSale
        price {
          amount
          currencyCode
        }
      }
    }
  }
`;

const GET_PRODUCTS_QUERY = `
  query GetProducts($first: Int!) {
    products(first: $first, sortKey: BEST_SELLING) {
      edges {
        node {
          ${PRODUCT_CARD_FRAGMENT}
        }
      }
    }
  }
`;

const GET_PRODUCT_BY_HANDLE_QUERY = `
  query GetProductByHandle($handle: String!) {
    product(handle: $handle) {
      ${PRODUCT_CARD_FRAGMENT}
    }
  }
`;

function normalizeStoreDomain(value?: string) {
  return value?.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function getStorefrontEndpoint() {
  const domain = normalizeStoreDomain(SHOPIFY_STORE_DOMAIN);

  if (!domain || !SHOPIFY_STOREFRONT_ACCESS_TOKEN) {
    return null;
  }

  return `https://${domain}/api/${SHOPIFY_API_VERSION}/graphql.json`;
}

function isShopifyConfigured() {
  return Boolean(getStorefrontEndpoint());
}

export async function shopifyFetch<TData, TVariables = Record<string, unknown>>({
  query,
  variables,
  cache = "force-cache",
  revalidate = 120
}: QueryOptions<TVariables>): Promise<TData> {
  const endpoint = getStorefrontEndpoint();

  if (!endpoint || !SHOPIFY_STOREFRONT_ACCESS_TOKEN) {
    throw new Error("Shopify Storefront API credentials are not configured.");
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": SHOPIFY_STOREFRONT_ACCESS_TOKEN
    },
    body: JSON.stringify({ query, variables }),
    cache,
    next: {
      revalidate
    }
  });

  if (!response.ok) {
    throw new Error(`Shopify request failed with ${response.status} ${response.statusText}.`);
  }

  const payload = (await response.json()) as ShopifyResponse<TData>;

  if (payload.errors?.length) {
    throw new Error(payload.errors.map((error) => error.message).join(" | "));
  }

  if (!payload.data) {
    throw new Error("Shopify returned an empty response payload.");
  }

  return payload.data;
}

function mapShopifyImage(image: ShopifyImage | null, fallbackTitle: string): ProductImage {
  if (!image) {
    return {
      url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
      altText: `${fallbackTitle} product placeholder`,
      width: 1200,
      height: 1500
    };
  }

  return {
    url: image.url,
    altText: image.altText ?? fallbackTitle,
    width: image.width ?? 1200,
    height: image.height ?? 1500
  };
}

function mapShopifyVariant(variant: ShopifyVariant): ProductVariant {
  return {
    id: variant.id,
    title: variant.title,
    availableForSale: variant.availableForSale,
    price: variant.price
  };
}

function mapShopifyProduct(node: ShopifyProductNode): Product {
  const featuredImage = mapShopifyImage(node.featuredImage, node.title);
  const images = node.images.edges.map(({ node: image }) =>
    mapShopifyImage(image, node.title)
  );

  return {
    id: node.id,
    handle: node.handle,
    title: node.title,
    description: node.description,
    descriptionHtml: node.descriptionHtml,
    featuredImage,
    images: images.length > 0 ? images : [featuredImage],
    priceRange: node.priceRange,
    variants: node.variants.edges.map(({ node: variant }) => mapShopifyVariant(variant))
  };
}

export async function getProducts(first = 8): Promise<ProductListResult> {
  if (!isShopifyConfigured()) {
    return {
      products: mockProducts,
      source: "mock"
    };
  }

  try {
    const data = await shopifyFetch<ProductsQueryResponse, { first: number }>({
      query: GET_PRODUCTS_QUERY,
      variables: { first }
    });

    return {
      products: data.products.edges.map(({ node }) => mapShopifyProduct(node)),
      source: "shopify"
    };
  } catch (error) {
    return {
      products: mockProducts,
      source: "mock",
      error: error instanceof Error ? error.message : "Unknown Shopify fetch error."
    };
  }
}

export async function getProductByHandle(handle: string): Promise<ProductResult> {
  if (!isShopifyConfigured()) {
    return {
      product: mockProducts.find((product) => product.handle === handle) ?? null,
      source: "mock"
    };
  }

  try {
    const data = await shopifyFetch<ProductByHandleResponse, { handle: string }>({
      query: GET_PRODUCT_BY_HANDLE_QUERY,
      variables: { handle }
    });

    return {
      product: data.product ? mapShopifyProduct(data.product) : null,
      source: "shopify"
    };
  } catch (error) {
    return {
      product: mockProducts.find((product) => product.handle === handle) ?? null,
      source: "mock",
      error: error instanceof Error ? error.message : "Unknown Shopify fetch error."
    };
  }
}
