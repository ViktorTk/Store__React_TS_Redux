import type { ICategory, IRawProduct } from "../types/IRawProduct";
import type { IProductDTO } from "../types/IProductDTO";
import type { IProductData } from "../types/IProductData";
import type { IProductListDTO } from "../types/IProductDTO";

export class ProductDTO implements IProductDTO {
  // приватные поля

  #id: string;
  #title: string;
  #slug: string;
  #price: number;
  #description: string;
  #images: string[];
  #category: ICategory;

  // конструктор

  constructor(data: IRawProduct) {
    this.#id = data.id;
    this.#title = data.title;
    this.#slug = data.slug;
    this.#price = data.price;
    this.#description = data.description;
    this.#images = data.images ? [...data.images] : [];
    this.#category = { ...data.category };
  }

  // геттеры

  get id(): IProductDTO["id"] {
    return this.#id;
  }

  get title(): IProductDTO["title"] {
    return this.#title;
  }

  get slug(): IProductDTO["slug"] {
    return this.#slug;
  }

  get price(): IProductDTO["price"] {
    return this.#price;
  }

  get description(): IProductDTO["description"] {
    return this.#description;
  }

  get images(): IProductDTO["images"] {
    return [...this.#images];
  }

  get category(): IProductDTO["category"] {
    return structuredClone(this.#category);
  }

  // методы

  getFormattedPrice(): string {
    return `${this.#price.toLocaleString("ru-RU")} ₽`;
  }

  getMainPhoto(): string | null {
    return this.#images[0] ?? null;
  }

  toJSON(): IProductData {
    return {
      id: this.id,
      title: this.title,
      slug: this.slug,
      price: this.price,
      description: this.description,
      images: this.images,
      category: this.category,

      formattedPrice: this.getFormattedPrice(),
      mainPhoto: this.getMainPhoto(),
    };
  }
}

// --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- ---

export class ProductListDTO implements IProductListDTO {
  // приватные поля

  #products: ProductDTO[];

  // конструктор

  constructor(products: Array<ProductDTO | IRawProduct>) {
    this.#products = products.map((product) =>
      product instanceof ProductDTO ? product : new ProductDTO(product),
    );
  }

  // методы

  getAll(): IProductData[] {
    return this.#products.map((product) => product.toJSON());
  }

  // getCategoryList(): ICategory[] {
  //   const products = this.getAll();
  //   const categoryMap = new Map();

  //   products.forEach((product) => {
  //     const { id, name, image } = product.category;

  //     if (!categoryMap.has(id)) {
  //       categoryMap.set(product.category.id, { id, name, image });
  //     }
  //   });

  //   const categoryArr = Array.from(categoryMap.values());

  //   return categoryArr;
  // }

  getById(id: string): IProductData | null {
    const findProduct = this.#products.find((product) => product.id === id);

    return findProduct ? findProduct.toJSON() : null;
  }

  getByCategory(categoryId: ICategory["id"]): IProductData[] {
    const filteredProducts = this.#products.filter(
      (product) => product.category.id === categoryId,
    );

    return filteredProducts.map((product) => product.toJSON());
  }

  getCount(): number {
    return this.#products.length;
  }

  getCountByCategory(categoryId: ICategory["id"]): number {
    const filteredProducts = this.#products.filter(
      (product) => product.category.id === categoryId,
    );

    return filteredProducts.length;
  }

  getTotalPrice(): number {
    return this.#products.reduce((sum, p) => sum + p.price, 0);
  }

  // // фильтрация по цене

  filterByPrice(minPrice?: number, maxPrice?: number): IProductData[] {
    let filtered = [...this.#products];

    if (minPrice !== undefined) {
      filtered = filtered.filter((p) => p.price >= minPrice);
    }

    if (maxPrice !== undefined) {
      filtered = filtered.filter((p) => p.price <= maxPrice);
    }

    return filtered.map((p) => p.toJSON());
  }

  // // сортировать по цене

  sortByPrice(asc: boolean = true): ProductListDTO {
    const sorted = [...this.#products].sort((a, b) => {
      return asc ? a.price - b.price : b.price - a.price;
    });

    return new ProductListDTO(sorted);
  }

  // // сортировать по названию

  sortByName(asc: boolean = true): ProductListDTO {
    const sorted = [...this.#products].sort((a, b) => {
      return asc
        ? a.title.localeCompare(b.title, "ru")
        : b.title.localeCompare(a.title, "ru");
    });

    return new ProductListDTO(sorted);
  }

  // преобразование

  toArray(): IProductData[] {
    return this.getAll();
  }
}
