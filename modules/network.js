import { displayProducts } from "./ui.js";

const productUrl = "https://fakestoreapi.com/products";

// function to fetch products
export async function fetchProducts() {
  const res = await fetch(productUrl);
  const data = await res.json();
  displayProducts(data);
}
