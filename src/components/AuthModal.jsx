import React, { useState } from "react";
import { API_BASE_URL } from "../config";

export function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const dialog = React.useRef(null);
  React.useEffect(() => {
    if (!isOpen) {
      setPassword("");
      setError("");
      setIsLogin(true);
      setUsername("");
      setEmail("");
      return;
    }
    const node = dialog.current;
    node.showModal();
    node.querySelector("input")?.focus();
    return () => node.close();
  }, [isOpen]);
  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const endpoint = isLogin
      ? `${API_BASE_URL}/api/auth/login`
      : `${API_BASE_URL}/api/auth/register`;
    const body = isLogin
      ? { emailOrUsername: username || email, password }
      : { username, email, password };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Authentication failed.");
      }

      // Save session
      localStorage.setItem("travel_user_token", data.user.token);
      localStorage.setItem("travel_user", JSON.stringify(data.user));

      onLoginSuccess(data.user);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <dialog
      className="modal-overlay"
      ref={dialog}
      aria-labelledby="auth-title"
      onCancel={onClose}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          onClose();
        }
      }}
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button aria-label="Close" className="modal-close" onClick={onClose}>
          ✕
        </button>

        <div className="modal-header">
          <img src="/mark.svg" width="43" alt="" />
          <h2 id="auth-title">{isLogin ? "Welcome Back" : "Create Account"}</h2>
          <p>
            {isLogin
              ? "Sign in to access your trips and team workspaces."
              : "Save your itineraries and plan your next trip."}
          </p>
        </div>

        <div className="auth-tabs">
          <button
            className={`auth-tab ${isLogin ? "active" : ""}`}
            onClick={() => {
              setUsername("");
              setIsLogin(true);
              setError("");
            }}
          >
            Sign In
          </button>
          <button
            className={`auth-tab ${!isLogin ? "active" : ""}`}
            onClick={() => {
              setUsername("");
              setIsLogin(false);
              setError("");
            }}
          >
            Register
          </button>
        </div>

        {error && (
          <div role="alert" className="auth-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                autoComplete="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Choose a username"
                required
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="identity">
              {isLogin ? "Email or Username" : "Email Address"}
            </label>
            <input
              id="identity"
              autoComplete={isLogin ? "username" : "email"}
              type={isLogin ? "text" : "email"}
              value={isLogin ? username : email}
              onChange={(e) =>
                isLogin ? setUsername(e.target.value) : setEmail(e.target.value)
              }
              placeholder={isLogin ? "Username or email" : "you@example.com"}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              autoComplete={isLogin ? "current-password" : "new-password"}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="btn-auth-submit" disabled={loading}>
            {loading
              ? "Processing..."
              : isLogin
                ? "Sign In to Account"
                : "Register Account"}
          </button>
        </form>
      </div>
    </dialog>
  );
}
