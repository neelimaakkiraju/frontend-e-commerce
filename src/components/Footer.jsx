import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200/70 bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-ink-mute sm:flex-row sm:px-6">
        <Link to="/" className="font-display text-base font-extrabold tracking-tight text-ink">
          Simple<span className="text-brand-600">Store</span>
        </Link>
        <p className="max-w-xl text-center sm:text-right">
          A demo shop. Products come from the{" "}
          <a href="https://fakestoreapi.com" target="_blank" rel="noreferrer" className="font-medium text-brand-700 underline decoration-brand-200 underline-offset-4 hover:decoration-brand-500">
            Fake Store API
          </a>
          ; no payments are processed and no orders are shipped.
        </p>
      </div>
    </footer>
  );
}
