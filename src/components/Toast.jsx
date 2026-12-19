import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";

const ToastContext = createContext({ notify: () => {} });
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timer = useRef();

  const notify = useCallback((message, action) => {
    clearTimeout(timer.current);
    setToast({ message, action, id: Date.now() });
    timer.current = setTimeout(() => setToast(null), 4000);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);
  const value = useMemo(() => ({ notify }), [notify]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4" role="status" aria-live="polite">
        {toast && (
          <div
            key={toast.id}
            className="pointer-events-auto flex animate-fade-in-up items-center gap-4 rounded-2xl bg-ink/95 px-4 py-3 text-sm text-white shadow-2xl backdrop-blur"
          >
            <span>{toast.message}</span>
            {toast.action && (
              <Link to={toast.action.to} onClick={() => setToast(null)} className="font-semibold text-brand-200 underline-offset-2 hover:underline">
                {toast.action.label}
              </Link>
            )}
            <button type="button" onClick={() => setToast(null)} aria-label="Dismiss notification" className="text-ink-mute hover:text-white">
              ✕
            </button>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}
