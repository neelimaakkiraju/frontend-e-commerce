import React, { useEffect, useMemo, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { loadProducts, loadCategories } from "../store/productSlice";
import ProductCard from "../components/ProductCard";
import { ProductGridSkeleton } from "../components/Loading";
import ErrorState from "../components/ErrorState";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { capitalize, formatPrice } from "../utils/format";
import { FREE_SHIPPING_THRESHOLD } from "../utils/cart";
import { SearchIcon, ArrowIcon, TruckIcon, ShieldIcon, ReturnIcon } from "../components/Icons";

const SORTS = {
  featured: { label: "Featured", fn: null },
  "price-asc": { label: "Price: low to high", fn: (a, b) => a.price - b.price },
  "price-desc": { label: "Price: high to low", fn: (a, b) => b.price - a.price },
  rating: { label: "Top rated", fn: (a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0) },
};

export default function Home() {
  const dispatch = useDispatch();
  const { list, categories, listStatus, listError } = useSelector((s) => s.products);
  const [params, setParams] = useSearchParams();
  const searchRef = useRef(null);

  // Filters live in the URL so a filtered view can be shared and survives a refresh.
  const cat = params.get("cat") || "all";
  const q = params.get("q") || "";
  const sort = SORTS[params.get("sort")] ? params.get("sort") : "featured";

  useDocumentTitle(cat === "all" ? "" : capitalize(cat));

  useEffect(() => {
    if (listStatus === "idle") dispatch(loadProducts());
    if (categories.length === 0) dispatch(loadCategories());
  }, [dispatch, listStatus, categories.length]);

  // "/" focuses search, like most modern shops.
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(tag)) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const update = (key, value, fallback) => {
    const next = new URLSearchParams(params);
    if (!value || value === fallback) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: key === "q" });
  };

  const filtered = useMemo(() => {
    let arr = list;
    if (cat !== "all") arr = arr.filter((p) => p.category === cat);
    const needle = q.trim().toLowerCase();
    if (needle) arr = arr.filter((p) => `${p.title} ${p.category}`.toLowerCase().includes(needle));
    const fn = SORTS[sort].fn;
    return fn ? [...arr].sort(fn) : arr;
  }, [list, q, cat, sort]);

  const hasFilters = cat !== "all" || q || sort !== "featured";

  // A few picks for the hero collage: highest rated with distinct categories.
  const heroPicks = useMemo(() => {
    const seen = new Set();
    return [...list]
      .sort((a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0))
      .filter((p) => (seen.has(p.category) ? false : seen.add(p.category)))
      .slice(0, 3);
  }, [list]);

  const scrollToShop = () => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="relative isolate overflow-hidden rounded-[2rem] border border-white bg-gradient-to-br from-brand-50 via-white to-accent-50 px-6 py-10 shadow-soft sm:px-10 md:py-14">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 animate-drift rounded-full bg-brand-200/60 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-72 w-72 animate-drift rounded-full bg-accent-200/50 blur-3xl [animation-delay:-6s]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(rgba(15,30,36,.08)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_70%_40%,#000,transparent_70%)]"
        />

        <div className="grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
          <div className="animate-fade-in-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/80 px-3 py-1 text-xs font-semibold text-brand-700 shadow-sm backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-500" />
              Free shipping on orders over {formatPrice(FREE_SHIPPING_THRESHOLD)}
            </p>
            <h1 className="mt-4 text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-5xl">
              Everyday finds,{" "}
              <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">thoughtfully picked.</span>
            </h1>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft">
              Clothing, jewellery and electronics in one calm little store. Search, filter and check out in seconds. Press{" "}
              <kbd className="rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-xs font-semibold text-ink shadow-sm">/</kbd> to search.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="button" onClick={scrollToShop} className="btn-primary group px-6 py-3">
                Shop the collection
                <ArrowIcon className="transition-transform group-hover:translate-x-0.5" />
              </button>
              <span className="text-sm text-ink-mute">
                <b className="font-semibold text-ink">{list.length || "20"}</b> products · <b className="font-semibold text-ink">{categories.length || 4}</b> categories
              </span>
            </div>
          </div>

          {/* Floating product collage */}
          <div aria-hidden="true" className="relative mx-auto hidden h-72 w-full max-w-sm md:block">
            <div className="absolute inset-6 rounded-full border border-dashed border-brand-200" />
            <div className="absolute inset-16 rounded-full bg-gradient-to-br from-brand-100 to-accent-100" />
            {heroPicks.map((p, i) => {
              const pos = [
                "left-2 top-4 [--r:-6deg]",
                "right-0 top-16 [--r:5deg] [animation-delay:-2s]",
                "bottom-0 left-1/4 [--r:-2deg] [animation-delay:-4s]",
              ][i];
              return (
                <div key={p.id} className={`absolute grid h-32 w-32 animate-float place-items-center rounded-3xl border border-white bg-white/90 p-4 shadow-lift backdrop-blur ${pos}`}>
                  <img src={p.image} alt="" className="h-full w-full object-contain mix-blend-multiply" />
                  <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-[11px] font-bold text-white shadow">
                    {formatPrice(p.price)}
                  </span>
                </div>
              );
            })}
            {heroPicks.length === 0 &&
              [0, 1, 2].map((i) => (
                <div key={i} className={`skeleton absolute h-32 w-32 rounded-3xl ${["left-2 top-4", "right-0 top-16", "bottom-0 left-1/4"][i]}`} />
              ))}
          </div>
        </div>

        <ul className="mt-10 hidden gap-3 text-sm sm:grid sm:grid-cols-3">
          {[
            [TruckIcon, "Fast delivery", "Dispatched within 24 hours"],
            [ReturnIcon, "Easy returns", "30 days, no questions asked"],
            [ShieldIcon, "Secure checkout", "Your details stay private"],
          ].map(([Icon, title, sub]) => (
            <li key={title} className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/60 px-4 py-3 backdrop-blur">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-600/10 text-brand-700"><Icon /></span>
              <span>
                <b className="block text-[13px] font-semibold text-ink">{title}</b>
                <span className="text-xs text-ink-mute">{sub}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Toolbar */}
      <section id="shop" className="scroll-mt-24 space-y-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold">{cat === "all" ? "All products" : capitalize(cat)}</h2>
            <p className="mt-1 text-sm text-ink-mute" aria-live="polite">
              <b className="font-semibold text-ink">{filtered.length}</b> {filtered.length === 1 ? "item" : "items"} found
              {hasFilters && (
                <>
                  {" · "}
                  <button type="button" onClick={() => setParams({}, { replace: true })} className="font-semibold text-brand-700 hover:underline">
                    Clear filters
                  </button>
                </>
              )}
            </p>
          </div>
        </div>

        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="sticky top-[68px] z-20 flex flex-col gap-3 rounded-2xl border border-slate-200/70 bg-white/85 p-2.5 shadow-soft backdrop-blur-xl lg:flex-row lg:items-center"
        >
          <div className="relative flex-1">
            <label htmlFor="search" className="sr-only">Search</label>
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-mute" />
            <input
              id="search"
              ref={searchRef}
              type="search"
              value={q}
              onChange={(e) => update("q", e.target.value)}
              placeholder="Search products…"
              autoComplete="off"
              className="field-input border-transparent bg-slate-50 pl-10 shadow-none"
            />
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-0.5 lg:pb-0" role="group" aria-label="Filter by category">
            {["all", ...categories].map((c) => {
              const active = cat === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => update("cat", c, "all")}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                    active ? "bg-brand-600 text-white shadow-[0_6px_14px_-6px_rgba(31,138,149,.8)]" : "bg-slate-50 text-ink-soft hover:bg-brand-50 hover:text-brand-700"
                  }`}
                >
                  {c === "all" ? "All" : capitalize(c)}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2 lg:w-52">
            <label htmlFor="sort" className="whitespace-nowrap text-xs font-semibold text-ink-mute">Sort by</label>
            <select id="sort" value={sort} onChange={(e) => update("sort", e.target.value, "featured")} className="field-input border-transparent bg-slate-50 py-2 text-sm shadow-none">
              {Object.entries(SORTS).map(([key, s]) => <option key={key} value={key}>{s.label}</option>)}
            </select>
          </div>
        </form>

        {listStatus === "failed" ? (
          <ErrorState title="Couldn't load products" message={listError} onRetry={() => dispatch(loadProducts())} />
        ) : listStatus === "idle" || (listStatus === "loading" && list.length === 0) ? (
          <ProductGridSkeleton />
        ) : filtered.length === 0 ? (
          <div className="card animate-fade-in p-12 text-center">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600"><SearchIcon width="24" height="24" /></div>
            <p className="mb-1 text-lg font-semibold text-ink">No products match your filters</p>
            <p className="text-sm text-ink-mute">Try removing filters or using a different search term.</p>
          </div>
        ) : (
          <div className="stagger grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((p, i) => <ProductCard key={p.id} p={p} index={i} />)}
          </div>
        )}
      </section>
    </div>
  );
}
