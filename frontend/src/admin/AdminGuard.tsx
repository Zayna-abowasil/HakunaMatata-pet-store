import { useEffect, useState } from "react";
import AdminLogin from "./AdminLogin";
import AdminDashboard from "./AdminDashboard";

import {
  getCurrentUser,
  logout,
  type AdminUser,
} from "../services/authService";

function AdminGuard() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  // Check admin session
  useEffect(() => {
    let active = true;

    async function checkSession() {
      try {
        const currentUser = await getCurrentUser();

        if (active) {
          setUser(currentUser);
        }
      } catch {
        if (active) {
          setUser(null);
          setError("Failed to check session.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    checkSession();

    return () => {
      active = false;
    };
  }, [retryCount]);

  // Retry session check
  function handleRetry() {
    setLoading(true);
    setError("");
    setRetryCount((previous) => previous + 1);
  }

  // Logout
  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    setError("");

    try {
      await logout();
      setUser(null);
    } catch {
      setError("Logout failed. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  }

  // Loading State
  if (loading) {
    return (
      <div className="admin-login-page">
        <p role="status">Checking session...</p>
      </div>
    );
  }

  // Error State
  if (!user && error) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-card">
          <p role="alert">{error}</p>

          <button
            type="button"
            onClick={handleRetry}
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  // Login
  if (!user) {
    return <AdminLogin onLogin={setUser} />;
  }

  // Authenticated Admin
  return (
    <>
      <div className="admin-account-bar" dir="ltr">
        <div className="admin-account-info">
          {user.picture && (
            <img
              src={user.picture}
              alt="Admin profile"
            />
          )}

          <div>
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </div>
        </div>

        <button
          type="button"
          className="admin-logout-btn"
          onClick={handleLogout}
          disabled={loggingOut}
        >
          {loggingOut ? "Signing out..." : "Logout"}
        </button>
      </div>

      {error && <p role="alert">{error}</p>}

      <AdminDashboard />
    </>
  );
}

export default AdminGuard;