
import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import {
  loginWithGoogle,
  type AdminUser,
} from "../services/authService";
import "./AdminLogin.css";

interface AdminLoginProps {
  onLogin: (user: AdminUser) => void;
}

function AdminLogin({ onLogin }: AdminLoginProps) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(credential?: string) {
    if (!credential) {
      setError("Google login failed. Please try again.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const user = await loginWithGoogle(credential);
      onLogin(user);
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "Access denied"
      ) {
        setError("This account is not authorized.");
      } else {
        setError("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="admin-login-page" dir="ltr">
      <div className="admin-login-card">

        <img
          src="/images/logo.webp"
          alt="HakunaMatata"
          className="admin-login-logo"
        />

        <span className="admin-login-label">
          ADMIN PORTAL
        </span>

        <h1>Welcome Back!</h1>

        <p className="admin-login-description">
          Sign in to manage your pet store.
        </p>

        <div className="admin-login-divider" />

        {loading ? (
          <p className="admin-login-loading">
            Signing in...
          </p>
        ) : (
          <div className="admin-google-button">
            <GoogleLogin
              onSuccess={(response) =>
                handleLogin(response.credential)
              }
              onError={() =>
                setError("Google login failed.")
              }
              theme="outline"
              size="large"
              shape="rectangular"
              text="signin_with"
            />
          </div>
        )}

        {error && (
          <p className="admin-login-error" role="alert">
            {error}
          </p>
        )}

        <p className="admin-login-security">
          🔒 Authorized administrators only
        </p>

        <div className="admin-login-footer">
          HakunaMatata • Pet Store
        </div>

      </div>
    </section>
  );
}

export default AdminLogin;
