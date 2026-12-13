
const AUTH_URL =
  import.meta.env.VITE_AUTH_URL ||
  "http://localhost:5000/api/auth";

export interface AdminUser {
  name: string;
  email: string;
  picture?: string;
  role?: string;
}

// Login with Google
export async function loginWithGoogle(
  credential: string
): Promise<AdminUser> {
  const response = await fetch(`${AUTH_URL}/google`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ credential }),
  });

  if (response.status === 403) {
    throw new Error("Access denied");
  }

  if (!response.ok) {
    throw new Error("Google login failed");
  }

  const data = await response.json();

  return data.user;
}

// Check current session
export async function getCurrentUser(): Promise<AdminUser | null> {
  const response = await fetch(`${AUTH_URL}/me`, {
    method: "GET",
    credentials: "include",
  });

  if (response.status === 401 || response.status === 403) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Failed to check session");
  }

  const data = await response.json();

  return data.user;
}

// Logout
export async function logout(): Promise<void> {
  const response = await fetch(`${AUTH_URL}/logout`, {
    method: "POST",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Logout failed");
  }
}
