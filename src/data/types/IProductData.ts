import type { ICategory } from "./IRawProduct";

export interface IProductData {
  id: string;
  title: string;
  slug: string;
  price: number;
  description: string;
  images: string[];
  category: ICategory;

  formattedPrice: string;
  mainPhoto: string | null;
}
