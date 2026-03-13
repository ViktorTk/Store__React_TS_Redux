import type { IRawProduct } from "./IRawProduct";
import type { IProductData } from "./IProductData";
import type { ICategory } from "./IRawProduct";
import type { ProductListDTO } from "../dto/ProductDTO";

export interface IProductDTO extends IRawProduct {
  getFormattedPrice(): string;
  getMainPhoto(): string | null;
  toJSON(): IProductData;
}

// --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- ---

export interface IProductListDTO {
  getAll(): IProductData[];
  getById(id: string): IProductData | null;
  // getByCategory(categoryId: ICategory["id"]): IProductDTO[];
  getCount(): number;
  getCountByCategory(categoryId: ICategory["id"]): number;
  getTotalPrice(): number;
  filterByPrice(minPrice?: number, maxPrice?: number): IProductData[];
  sortByPrice(asc: boolean): ProductListDTO;
  sortByName(asc: boolean): ProductListDTO;
  toArray(): IProductData[];
}
