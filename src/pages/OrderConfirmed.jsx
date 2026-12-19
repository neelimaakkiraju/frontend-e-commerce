import React from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { formatPrice } from "../utils/format";

export default function OrderConfirmed() {
  const { state } = useLocation();
  const order = state?.order;
  useDocumentTitle("Order confirmed");
  if (!order) return <Navigate to="/" replace />;

  return (
    <div className="card mx-auto max-w-2xl animate-fade-in-up p-8">
      <div className="text-center">
        <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-2xl text-emerald-600" aria-hidden="true">✓</div>
        <h1 className="text-2xl font-bold text-gray-900">Thank you, {order.name.split(" ")[0]}!</h1>
        <p className="mt-2 text-gray-600">
          Order <b>{order.id}</b> is confirmed. A receipt would be sent to <b>{order.email}</b> in a real store.
        </p>
      </div>

      <ul className="mt-6 divide-y divide-gray-100 text-sm text-gray-700">
        {order.items.map((it) => (
          <li key={it.id} className="flex justify-between gap-4 py-2">
            <span>{it.title} <span className="text-gray-400">× {it.qty}</span></span>
            <span>{formatPrice(it.price * it.qty)}</span>
          </li>
        ))}
        <li className="flex justify-between py-2"><span>Shipping</span><span>{order.totals.freeShipping ? "Free" : formatPrice(order.totals.shipping)}</span></li>
        <li className="flex justify-between py-2 text-base font-bold text-gray-900"><span>Total</span><span>{formatPrice(order.totals.total)}</span></li>
      </ul>

      <p className="mt-4 whitespace-pre-line rounded-lg bg-gray-50 p-3 text-sm text-gray-600"><b className="block text-gray-800">Shipping to</b>{order.address}</p>
      <div className="mt-6 text-center"><Link to="/" className="btn-primary">Continue shopping</Link></div>
    </div>
  );
}
