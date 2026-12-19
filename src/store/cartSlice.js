import { createSlice } from "@reduxjs/toolkit";
import { clampQty, MAX_QTY } from "../utils/cart";

export const CART_STORAGE_KEY = "cart_items";

// Reads the saved cart defensively: corrupt or tampered data must never crash the app.
export function loadCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((i) => i && Number.isFinite(i.id) && Number.isFinite(i.price) && typeof i.title === "string")
      .map((i) => ({ id: i.id, title: i.title, price: i.price, image: i.image || "", qty: clampQty(i.qty) }));
  } catch {
    return [];
  }
}

export function saveCart(items) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* best effort */
  }
}

// Reducers are pure — persistence is handled by a store subscription (see store/index.js).
const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    addToCart(state, action) {
      const { product, qty = 1 } = action.payload;
      const existing = state.items.find((i) => i.id === product.id);
      if (existing) {
        existing.qty = Math.min(MAX_QTY, existing.qty + qty);
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          qty: clampQty(qty),
        });
      }
    },
    updateQty(state, action) {
      const { id, qty } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) item.qty = clampQty(qty);
    },
    removeItem(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, updateQty, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
