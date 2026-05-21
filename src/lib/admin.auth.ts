import type { NextRequest } from "next/server";

/** Strip leading @ so @Marwanhamouda and Marwanhamouda both work */
export function normalizeUsername(input: string): string {
  return input.trim().replace(/^@+/, "");
}

/** Constant-time string compare — works in Edge and Node (no node:crypto) */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export function getAdminUsername(): string {
  return normalizeUsername(process.env.ADMIN_USERNAME ?? "");
}

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD ?? "";
}

/** Session cookie value — set ADMIN_SESSION_TOKEN in .env */
export function getAdminSessionToken(): string {
  return (
    process.env.ADMIN_SESSION_TOKEN ??
    process.env.ADMIN_SESSION_SECRET ??
    ""
  );
}

export function verifyAdminCredentials(
  username: string,
  password: string,
): boolean {
  const expectedUser = getAdminUsername();
  const expectedPass = getAdminPassword();

  if (!expectedUser || !expectedPass) {
    console.error("ADMIN_USERNAME or ADMIN_PASSWORD is not set in .env");
    return false;
  }

  return (
    safeEqual(normalizeUsername(username), expectedUser) &&
    safeEqual(password, expectedPass)
  );
}

export function isAdminRequest(req: NextRequest): boolean {
  const token = req.cookies.get("admin_token")?.value;
  const expected = getAdminSessionToken();
  if (!token || !expected) return false;
  return safeEqual(token, expected);
}
