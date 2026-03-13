import type { IProductData } from "./IProductData";
import type { ProductInCartDTO } from "../dto/ProductInCartDTO";

export interface IProductInCartDTO extends IProductData {
  count: number;
}

// --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- ---

export interface IProductListInCartDTO {
  get productsInCart(): ProductInCartDTO[];
  get countInCart(): number;

  getPriceMultipliedByCountAll(): number;
  getFormattedPriceMultipliedByCountAll(): string;
  getById(id: string): ProductInCartDTO | null;
  getPriceMultipliedByCountById(id: string): number;
  getFormattedPriceMultipliedByCountById(id: string): string;
  incrementCountInCart(id: string, newProduct: IProductInCartDTO): void;
  decrementCountInCart(id: string): void;
}
