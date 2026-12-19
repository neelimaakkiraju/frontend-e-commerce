import { useEffect } from "react";

const BASE = "SimpleStore";

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${BASE}` : `${BASE} — curated products, fast checkout`;
  }, [title]);
}
