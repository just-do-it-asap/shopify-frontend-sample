import type { Metadata } from "next";
import { CartDrawer } from "@/components/CartDrawer";
import { CartProvider } from "@/components/CartProvider";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atelier Market | Shopify Frontend Sample",
  description:
    "A Shopify-focused storefront sample built with Next.js, TypeScript, Tailwind CSS, and a fallback-ready Storefront API client."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans text-ink antialiased">
        <CartProvider>
          <div className="min-h-screen">
            <Header />
            <main>{children}</main>
            <CartDrawer />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
