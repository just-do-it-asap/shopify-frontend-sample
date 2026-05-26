import type { Product } from "./types";

export const mockProducts: Product[] = [
  {
    id: "mock-product-1",
    handle: "linen-travel-set",
    title: "Linen Travel Set",
    description:
      "A soft-structured carry set designed for weekend packing, with premium linen pouches and modular sizing.",
    descriptionHtml:
      "<p>A soft-structured carry set designed for weekend packing, with premium linen pouches and modular sizing.</p><p>Built as a realistic Shopify-style product example with multiple variants and descriptive merchandising copy.</p>",
    featuredImage: {
      url: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80",
      altText: "Folded neutral-colored travel pouches arranged on a table",
      width: 1200,
      height: 1500
    },
    images: [
      {
        url: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80",
        altText: "Folded neutral-colored travel pouches arranged on a table",
        width: 1200,
        height: 1500
      }
    ],
    priceRange: {
      minVariantPrice: { amount: "68.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "84.00", currencyCode: "USD" }
    },
    variants: [
      {
        id: "mock-variant-1",
        title: "Sand / Small",
        availableForSale: true,
        price: { amount: "68.00", currencyCode: "USD" }
      },
      {
        id: "mock-variant-2",
        title: "Sand / Large",
        availableForSale: true,
        price: { amount: "84.00", currencyCode: "USD" }
      }
    ]
  },
  {
    id: "mock-product-2",
    handle: "ceramic-pour-over-kit",
    title: "Ceramic Pour-Over Kit",
    description:
      "A countertop coffee set with matte ceramic dripper, server, and a textured tray for daily ritual.",
    descriptionHtml:
      "<p>A countertop coffee set with matte ceramic dripper, server, and a textured tray for daily ritual.</p><p>Useful for demonstrating product detail pages with a single featured visual and selectable variants.</p>",
    featuredImage: {
      url: "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=1200&q=80",
      altText: "Ceramic coffee pour-over setup on a wood counter",
      width: 1200,
      height: 1500
    },
    images: [
      {
        url: "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=1200&q=80",
        altText: "Ceramic coffee pour-over setup on a wood counter",
        width: 1200,
        height: 1500
      }
    ],
    priceRange: {
      minVariantPrice: { amount: "92.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "108.00", currencyCode: "USD" }
    },
    variants: [
      {
        id: "mock-variant-3",
        title: "Chalk White",
        availableForSale: true,
        price: { amount: "92.00", currencyCode: "USD" }
      },
      {
        id: "mock-variant-4",
        title: "Basalt Grey",
        availableForSale: true,
        price: { amount: "108.00", currencyCode: "USD" }
      }
    ]
  },
  {
    id: "mock-product-3",
    handle: "merino-layer-jacket",
    title: "Merino Layer Jacket",
    description:
      "A lightweight outer layer with clean lines, engineered as an apparel example for a Shopify storefront grid.",
    descriptionHtml:
      "<p>A lightweight outer layer with clean lines, engineered as an apparel example for a Shopify storefront grid.</p><p>This item shows how the sample maps merchandising content and variant pricing into a reusable UI model.</p>",
    featuredImage: {
      url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
      altText: "Minimal grey jacket on a clothing rack",
      width: 1200,
      height: 1500
    },
    images: [
      {
        url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
        altText: "Minimal grey jacket on a clothing rack",
        width: 1200,
        height: 1500
      }
    ],
    priceRange: {
      minVariantPrice: { amount: "148.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "148.00", currencyCode: "USD" }
    },
    variants: [
      {
        id: "mock-variant-5",
        title: "Heather Grey / Medium",
        availableForSale: true,
        price: { amount: "148.00", currencyCode: "USD" }
      }
    ]
  }
];
