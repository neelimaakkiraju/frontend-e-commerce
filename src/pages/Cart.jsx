import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { updateQty, removeItem, clearCart } from "../store/cartSlice";
import QuantityStepper from "../components/QuantityStepper";
import OrderSummary from "../components/OrderSummary";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { cartTotals } from "../utils/cart";
import { formatPrice } from "../utils/format";

export default function Cart() {
  const items = useSelector((s) => s.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const totals = cartTotals(items);
  useDocumentTitle("Your cart");

  if (!items.length) {
    return (
      <div className="card mx-auto max-w-lg animate-fade-in p-12 text-center">
        <div className="mb-3 text-5xl" aria-hidden="true">🛒</div>
        <h1 className="text-xl font-bold text-gray-900">Your cart is empty</h1>
        <p className="mt-2 text-gray-500">Looks like you haven't added anything yet.</p>
        <Link to="/" className="btn-primary mt-6">Start shopping</Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in-up space-y-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-gray-800">Shopping cart</h1>
        <button type="button" onClick={() => dispatch(clearCart())} className="text-sm font-semibold text-gray-500 hover:text-red-600">Clear cart</button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
        <ul className="grid gap-4">
          {items.map((it) => (
            <li key={it.id} className="card flex flex-col items-center gap-4 p-4 sm:flex-row">
              <Link to={`/product/${it.id}`} className="shrink-0 rounded-md">
                <img src={it.image} alt="" width="80" height="80" loading="lazy" className="h-20 w-20 rounded-md bg-gray-50 object-contain" />
              </Link>
              <div className="w-full flex-1">
                <Link to={`/product/${it.id}`} className="line-clamp-2 font-medium text-gray-800 hover:text-pink-700">{it.title}</Link>
                <p className="mt-1 text-sm text-gray-500">{formatPrice(it.price)} each</p>
              </div>
              <QuantityStepper value={it.qty} onChange={(qty) => dispatch(updateQty({ id: it.id, qty }))} label={`Quantity for ${it.title}`} />
              <p className="w-24 text-right font-semibold text-gray-800">{formatPrice(it.price * it.qty)}</p>
              <button
                type="button"
                onClick={() => dispatch(removeItem(it.id))}
                aria-label={`Remove ${it.title} from cart`}
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>

        <OrderSummary totals={totals}>
          <button type="button" onClick={() => navigate("/checkout")} className="btn-primary w-full py-3">Proceed to checkout</button>
          <Link to="/" className="btn-secondary w-full">Continue shopping</Link>
        </OrderSummary>
      </div>
    </div>
  );
}
