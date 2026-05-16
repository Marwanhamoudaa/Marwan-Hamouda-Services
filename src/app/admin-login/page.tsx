"use client";

export default function AdminLogin() {
  const login = () => {
    document.cookie =
      "admin_token=my-secret-admin; path=/";
    alert("You are admin now!");
  };

  const logout = () => {
    document.cookie =
      "admin_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC";
    alert("Logged out!");
  };

  return (
    <div>
      <button onClick={login}>
        Login as Admin
      </button>

      <button onClick={logout}>
        Logout
      </button>
    </div>
  );
}