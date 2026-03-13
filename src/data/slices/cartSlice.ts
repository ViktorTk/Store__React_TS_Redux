import { createSlice } from "@reduxjs/toolkit";
import { fGetLocalStorageCartProducts } from "../locaStorage/localStorageCartProducts";

const productsInCart = fGetLocalStorageCartProducts();

const cartSlice = createSlice({
  name: "cart",
  initialState: productsInCart,
  reducers: {
    incrementProductInCart(state, action) {
      const findProduct = state.find(
        (product) => product.id === action.payload.id,
      );

      if (findProduct) {
        findProduct.count++;
      } else {
        state.push({ ...action.payload, count: 1 });
      }
    },

    decrementProductInCart(state, action) {
      const findProduct = state.find(
        (product) => product.id === action.payload.id,
      );

      if (findProduct) {
        if (findProduct.count <= 1) {
          return state.filter((product) => product.id !== findProduct.id);
        }
        findProduct.count--;
      }
    },

    removeProductInCart(state, action) {
      const findProduct = state.find(
        (product) => product.id === action.payload.id,
      );

      if (findProduct) {
        return state.filter((product) => product.id !== findProduct.id);
      }
    },

    deleteAllProductInCart() {
      return [];
    },
  },
});

export const {
  incrementProductInCart,
  decrementProductInCart,
  removeProductInCart,
  deleteAllProductInCart,
} = cartSlice.actions;
export default cartSlice.reducer;
