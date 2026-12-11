import type { Product } from "../types/product";
import fetchJson from "./http";

export default function getProducts(): Promise<Product[]> {
  return fetchJson<Product[]>("/products");
}
