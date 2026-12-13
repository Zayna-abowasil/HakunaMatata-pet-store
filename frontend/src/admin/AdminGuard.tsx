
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

  useEffect(() => {
    checkSession();
  }, []);

  async function checkSession() {
    setLoading(true);
    setError("");

    try {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
    } catch {
      setUser(null);
      setError("Failed to check session.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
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

  if (loading) {
    return (
      <div className="admin-login-page">
        <p>Checking session...</p>
      </div>
    );
  }

  if (!user && error) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-card">
          <p role="alert">{error}</p>
          <button onClick={checkSession}>
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AdminLogin onLogin={setUser} />;
  }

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
