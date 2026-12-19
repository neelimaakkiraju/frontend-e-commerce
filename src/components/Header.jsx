import React, { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { loadCategories } from "../store/productSlice";
import { capitalize } from "../utils/format";
import { BagIcon, MenuIcon } from "./Icons";

export default function Header() {
  const dispatch = useDispatch();
  const location = useLocation();
  const count = useSelector((s) => s.cart.items.reduce((acc, i) => acc + i.qty, 0));
  const categories = useSelector((s) => s.products.categories);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!categories || categories.length === 0) dispatch(loadCategories());
  }, [dispatch, categories]);

  useEffect(() => setMenuOpen(false), [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeCat = useMemo(() => new URLSearchParams(location.search).get("cat") || "all", [location.search]);
  const onHome = location.pathname === "/";

  const linkClass = (active) =>
    `relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
      active ? "bg-ink text-white" : "text-ink-soft hover:bg-slate-100 hover:text-ink"
    }`;

  const CategoryLinks = (
    <ul className="flex flex-wrap gap-1">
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
    <header
      className={`sticky top-0 z-30 transition-all duration-300 ${
        scrolled ? "border-b border-slate-200/70 bg-white/80 shadow-[0_6px_24px_-18px_rgba(15,30,36,.35)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="group flex items-center gap-2.5 rounded-xl">
          <span
            className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-700 font-display text-sm font-extrabold text-white shadow-[0_6px_16px_-6px_rgba(31,138,149,.8)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105"
            aria-hidden="true"
          >
            S
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-ink">
            Simple<span className="text-brand-600">Store</span>
          </span>
        </Link>

        <nav aria-label="Categories" className="hidden md:block">{CategoryLinks}</nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-ink shadow-sm hover:border-brand-300 md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-categories"
            aria-label={menuOpen ? "Close categories" : "Browse categories"}
          >
            <MenuIcon open={menuOpen} />
          </button>

          <NavLink
            to="/cart"
            aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
            className="group relative inline-flex h-10 items-center gap-2 rounded-full bg-ink pl-3.5 pr-4 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgba(15,30,36,.8)] transition hover:bg-brand-700"
          >
            <BagIcon className="transition-transform group-hover:-rotate-6" />
            <span className="hidden sm:inline">Cart</span>
            {count > 0 && (
              <span
                key={count}
                className="inline-flex h-5 min-w-[1.25rem] animate-pop items-center justify-center rounded-full bg-brand-300 px-1.5 text-[11px] font-bold text-ink"
              >
                {count}
              </span>
            )}
          </NavLink>
        </div>
      </div>

      {menuOpen && (
        <nav aria-label="Categories (mobile)" id="mobile-categories" className="animate-fade-in border-t border-slate-100 bg-white/95 px-4 py-3 md:hidden">
          {CategoryLinks}
        </nav>
      )}
    </header>
  );
}
