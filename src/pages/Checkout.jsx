import React, { useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { clearCart } from "../store/cartSlice";
import OrderSummary from "../components/OrderSummary";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { cartTotals } from "../utils/cart";
import { formatPrice } from "../utils/format";

export function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Enter your full name";
  if (!form.email.trim()) errors.email = "Enter your email address";
  else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = "Enter a valid email, like name@example.com";
  if (form.address.trim().length < 10) errors.address = "Enter your full shipping address";
  return errors;
}

const FIELDS = [
  { id: "name", label: "Full name", type: "text", autoComplete: "name" },
  { id: "email", label: "Email", type: "email", autoComplete: "email" },
  { id: "address", label: "Shipping address", type: "textarea", autoComplete: "street-address" },
];

export default function Checkout() {
  const items = useSelector((s) => s.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const [errors, setErrors] = useState({});
  const refs = useRef({});
  const totals = cartTotals(items);
  useDocumentTitle("Checkout");

  const submit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      refs.current[first]?.focus();
      return;
    }
    const order = {
      id: `SS-${Date.now().toString(36).toUpperCase()}`,
      name: form.name.trim(),
      email: form.email.trim(),
      address: form.address.trim(),
      items,
      totals,
    };
    dispatch(clearCart());
    navigate("/order-confirmed", { state: { order }, replace: true });
  };

  if (!items.length) {
    return (
      <div className="card mx-auto max-w-lg animate-fade-in p-12 text-center">
        <h1 className="text-xl font-bold text-gray-900">Nothing to check out</h1>
        <p className="mt-2 text-gray-500">Your cart is empty.</p>
        <Link to="/" className="btn-primary mt-6">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in-up space-y-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-gray-800">Checkout</h1>
        <Link to="/cart" className="text-sm font-semibold text-pink-700 hover:underline">← Back to cart</Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
        <form onSubmit={submit} noValidate className="card space-y-5 p-6">
          <h2 className="text-lg font-semibold text-gray-700">Shipping details</h2>
          {Object.keys(errors).length > 0 && (
            <p role="alert" className="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-700">
              Please fix the highlighted fields.
            </p>
          )}
          {FIELDS.map((f) => {
            const props = {
              id: f.id,
              ref: (el) => (refs.current[f.id] = el),
              value: form[f.id],
              onChange: (e) => setForm((prev) => ({ ...prev, [f.id]: e.target.value })),
              className: "field-input",
              autoComplete: f.autoComplete,
              required: true,
              "aria-invalid": errors[f.id] ? "true" : "false",
              "aria-describedby": errors[f.id] ? `${f.id}-error` : undefined,
            };
            return (
              <div key={f.id}>
                <label htmlFor={f.id} className="field-label">{f.label}</label>
                {f.type === "textarea" ? <textarea rows={3} {...props} /> : <input type={f.type} {...props} />}
                {errors[f.id] && <p id={`${f.id}-error`} className="mt-1 text-sm text-red-600">{errors[f.id]}</p>}
              </div>
            );
          })}
          <p className="text-xs text-gray-500">This is a demo store — no payment is taken and nothing is shipped.</p>
          <button type="submit" className="btn-primary w-full py-3 text-base sm:w-auto">Place order · {formatPrice(totals.total)}</button>
        </form>

        <OrderSummary totals={totals}>
          <ul className="max-h-56 space-y-2 overflow-auto border-t border-gray-100 pt-3 text-sm text-gray-600">
            {items.map((it) => (
              <li key={it.id} className="flex justify-between gap-3">
                <span className="line-clamp-1">{it.title} <span className="text-gray-400">× {it.qty}</span></span>
                <span>{formatPrice(it.price * it.qty)}</span>
              </li>
            ))}
          </ul>
        </OrderSummary>
      </div>
    </div>
  );
}
