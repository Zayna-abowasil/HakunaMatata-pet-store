
const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api/products";

export interface ApiProduct {
  _id: string;
  nameAr: string;
  nameHe: string;
  price: number;
  category: string;
  image: string;
  createdAt?: string;
  updatedAt?: string;
}

export type ProductInput = Omit<
  ApiProduct,
  "_id" | "createdAt" | "updatedAt"
>;

// GET - Get all products
export async function getProducts(): Promise<ApiProduct[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}

// POST - Add product
export async function addProduct(
  product: ProductInput
): Promise<ApiProduct> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  if (!response.ok) {
    throw new Error("Failed to add product");
  }

  return response.json();
}

// PUT - Update product
export async function updateProduct(
  id: string,
  product: ProductInput
): Promise<ApiProduct> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  if (!response.ok) {
    throw new Error("Failed to update product");
  }

  return response.json();
}

// DELETE - Delete product
export async function deleteProduct(
  id: string
): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete product");
  }
}
