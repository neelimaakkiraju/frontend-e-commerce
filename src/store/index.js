import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productSlice";
import cartReducer, { loadCart, saveCart } from "./cartSlice";

export function createStore(preloadedCart = loadCart()) {
  const store = configureStore({
    reducer: { products: productsReducer, cart: cartReducer },
    preloadedState: { cart: { items: preloadedCart } },
  });

  let lastItems = store.getState().cart.items;
  store.subscribe(() => {
    const items = store.getState().cart.items;
    if (items !== lastItems) {
      lastItems = items;
      saveCart(items);
    }
  });
  return store;
}

export const store = createStore();
