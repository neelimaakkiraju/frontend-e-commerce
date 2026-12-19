import reducer, { addToCart, updateQty, removeItem, clearCart, loadCart } from "./cartSlice";

const product = { id: 7, title: "Lamp", price: 30, image: "l.png" };
const empty = { items: [] };

test("adding the same product merges quantities and caps at 10", () => {
  let s = reducer(empty, addToCart({ product, qty: 6 }));
  s = reducer(s, addToCart({ product, qty: 6 }));
  expect(s.items).toHaveLength(1);
  expect(s.items[0].qty).toBe(10);
});

test("updateQty clamps, removeItem and clearCart work", () => {
  let s = reducer(empty, addToCart({ product, qty: 2 }));
  s = reducer(s, updateQty({ id: 7, qty: 0 }));
  expect(s.items[0].qty).toBe(1);
  s = reducer(s, updateQty({ id: 7, qty: 50 }));
  expect(s.items[0].qty).toBe(10);
  expect(reducer(s, removeItem(7)).items).toHaveLength(0);
  expect(reducer(s, clearCart()).items).toHaveLength(0);
});

test("loadCart drops malformed entries instead of throwing", () => {
  localStorage.setItem("cart_items", JSON.stringify([{ id: 1, title: "ok", price: 5, qty: 99 }, { id: "x" }, null]));
  expect(loadCart()).toEqual([{ id: 1, title: "ok", price: 5, image: "", qty: 10 }]);
  localStorage.setItem("cart_items", "[[[");
  expect(loadCart()).toEqual([]);
});
