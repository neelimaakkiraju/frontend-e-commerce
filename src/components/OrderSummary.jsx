import React from "react";
import { formatPrice } from "../utils/format";
import { FREE_SHIPPING_THRESHOLD } from "../utils/cart";

export default function OrderSummary({ totals, children }) {
  const progress = Math.min(100, (totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  return (
    <aside className="card h-fit space-y-4 p-6" aria-label="Order summary">
      <h2 className="text-lg font-bold text-gray-900">Order summary</h2>
      <dl className="space-y-2 text-sm text-gray-600">
        <div className="flex justify-between"><dt>Subtotal ({totals.count} item{totals.count === 1 ? "" : "s"})</dt><dd>{formatPrice(totals.subtotal)}</dd></div>
        <div className="flex justify-between"><dt>Shipping</dt><dd>{totals.freeShipping ? <span className="font-medium text-emerald-600">Free</span> : formatPrice(totals.shipping)}</dd></div>
        <div className="flex justify-between border-t border-gray-100 pt-3 text-lg font-bold text-gray-900"><dt>Total</dt><dd>{formatPrice(totals.total)}</dd></div>
      </dl>

      <div>
        <div className="h-2 overflow-hidden rounded-full bg-gray-100" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)} aria-label="Progress to free shipping">
          <div className="h-full rounded-full bg-gradient-to-r from-pink-500 to-indigo-500 transition-all" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-2 text-xs text-gray-500">
          {totals.freeShipping
            ? "🎉 You've unlocked free shipping."
            : `Add ${formatPrice(totals.remainingForFree)} more for free shipping.`}
        </p>
      </div>
      {children}
    </aside>
  );
}
