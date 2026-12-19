// Tiny localStorage cache with a TTL. Never throws (private mode, quota, corrupt JSON).
const PREFIX = "simplestore:";

export function getCache(key) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || (parsed.expires && Date.now() > parsed.expires)) {
      localStorage.removeItem(PREFIX + key);
      return null;
    }
    return parsed.value ?? null;
  } catch {
    return null;
  }
}

export function setCache(key, value, ttlMs = 10 * 60 * 1000) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify({ value, expires: Date.now() + ttlMs }));
  } catch {
    /* storage unavailable — caching is best-effort */
  }
}
