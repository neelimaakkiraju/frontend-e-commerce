import React from "react";

export function ProductCardSkeleton() {
  return (
    <div className="card p-2.5" aria-hidden="true">
      <div className="skeleton mb-3 h-52 w-full rounded-2xl" />
      <div className="skeleton mb-2 h-4 w-11/12" />
      <div className="skeleton mb-4 h-4 w-2/3" />
      <div className="flex items-center justify-between">
        <div className="skeleton h-6 w-16" />
        <div className="skeleton h-9 w-24" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div role="status" aria-label="Loading products" className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }, (_, i) => <ProductCardSkeleton key={i} />)}
      <span className="sr-only">Loading products…</span>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div role="status" aria-label="Loading product" className="card mx-auto grid max-w-5xl gap-10 p-6 md:grid-cols-2 md:p-8">
      <div className="skeleton h-80 w-full" />
      <div className="space-y-4">
        <div className="skeleton h-6 w-32" />
        <div className="skeleton h-8 w-5/6" />
        <div className="skeleton h-24 w-full" />
        <div className="skeleton h-8 w-24" />
        <div className="skeleton h-12 w-full" />
      </div>
      <span className="sr-only">Loading product…</span>
    </div>
  );
}

export default function Loading() {
  return <ProductGridSkeleton />;
}
