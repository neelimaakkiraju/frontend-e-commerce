import React from "react";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-gray-200 bg-white/60 py-6 text-center text-sm text-gray-500">
      <p>
        SimpleStore is a demo shop. Products come from the{" "}
        <a href="https://fakestoreapi.com" target="_blank" rel="noreferrer" className="font-medium text-pink-700 hover:underline">
          Fake Store API
        </a>
        ; no payments are processed and no orders are shipped.
      </p>
    </footer>
  );
}
