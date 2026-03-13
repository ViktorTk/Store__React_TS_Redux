import { BaseAPI } from "./BaseAPI";
import type { IRawProduct } from "../types/IRawProduct";
import type { IProductDTO } from "../types/IProductDTO";

// const PRODUCTS_URL = "https://api.escuelajs.co/api/v1/products";
// const PRODUCTS_URL = "http://localhost:3001/products";

// const HEADERS = {
//   "Content-Type": "application/json",
// };

// // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // //

class ProductsAPI extends BaseAPI {
  endPoint;

  constructor(url: string, headers: { "Content-Type": string }, endP: string) {
    super(url, headers);
    this.endPoint = endP;
  }

  async getAll(): Promise<IRawProduct[]> {
    const response = await fetch(`${this.baseURL}/${this.endPoint}`, {
      headers: this.getHeadersWithAuth(),
    });
    return await response.json();
  }

  async getById(idx: string): Promise<IRawProduct> {
    const response = await fetch(`${this.baseURL}/${this.endPoint}/${idx}`, {
      headers: this.getHeadersWithAuth(),
    });
    return await response.json();
  }

  async addProduct(newProduct: IProductDTO): Promise<IRawProduct[]> {
    const response = await fetch(this.baseURL, {
      method: "POST",
      headers: this.getHeadersWithAuth(),
      body: JSON.stringify(newProduct),
    });
    return await response.json();
  }

  async removeProduct(idx: number): Promise<IRawProduct[]> {
    const response = await fetch(`${this.baseURL}/${this.endPoint}/${idx}`, {
      method: "DELETE",
      headers: this.getHeadersWithAuth(),
    });
    return await response.json();
  }
}

export default new ProductsAPI(
  "http://localhost:3001",
  { "Content-Type": "application/json" },
  "products",
);
