"use client";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-red-200 bg-white/90 p-10 shadow-card">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-red-500">
          Storefront error
        </p>
        <h1 className="mt-4 font-serif text-3xl text-ink">
          Something went wrong while loading the storefront.
        </h1>
        <p className="mt-4 text-sm text-slate-600">{error.message}</p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
