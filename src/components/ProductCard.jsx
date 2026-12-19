import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { useToast } from "./Toast";
import { formatPrice, capitalize } from "../utils/format";
import { PlusIcon, StarIcon } from "./Icons";

export default function ProductCard({ p, index = 0 }) {
  const dispatch = useDispatch();
  const { notify } = useToast();
  const [added, setAdded] = useState(false);

  const add = () => {
    dispatch(addToCart({ product: p, qty: 1 }));
    notify(`Added “${p.title.slice(0, 32)}${p.title.length > 32 ? "…" : ""}” to your cart`, { label: "View cart", to: "/cart" });
    setAdded(true);
    setTimeout(() => setAdded(false), 900);
  };

  return (
    <article
      style={{ "--i": Math.min(index, 12) }}
      className="group relative flex h-full animate-fade-in-up flex-col rounded-3xl border border-slate-200/70 bg-white p-2.5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
    >
      <Link to={`/product/${p.id}`} className="block rounded-2xl" aria-label={`${p.title}, ${formatPrice(p.price)}`}>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 to-brand-50/70">
          <img
            src={p.image}
            alt=""
            loading="lazy"
            width="300"
            height="220"
            className="h-52 w-full object-contain p-7 mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.07]"
          />
          {p.rating?.rate && (
            <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[11px] font-semibold text-ink shadow-sm backdrop-blur">
              <StarIcon className="text-amber-400" />
              {p.rating.rate}
              {p.rating.count ? <span className="font-normal text-ink-mute">({p.rating.count})</span> : null}
            </span>
          )}
        </div>
        <div className="px-1.5 pt-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-600">{capitalize(p.category)}</p>
          <h3 className="mt-1 line-clamp-2 min-h-[40px] font-sans text-sm font-semibold leading-5 text-ink transition-colors group-hover:text-brand-700">
            {p.title}
          </h3>
        </div>
      </Link>
      <div className="mt-auto flex items-center justify-between gap-2 px-1.5 pb-1 pt-3">
        <b className="font-display text-lg font-bold text-ink">{formatPrice(p.price)}</b>
        <button
          type="button"
          onClick={add}
          aria-label={`Add ${p.title} to cart`}
          className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-all duration-300 active:scale-95 ${
            added ? "bg-emerald-500 text-white" : "bg-brand-50 text-brand-700 hover:bg-brand-600 hover:text-white"
          }`}
        >
          <PlusIcon className={`transition-transform duration-300 ${added ? "rotate-45" : "group-hover:rotate-90"}`} width="15" height="15" />
          {added ? "Added" : "Add"}
        </button>
      </div>
    </article>
  );
}
