import type { ProductInCartDTO } from "../dto/ProductInCartDTO";
import type { IProductInCartDTO } from "../types/IProductInCartDTO";

const LOCAL_STORAGE_KEY = "products-cart";

export const fGetLocalStorageCartProducts = (): Array<ProductInCartDTO> => {
  const json_data = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (json_data) {
    return JSON.parse(json_data);
  }
  return [];
};

export const fSetLocalStorageCartProducts = (
  data: Array<IProductInCartDTO>,
): void => {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
};
