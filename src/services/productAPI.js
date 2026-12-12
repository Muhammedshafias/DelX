
const API_URL = "https://dummyjson.com/products";

// Common function to fetch API data
async function fetchAPI(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch products. Please try again.");
  }

  return await response.json();
}

// Get all products
export async function getProducts() {
  const data = await fetchAPI(`${API_URL}?limit=0`);
  return data.products;
}

// Search products
export async function searchProducts(query) {
  const data = await fetchAPI(
    `${API_URL}/search?q=${encodeURIComponent(query)}`
  );

  return data.products;
}

// Get all product categories
export async function getCategories() {
  return await fetchAPI(`${API_URL}/category-list`);
}

// Get products by category
export async function getProductsByCategory(category) {
  const data = await fetchAPI(
    `${API_URL}/category/${encodeURIComponent(category)}`
  );

  return data.products;
}
