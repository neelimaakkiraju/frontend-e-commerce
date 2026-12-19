import React from "react";
import { MAX_QTY } from "../utils/cart";

export default function QuantityStepper({ value, onChange, label = "Quantity" }) {
  return (
    <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white" role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label={`Decrease ${label.toLowerCase()}`}
        className="h-10 w-10 rounded-l-lg text-lg text-ink-soft hover:bg-slate-100 disabled:opacity-40"
      >
        −
      </button>
      <output aria-live="polite" className="w-10 text-center text-sm font-semibold tabular-nums">{value}</output>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QTY}
        aria-label={`Increase ${label.toLowerCase()}`}
        className="h-10 w-10 rounded-r-lg text-lg text-ink-soft hover:bg-slate-100 disabled:opacity-40"
      >
        +
      </button>
    </div>
  );
}
