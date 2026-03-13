import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import ProductsAPI from "../api/ProductsAPI";
import { ProductListDTO } from "../dto/ProductDTO";

export const fetchProducts = createAsyncThunk("products/fetchAll", async () => {
  const response = await ProductsAPI.getAll();
  return new ProductListDTO(response).toArray();
});

const productsSlice = createSlice({
  name: "products",
  initialState: {
    items: [] as unknown as ProductListDTO,
    status: "idle",
    error: null as string | null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.error.message ??
          "Неизвестная ошибка при обновлении состояния products";
      });
  },
});

export default productsSlice.reducer;
