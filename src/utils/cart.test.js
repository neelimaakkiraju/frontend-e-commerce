import { cartTotals, clampQty, FREE_SHIPPING_THRESHOLD, SHIPPING_FEE, MAX_QTY } from "./cart";
import { formatPrice } from "./format";

test("totals charge shipping below the threshold", () => {
  const t = cartTotals([{ id: 1, price: 20, qty: 2 }]);
  expect(t.count).toBe(2);
  expect(t.subtotal).toBe(40);
  expect(t.shipping).toBe(SHIPPING_FEE);
  expect(t.total).toBeCloseTo(40 + SHIPPING_FEE);
  expect(t.remainingForFree).toBeCloseTo(FREE_SHIPPING_THRESHOLD - 40);
});

test("shipping is free at or above the threshold", () => {
  const t = cartTotals([{ id: 1, price: FREE_SHIPPING_THRESHOLD, qty: 1 }]);
  expect(t.freeShipping).toBe(true);
  expect(t.shipping).toBe(0);
  expect(t.remainingForFree).toBe(0);
});

test("avoids floating point drift", () => {
  expect(cartTotals([{ id: 1, price: 0.1, qty: 3 }]).subtotal).toBe(0.3);
});

test("clampQty keeps quantities in range", () => {
  expect(clampQty(0)).toBe(1);
  expect(clampQty(99)).toBe(MAX_QTY);
  expect(clampQty("abc")).toBe(1);
  expect(clampQty(3.7)).toBe(3);
});

test("formatPrice formats rupees", () => {
  expect(formatPrice(1234.5)).toContain("₹");
  expect(formatPrice(1234.5)).toContain("1,234.50");
  expect(formatPrice(undefined)).toContain("0.00");
});
