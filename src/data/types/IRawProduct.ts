export interface ICategory {
  id: string;
  name: string;
  slug: string;
  image: string;
}

export interface IRawProduct {
  id: string;
  title: string;
  slug: string;
  price: number;
  description: string;
  images: string[];
  category: ICategory;
}
