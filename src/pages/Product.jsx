import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loadProduct, loadProducts, clearSelected } from "../store/productSlice";
import { addToCart } from "../store/cartSlice";
import { ProductDetailSkeleton } from "../components/Loading";
import ErrorState from "../components/ErrorState";
import QuantityStepper from "../components/QuantityStepper";
import ProductCard from "../components/ProductCard";
import { useToast } from "../components/Toast";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { formatPrice, capitalize } from "../utils/format";
import { clampQty } from "../utils/cart";

export default function Product() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { notify } = useToast();
  const { selected: p, selectedStatus, selectedError, list, listStatus } = useSelector((s) => s.products);
  const [qty, setQty] = useState(1);

  useDocumentTitle(p?.title);

  useEffect(() => {
    setQty(1);
    dispatch(loadProduct(id));
    return () => dispatch(clearSelected());
  }, [id, dispatch]);

  useEffect(() => {
    if (listStatus === "idle") dispatch(loadProducts());
  }, [listStatus, dispatch]);

  const related = useMemo(
    () => (p ? list.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4) : []),
    [list, p]
  );

  if (selectedStatus === "failed") {
    return (
      <ErrorState
        title="We couldn't find that product"
        message={selectedError}
        onRetry={() => dispatch(loadProduct(id))}
        homeLink
      />
    );
  }
  if (!p) return <ProductDetailSkeleton />;

  const add = () => {
    dispatch(addToCart({ product: p, qty }));
    notify(`Added ${qty} × “${p.title.slice(0, 28)}${p.title.length > 28 ? "…" : ""}” to your cart`, { label: "View cart", to: "/cart" });
  };

  return (
    <div className="animate-fade-in-up space-y-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-ink-mute">
        <Link to="/" className="font-medium hover:text-brand-700">Home</Link>
        <span aria-hidden="true">›</span>
        <Link to={`/?cat=${encodeURIComponent(p.category)}`} className="hover:text-brand-700">{capitalize(p.category)}</Link>
      </nav>

      <div className="card grid grid-cols-1 gap-10 p-4 md:grid-cols-2 md:p-6">
        <div className="flex items-center justify-center">
          <img src={p.image} alt={p.title} width="420" height="420" className="max-h-[440px] w-full rounded-3xl bg-gradient-to-br from-slate-50 to-brand-50 object-contain p-10 mix-blend-multiply" />
        </div>
        <div className="flex flex-col justify-center space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs uppercase tracking-wider text-brand-700">{capitalize(p.category)}</span>
            {p.rating?.rate && (
              <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-800">
                ★ {p.rating.rate} <span className="font-normal">({p.rating.count} reviews)</span>
              </span>
            )}
          </div>
          <h1 className="text-2xl font-bold text-ink md:text-3xl">{p.title}</h1>
          <p className="leading-relaxed text-ink-soft">{p.description}</p>
          <p className="font-display text-3xl font-extrabold text-ink">{formatPrice(p.price)}</p>

          <div className="flex items-center gap-3">
            <span className="font-medium text-ink-soft">Qty</span>
            <QuantityStepper value={qty} onChange={(n) => setQty(clampQty(n))} label="Quantity" />
          </div>

          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
            <button type="button" onClick={add} className="btn-secondary py-3">Add to cart</button>
            <button
              type="button"
              onClick={() => {
                dispatch(addToCart({ product: p, qty }));
                navigate("/checkout");
              }}
              className="btn-primary py-3"
            >
              Buy now
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related">
          <h2 id="related" className="mb-4 text-xl font-bold text-ink">You might also like</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r, i) => <ProductCard key={r.id} p={r} index={i} />)}
          </div>
        </section>
      )}
    </div>
  );
}
