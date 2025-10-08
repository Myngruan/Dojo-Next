import { Product } from "../types/interfaces";

const API = "https://fakestoreapi.com";

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${API}/products`);
    const data = await response.json();
    console.log(data);
    return data;
}

export async function getProductById(id: number): Promise<Product> {
    const response = await fetch(`${API}/products/${id}`);
    const data = await response.json();
    return data;
}