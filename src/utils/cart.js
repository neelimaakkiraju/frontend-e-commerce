export const MAX_QTY = 10;
export const FREE_SHIPPING_THRESHOLD = 100;
export const SHIPPING_FEE = 5.99;

const toCents = (n) => Math.round(n * 100) / 100;

export function cartTotals(items) {
  const count = items.reduce((acc, i) => acc + i.qty, 0);
  const subtotal = toCents(items.reduce((acc, i) => acc + i.price * i.qty, 0));
  const freeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || items.length === 0;
  const shipping = freeShipping ? 0 : SHIPPING_FEE;
  return {
    count,
    subtotal,
    shipping,
    total: toCents(subtotal + shipping),
    freeShipping,
    remainingForFree: freeShipping ? 0 : toCents(FREE_SHIPPING_THRESHOLD - subtotal),
  };
}

export function clampQty(qty) {
  const n = Math.floor(Number(qty));
  if (!Number.isFinite(n)) return 1;
  return Math.min(MAX_QTY, Math.max(1, n));
}
