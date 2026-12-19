import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchProducts, fetchCategories, fetchProductById } from "../api/productsApis";
import { getCache, setCache } from "../utils/cache";

export const loadProducts = createAsyncThunk("products/loadAll", async () => {
  const cached = getCache("products_list");
  if (cached) return cached;
  const data = await fetchProducts();
  setCache("products_list", data);
  return data;
});

export const loadCategories = createAsyncThunk("products/loadCategories", async () => {
  const cached = getCache("categories");
  if (cached) return cached;
  const data = await fetchCategories();
  setCache("categories", data, 60 * 60 * 1000);
  return data;
});

export const loadProduct = createAsyncThunk("products/loadOne", async (id, { getState }) => {
  // Prefer what we already have: instant navigation from the listing.
  const known = getState().products.list.find((p) => String(p.id) === String(id));
  if (known) return known;
  const cached = getCache(`product_${id}`);
  if (cached) return cached;
  const data = await fetchProductById(id);
  if (!data || !data.id) throw new Error("Product not found");
  setCache(`product_${id}`, data);
  return data;
});

const errorMessage = (action) => action.error?.message || "Something went wrong";

const productsSlice = createSlice({
  name: "products",
  initialState: {
    list: [],
    listStatus: "idle", // idle | loading | succeeded | failed
    listError: null,
    categories: [],
    selected: null,
    selectedStatus: "idle",
    selectedError: null,
  },
  reducers: {
    clearSelected(state) {
      state.selected = null;
      state.selectedStatus = "idle";
      state.selectedError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadProducts.pending, (s) => {
        s.listStatus = "loading";
        s.listError = null;
      })
      .addCase(loadProducts.fulfilled, (s, a) => {
        s.listStatus = "succeeded";
        s.list = a.payload;
      })
      .addCase(loadProducts.rejected, (s, a) => {
        s.listStatus = "failed";
        s.listError = errorMessage(a);
      })
      .addCase(loadCategories.fulfilled, (s, a) => {
        s.categories = a.payload;
      })
      .addCase(loadProduct.pending, (s) => {
        s.selectedStatus = "loading";
        s.selectedError = null;
        s.selected = null;
      })
      .addCase(loadProduct.fulfilled, (s, a) => {
        s.selectedStatus = "succeeded";
        s.selected = a.payload;
      })
      .addCase(loadProduct.rejected, (s, a) => {
        s.selectedStatus = "failed";
        s.selectedError = errorMessage(a);
      });
  },
});

export const { clearSelected } = productsSlice.actions;
export default productsSlice.reducer;
