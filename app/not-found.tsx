import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <div className="rounded-[2rem] bg-white/90 p-10 shadow-card">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-pine">
          Product not found
        </p>
        <h1 className="mt-4 font-serif text-3xl text-ink">
          This product handle is not available in the current demo source.
        </h1>
        <p className="mt-4 text-slate-600">
          If you connect Shopify credentials, the page will resolve against your
          store. Without credentials, it resolves against the local mock catalog.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Back to storefront
        </Link>
      </div>
    </div>
  );
}
