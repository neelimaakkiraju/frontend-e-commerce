import React, { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { loadCategories } from "../store/productSlice";
import { capitalize } from "../utils/format";

export default function Header() {
  const dispatch = useDispatch();
  const location = useLocation();
  const count = useSelector((s) => s.cart.items.reduce((acc, i) => acc + i.qty, 0));
  const categories = useSelector((s) => s.products.categories);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!categories || categories.length === 0) dispatch(loadCategories());
  }, [dispatch, categories]);

  useEffect(() => setMenuOpen(false), [location.pathname, location.search]);

  const activeCat = useMemo(() => new URLSearchParams(location.search).get("cat") || "all", [location.search]);
  const onHome = location.pathname === "/";

  const linkClass = (active) =>
    `rounded-lg px-3 py-1 text-sm font-medium transition-colors ${active ? "bg-pink-100 text-pink-700" : "text-gray-700 hover:bg-pink-50 hover:text-pink-700"}`;

  const CategoryLinks = (
    <ul className="flex flex-wrap gap-2">
      {["all", ...(categories || [])].map((cat) => {
        const active = onHome && activeCat === cat;
        return (
          <li key={cat}>
            <Link
              to={cat === "all" ? "/" : `/?cat=${encodeURIComponent(cat)}`}
              aria-current={active ? "page" : undefined}
              className={linkClass(active)}
            >
              {capitalize(cat)}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <header className="sticky top-0 z-20 border-b border-gray-200 bg-white/90 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to="/" className="group flex items-center gap-2 rounded-lg">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-pink-500 to-indigo-500 font-bold text-white shadow-md transition-transform group-hover:scale-105" aria-hidden="true">SS</span>
          <span className="leading-tight">
            <span className="block text-xl font-bold tracking-tight text-gray-900 transition-colors group-hover:text-pink-700 sm:text-2xl">SimpleStore</span>
            <span className="hidden text-xs text-gray-500 sm:block">Curated products, fast checkout</span>
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 shadow-sm hover:border-pink-300 sm:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-categories"
            aria-label={menuOpen ? "Close categories" : "Browse categories"}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <NavLink
            to="/cart"
            aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
            className="relative inline-flex items-center rounded-lg border border-gray-200 bg-white px-4 py-2 font-semibold text-gray-700 shadow-sm transition-colors hover:border-pink-300 hover:text-pink-700"
          >
            <span aria-hidden="true">🛒</span>
            <span className="ml-2 hidden sm:inline">Cart</span>
            {count > 0 && (
              <span key={count} className="ml-2 inline-flex h-6 min-w-[1.5rem] animate-pop items-center justify-center rounded-full bg-pink-600 px-1.5 text-xs font-semibold text-white">
                {count}
              </span>
            )}
          </NavLink>
        </div>
      </div>

      <nav aria-label="Categories" className="border-t border-gray-100">
        <div className="mx-auto hidden max-w-6xl px-4 py-2.5 sm:block sm:px-6">{CategoryLinks}</div>
        {menuOpen && (
          <div id="mobile-categories" className="animate-fade-in px-4 py-3 sm:hidden">{CategoryLinks}</div>
        )}
      </nav>
    </header>
  );
}
