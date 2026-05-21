"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { ADMIN_LOGIN_STYLES } from "@/lib/admin-login.styles";
import { HERO_CONFIG } from "@/lib/hero.config";

async function checkSession(): Promise<boolean> {
  try {
    const res = await fetch("/api/admin/session", { credentials: "include" });
    return res.ok;
  } catch {
    return false;
  }
}

export default function AdminLoginPage() {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(false);
  const [checking, setChecking] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const initial = HERO_CONFIG.name.charAt(0).toUpperCase();

  useEffect(() => {
    void checkSession().then((ok) => {
      setLoggedIn(ok);
      setChecking(false);
    });
  }, []);

  const handleLogin = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      setSubmitting(true);
      setError("");

      try {
        const res = await fetch("/api/admin/login", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        });

        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          setError(
            typeof data.error === "string"
              ? data.error
              : "Login failed. Check your username and password.",
          );
          return;
        }

        setLoggedIn(true);
        router.push("/dashboard");
      } catch {
        setError("Could not reach the server. Try again.");
      } finally {
        setSubmitting(false);
      }
    },
    [username, password, router],
  );

  const logout = async () => {
    await fetch("/api/admin/login", { method: "DELETE", credentials: "include" });
    setLoggedIn(false);
    setPassword("");
    router.push("/");
  };

  return (
    <>
      <style>{ADMIN_LOGIN_STYLES}</style>

      <div className="admin-login">
        <div className="admin-login-glow" aria-hidden="true" />
        <div className="admin-login-glow-2" aria-hidden="true" />
        <div className="admin-login-grid" aria-hidden="true" />

        <Link href="/" className="admin-login-back">
          ← Back to portfolio
        </Link>

        <div className="admin-login-card">
          <div className="admin-login-brand">
            <div className="admin-login-logo" aria-hidden="true">
              {initial}
            </div>
            <div className="admin-login-eyebrow">
              <span className="admin-login-eyebrow-dot" />
              Secure area
            </div>
            <h1 className="admin-login-title">
              Admin <span className="admin-login-title-accent">Login</span>
            </h1>
            <p className="admin-login-desc">
              Sign in to manage portfolio projects, inquiries, and dashboard
              content.
            </p>
          </div>

          {checking ? (
            <p className="admin-login-desc">Checking session…</p>
          ) : loggedIn ? (
            <>
              <div className="admin-login-status">
                <span className="admin-login-status-dot" />
                You are already signed in as admin
              </div>
              <div className="admin-login-actions">
                <button
                  type="button"
                  className="admin-login-btn admin-login-btn-primary"
                  onClick={() => router.push("/dashboard")}
                >
                  <span className="admin-login-btn-shimmer" aria-hidden="true" />
                  → Go to Dashboard
                </button>
                <button
                  type="button"
                  className="admin-login-btn admin-login-btn-ghost"
                  onClick={logout}
                >
                  ⏻ Sign out
                </button>
              </div>
            </>
          ) : (
            <form className="admin-login-form" onSubmit={handleLogin}>
              <div className="admin-login-field">
                <label className="admin-login-label" htmlFor="admin-user">
                  Username
                </label>
                <input
                  id="admin-user"
                  className="admin-login-input"
                  type="text"
                  name="username"
                  placeholder=""
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="admin-login-field">
                <label className="admin-login-label" htmlFor="admin-pass">
                  Password
                </label>
                <input
                  id="admin-pass"
                  className="admin-login-input"
                  type="password"
                  name="password"
                  placeholder="••••••••••"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && (
                <p className="admin-login-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="admin-login-btn admin-login-btn-primary"
                disabled={submitting}
              >
                <span className="admin-login-btn-shimmer" aria-hidden="true" />
                {submitting ? "Signing in…" : "🔐 Sign in"}
              </button>

              <div className="admin-login-divider">or</div>
              <Link
                href="/"
                className="admin-login-btn admin-login-btn-secondary"
              >
                View public site
              </Link>
            </form>
          )}

          <p className="admin-login-footer">
            <strong>{HERO_CONFIG.name}</strong> · Portfolio admin
          </p>
        </div>
      </div>
    </>
  );
}
