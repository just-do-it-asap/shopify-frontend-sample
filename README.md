# shopify-frontend-sample

`shopify-frontend-sample` is a small but production-minded storefront demo built for a Senior Front End Engineer application. It shows how I approach Shopify-oriented frontend work with a clean Next.js App Router structure, typed Storefront API GraphQL integration, a polished responsive UI, resilient mock fallback behavior, and a complementary Liquid theme section sample.

## What this sample demonstrates

- Shopify Storefront API integration through a reusable `shopifyFetch<T>()` GraphQL client
- Typed product mapping from Shopify GraphQL responses into UI-safe frontend models
- Next.js App Router architecture with server-rendered pages and client-side cart state
- Tailwind CSS component styling with responsive product grid and product detail views
- Graceful mock fallback mode when Shopify credentials are not present or the API call fails
- Basic Shopify theme knowledge through a realistic Liquid section in `shopify-theme-samples/`
- A Vercel-ready project shape suitable for technical review

## Tech stack

- Next.js with App Router
- TypeScript
- React
- Tailwind CSS
- Shopify Storefront API via GraphQL `fetch`
- ESLint and Prettier
- Vercel deployment target

## Project structure

```text
app/
  layout.tsx
  page.tsx
  products/[handle]/page.tsx
components/
  CartDrawer.tsx
  CartProvider.tsx
  Header.tsx
  Hero.tsx
  ProductCard.tsx
  ProductDetails.tsx
  ProductGrid.tsx
lib/
  format-money.ts
  mock-data.ts
  shopify.ts
  types.ts
shopify-theme-samples/
  sections/
    featured-product-grid.liquid
job-application-answer.md
README.md
.env.example
```

## Local development

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open `http://localhost:3000`.

## Shopify connection

The app reads these environment variables:

```bash
SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
SHOPIFY_STOREFRONT_ACCESS_TOKEN=your-storefront-token
SHOPIFY_API_VERSION=2026-04
```

To connect a real store locally:

1. Copy `.env.example` to `.env.local`.
2. Set `SHOPIFY_STORE_DOMAIN` to your store domain, for example `acme-demo.myshopify.com`.
3. Set `SHOPIFY_STOREFRONT_ACCESS_TOKEN` to a Storefront API token with product read access.
4. Keep `SHOPIFY_API_VERSION` at `2026-04` unless you intentionally target another Storefront API version.

No credentials are committed in this repository. The project is designed to run without them.

## Mock fallback mode

If `SHOPIFY_STORE_DOMAIN` or `SHOPIFY_STOREFRONT_ACCESS_TOKEN` is missing, the app automatically serves local mock product data from `lib/mock-data.ts`.

If credentials are present but the Shopify request fails, the app still renders with mock data and surfaces a visible fallback message. That lets reviewers run the project immediately while also showing how the code is structured for a real Shopify storefront.

## Pages and behavior

### Homepage `/`

- Editorial hero section for a demo commerce brand
- Responsive product grid
- Source badge indicating Shopify data vs mock data
- Visible fallback and empty states

### Product detail `/products/[handle]`

- Product title, image, rich description, price, and variants
- Add-to-cart button wired into client-side cart state
- Mock fallback for matching handles when Shopify credentials are not available

### Cart drawer

- React Context-based frontend cart state
- Add item
- Update quantity
- Remove item
- Subtotal display
- Clear extension path toward future Shopify cart or checkout mutations

## Shopify GraphQL client

The core data layer is in `lib/shopify.ts`.

It includes:

- `shopifyFetch<T>()` for reusable Storefront API POST requests
- configurable API version support
- `getProducts`
- `getProductByHandle`
- typed mapping between Shopify GraphQL payloads and frontend product types

This keeps API concerns isolated from UI components and makes the mock fallback easy to maintain.

## Liquid section sample

The file `shopify-theme-samples/sections/featured-product-grid.liquid` demonstrates theme-side Shopify knowledge.

It includes:

- configurable heading and subheading settings
- block-based product selection
- collection-based fallback
- Liquid loops and conditional rendering
- a complete `{% schema %}` block for Theme Editor
- inline comments explaining what the section is demonstrating

This is intentionally adjacent to the Next.js storefront code to show both headless storefront fluency and theme-level understanding.


