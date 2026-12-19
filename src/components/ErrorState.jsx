import React from "react";
import { Link } from "react-router-dom";

export default function ErrorState({ title = "Something went wrong", message, onRetry, homeLink = false }) {
  return (
    <div role="alert" className="card mx-auto max-w-lg animate-fade-in p-10 text-center">
      <div className="mb-3 text-4xl" aria-hidden="true">😕</div>
      <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      {message && <p className="mt-2 text-gray-600">{message}</p>}
      <div className="mt-6 flex justify-center gap-3">
        {onRetry && <button type="button" onClick={onRetry} className="btn-primary">Try again</button>}
        {homeLink && <Link to="/" className="btn-secondary">Back to shop</Link>}
      </div>
    </div>
  );
}
