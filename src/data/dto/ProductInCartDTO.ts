import type { IProductInCartDTO } from "../types/IProductInCartDTO";
import type { IProductListInCartDTO } from "../types/IProductInCartDTO";
import { ProductDTO } from "./ProductDTO";

export class ProductInCartDTO extends ProductDTO {
  #count: number;

  constructor(data: IProductInCartDTO) {
    super(data);
    this.#count = data.count ?? 1;
  }

  get count(): number {
    return this.#count;
  }

  getPriceMultipliedByCount(): number {
    return this.price * this.#count;
  }

  getFormattedTotalPrice(): string {
    return `${this.getPriceMultipliedByCount().toLocaleString("ru-RU")} ₽`;
  }

  increment(): this {
    this.#count += 1;
    return this;
  }

  decrement(): this {
    this.#count = Math.max(1, this.#count - 1);
    return this;
  }

  // Для создания обновлённой копии

  toJSON(): IProductInCartDTO {
    return {
      ...super.toJSON(),
      count: this.#count,
    };
  }
}

// --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- ---

export class ProductListInCartDTO implements IProductListInCartDTO {
  #productsInCart: ProductInCartDTO[];

  constructor(data: IProductInCartDTO[]) {
    this.#productsInCart = data.map((el) => new ProductInCartDTO(el));
  }

  get productsInCart(): ProductInCartDTO[] {
    return this.#productsInCart;
  }

  get countInCart(): number {
    return this.#productsInCart.length;
  }

  // методы

  getPriceMultipliedByCountAll(): number {
    return this.productsInCart.reduce((acc, product) => {
      return (acc += product.price * product.count);
    }, 0);
  }

  getFormattedPriceMultipliedByCountAll(): string {
    return `${this.getPriceMultipliedByCountAll().toLocaleString("ru-RU")} ₽`;
  }

  getById(id: string): ProductInCartDTO | null {
    const findProduct = this.#productsInCart.find(
      (product) => product.id === id,
    );

    return findProduct ?? null;
  }

  getPriceMultipliedByCountById(id: string): number {
    const findProduct = this.#productsInCart.find(
      (product) => product.id === id,
    );

    if (findProduct) {
      return findProduct.price * findProduct.count;
    }
    return 0;
  }

  getFormattedPriceMultipliedByCountById(id: string): string {
    const findProduct = this.#productsInCart.find(
      (product) => product.id === id,
    );

    if (findProduct) {
      return `${(findProduct.price * findProduct.count).toLocaleString("ru-RU")} ₽`;
    }
    return "- ₽";
  }

  incrementCountInCart(id: string, newProduct: IProductInCartDTO): void {
    const findProduct = this.#productsInCart.find(
      (product) => product.id === id,
    );

    if (findProduct) {
      findProduct.increment();
    } else {
      const addedProduct = new ProductInCartDTO(newProduct);
      this.#productsInCart.push(addedProduct);
    }
  }

  decrementCountInCart(id: string): void {
    const findProduct = this.#productsInCart.find(
      (product) => product.id === id,
    );

    if (findProduct && findProduct.count > 0) {
      findProduct.decrement();
    } else if (findProduct && findProduct.count === 0) {
      this.#productsInCart = this.#productsInCart.filter(
        (product) => product.id !== id,
      );
    }
  }
}
