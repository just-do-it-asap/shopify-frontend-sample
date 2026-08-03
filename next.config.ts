import type { NextConfig } from "next";

const normalizeStoreDomain = (value?: string) =>
  value?.replace(/^https?:\/\//, "").replace(/\/$/, "");

const shopifyHost = normalizeStoreDomain(process.env.SHOPIFY_STORE_DOMAIN);

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "cdn.shopify.com" },
      ...(shopifyHost
        ? [{ protocol: "https" as const, hostname: shopifyHost }]
        : [])
    ]
  }
};

export default nextConfig;
