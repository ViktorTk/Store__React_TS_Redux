import { getToken } from "../../utils/tokenHelper";

export class BaseAPI {
  baseURL: string;
  defaultHeaders: { "Content-Type": string };

  constructor(url: string, headers: { "Content-Type": string }) {
    this.baseURL = url;
    this.defaultHeaders = headers;
  }

  // // методы

  protected getHeadersWithAuth(): Record<string, string> {
    const headers: Record<string, string> = { ...this.defaultHeaders };

    const token = getToken();

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    return headers;
  }
}
