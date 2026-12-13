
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
  imagePublicId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type ProductInput = Omit<
  ApiProduct,
  "_id" | "createdAt" | "updatedAt"
>;

// Handle authentication errors
function checkAuthError(response: Response): void {
  if (response.status === 401) {
    throw new Error("Session expired. Please sign in again.");
  }

  if (response.status === 403) {
    throw new Error("Access denied.");
  }
}

// GET - Get all products (Public)
export async function getProducts(): Promise<ApiProduct[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}

// POST - Add product (Admin only)
export async function addProduct(
  product: ProductInput
): Promise<ApiProduct> {
  const response = await fetch(API_URL, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  checkAuthError(response);

  if (!response.ok) {
    throw new Error("Failed to add product");
  }

  return response.json();
}

// PUT - Update product (Admin only)
export async function updateProduct(
  id: string,
  product: ProductInput
): Promise<ApiProduct> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  checkAuthError(response);

  if (!response.ok) {
    throw new Error("Failed to update product");
  }

  return response.json();
}

// DELETE - Delete product (Admin only)
export async function deleteProduct(
  id: string
): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  checkAuthError(response);

  if (!response.ok) {
    throw new Error("Failed to delete product");
  }
}
