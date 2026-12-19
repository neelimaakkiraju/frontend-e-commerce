import React from "react";
import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { createStore } from "./store";
import { fetchProducts, fetchCategories, fetchProductById } from "./api/productsApis";

// An explicit factory keeps Jest from loading the real module (axios 1.x is ESM-only for CRA's Jest 27).
jest.mock("./api/productsApis", () => ({
  fetchProducts: jest.fn(),
  fetchCategories: jest.fn(),
  fetchProductById: jest.fn(),
}));

const PRODUCTS = [
  { id: 1, title: "Backpack", price: 109.95, category: "men's clothing", description: "Carry things", image: "x.png", rating: { rate: 3.9, count: 120 } },
  { id: 2, title: "Gold Ring", price: 695, category: "jewelery", description: "Shiny", image: "y.png", rating: { rate: 4.6, count: 40 } },
  { id: 3, title: "Cotton Tee", price: 22.3, category: "men's clothing", description: "Soft", image: "z.png", rating: { rate: 4.1, count: 259 } },
];

function setup(route = "/", cart = []) {
  const store = createStore(cart);
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[route]}>
        <App />
      </MemoryRouter>
    </Provider>
  );
  return store;
}

beforeEach(() => {
  localStorage.clear();
  fetchProducts.mockResolvedValue(PRODUCTS);
  fetchCategories.mockResolvedValue(["men's clothing", "jewelery"]);
  fetchProductById.mockImplementation(async (id) => PRODUCTS.find((p) => String(p.id) === String(id)) || "");
});

test("lists products and filters by search", async () => {
  setup();
  expect(await screen.findByText("Backpack")).toBeInTheDocument();
  expect(screen.getByText("Gold Ring")).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/^search$/i), { target: { value: "ring" } });
  await waitFor(() => expect(screen.queryByText("Backpack")).not.toBeInTheDocument());
  expect(screen.getByText("Gold Ring")).toBeInTheDocument();
});

test("sorts by price", async () => {
  setup();
  await screen.findByText("Backpack");
  fireEvent.change(screen.getByLabelText(/sort by/i), { target: { value: "price-asc" } });
  const titles = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
  expect(titles).toEqual(["Cotton Tee", "Backpack", "Gold Ring"]);
});

test("shows a retry state when products fail to load", async () => {
  fetchProducts.mockRejectedValueOnce(new Error("Network Error"));
  setup();
  expect(await screen.findByText(/couldn't load products/i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /try again/i }));
  expect(await screen.findByText("Backpack")).toBeInTheDocument();
});

test("adds to cart from a card and updates the header count", async () => {
  const store = setup();
  fireEvent.click(await screen.findByRole("button", { name: /add backpack to cart/i }));
  expect(store.getState().cart.items).toHaveLength(1);
  expect(screen.getByRole("link", { name: /cart, 1 item/i })).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem("cart_items"))[0].id).toBe(1);
});

test("product page shows an error for an unknown product", async () => {
  setup("/product/999");
  expect(await screen.findByText(/couldn't find that product/i)).toBeInTheDocument();
});

test("cart shows real shipping progress and totals", async () => {
  setup("/cart", [{ id: 1, title: "Backpack", price: 50, image: "i.png", qty: 1 }]);
  expect(screen.getByText(/more for free shipping/i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /increase quantity for backpack/i }));
  fireEvent.click(screen.getByRole("button", { name: /increase quantity for backpack/i }));
  expect(await screen.findByText(/unlocked free shipping/i)).toBeInTheDocument();
});

test("checkout validates fields, then confirms the order and clears the cart", async () => {
  const store = setup("/checkout", [{ id: 1, title: "Backpack", price: 50, image: "i.png", qty: 2 }]);
  fireEvent.click(screen.getByRole("button", { name: /place order/i }));
  expect(screen.getByText(/enter your full name/i)).toBeInTheDocument();
  expect(screen.getByText(/enter your email/i)).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: "Asha Rao" } });
  fireEvent.change(screen.getByLabelText(/^email/i), { target: { value: "not-an-email" } });
  fireEvent.change(screen.getByLabelText(/shipping address/i), { target: { value: "12 MG Road, Bengaluru" } });
  fireEvent.click(screen.getByRole("button", { name: /place order/i }));
  expect(screen.getByText(/enter a valid email/i)).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/^email/i), { target: { value: "asha@example.com" } });
  fireEvent.click(screen.getByRole("button", { name: /place order/i }));
  expect(await screen.findByRole("heading", { name: /thank you, asha/i })).toBeInTheDocument();
  expect(store.getState().cart.items).toHaveLength(0);
  expect(within(screen.getByRole("main")).getByText(/SS-/)).toBeInTheDocument();
});

test("corrupt saved cart data does not crash the app", async () => {
  localStorage.setItem("cart_items", "{not json");
  jest.isolateModules(() => {
    const { loadCart } = require("./store/cartSlice");
    expect(loadCart()).toEqual([]);
  });
});
