import React, { useEffect, useMemo, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { loadProducts, loadCategories } from "../store/productSlice";
import ProductCard from "../components/ProductCard";
import { ProductGridSkeleton } from "../components/Loading";
import ErrorState from "../components/ErrorState";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { capitalize } from "../utils/format";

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

  return (
    <div className="space-y-6">
      <section className="card animate-fade-in-up border-pink-100 bg-white/70 p-6 backdrop-blur-md">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-pink-600">Welcome</p>
            <h1 className="mt-1 text-2xl font-bold text-gray-900 md:text-3xl">Discover your next favorite product</h1>
            <p className="mt-2 text-gray-600">Search, sort and filter by category. Press <kbd className="rounded border bg-gray-100 px-1.5 text-xs">/</kbd> to jump to search.</p>
          </div>
        </div>

        <form role="search" onSubmit={(e) => e.preventDefault()} className="mt-5 grid gap-3 sm:grid-cols-[1fr_12rem_12rem]">
          <div>
            <label htmlFor="search" className="field-label">Search</label>
            <input
              id="search"
              ref={searchRef}
              type="search"
              value={q}
              onChange={(e) => update("q", e.target.value)}
              placeholder="Search products"
              autoComplete="off"
              className="field-input"
            />
          </div>
          <div>
            <label htmlFor="category" className="field-label">Category</label>
            <select id="category" value={cat} onChange={(e) => update("cat", e.target.value, "all")} className="field-input">
              <option value="all">All categories</option>
              {categories.map((c) => <option key={c} value={c}>{capitalize(c)}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="sort" className="field-label">Sort by</label>
            <select id="sort" value={sort} onChange={(e) => update("sort", e.target.value, "featured")} className="field-input">
              {Object.entries(SORTS).map(([key, s]) => <option key={key} value={key}>{s.label}</option>)}
            </select>
          </div>
        </form>

        <div className="mt-4 flex items-center justify-between gap-2 text-sm text-gray-600" aria-live="polite">
          <p>
            <span className="mr-2 rounded-full bg-pink-100 px-2 py-1 text-xs font-semibold text-pink-700">{filtered.length}</span>
            {filtered.length === 1 ? "item" : "items"} found
          </p>
          {hasFilters && (
            <button type="button" onClick={() => setParams({}, { replace: true })} className="font-semibold text-pink-700 hover:underline">
              Clear filters
            </button>
          )}
        </div>
      </section>

      {listStatus === "failed" ? (
        <ErrorState title="Couldn't load products" message={listError} onRetry={() => dispatch(loadProducts())} />
      ) : listStatus === "idle" || (listStatus === "loading" && list.length === 0) ? (
        <ProductGridSkeleton />
      ) : filtered.length === 0 ? (
        <div className="card animate-fade-in p-10 text-center">
          <p className="mb-2 text-lg font-semibold text-gray-800">No products match your filters</p>
          <p className="text-gray-500">Try removing filters or using a different search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      )}
    </div>
  );
}
