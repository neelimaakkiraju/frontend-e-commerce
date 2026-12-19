import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { useToast } from "./Toast";
import { formatPrice } from "../utils/format";

export default function ProductCard({ p }) {
  const dispatch = useDispatch();
  const { notify } = useToast();

  const add = () => {
    dispatch(addToCart({ product: p, qty: 1 }));
    notify(`Added “${p.title.slice(0, 32)}${p.title.length > 32 ? "…" : ""}” to your cart`, { label: "View cart", to: "/cart" });
  };

  return (
    <article className="card group flex h-full animate-fade-in-up flex-col p-4 transition hover:-translate-y-1 hover:shadow-md">
      <Link to={`/product/${p.id}`} className="mb-3 block rounded-lg" aria-label={`${p.title}, ${formatPrice(p.price)}`}>
        <div className="relative mb-2">
          <img
            src={p.image}
            alt=""
            loading="lazy"
            width="300"
            height="176"
            className="h-44 w-full rounded-lg bg-gray-50 object-contain p-2 transition-transform group-hover:scale-105"
          />
          {p.rating?.rate && (
            <span className="absolute right-2 top-2 rounded-full border border-pink-100 bg-white/90 px-2 py-1 text-xs font-semibold text-pink-700 shadow-sm">
              ★ {p.rating.rate}
              {p.rating.count ? <span className="font-normal text-gray-400"> ({p.rating.count})</span> : null}
            </span>
          )}
        </div>
        <h3 className="line-clamp-2 min-h-[40px] text-sm font-semibold text-gray-900 transition-colors group-hover:text-pink-700">{p.title}</h3>
      </Link>
      <div className="mt-auto flex items-center justify-between gap-2 pt-2">
        <b className="text-lg text-pink-700">{formatPrice(p.price)}</b>
        <button type="button" onClick={add} className="btn-primary px-3 py-1.5" aria-label={`Add ${p.title} to cart`}>
          Add
        </button>
      </div>
    </article>
  );
}
