import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("admin_token")?.value;
  const isDashboard = req.nextUrl.pathname.startsWith("/dashboard");
  if (isDashboard && token !== "my-secret-admin") {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}
export const config = {
    matcher: ["/dashboard/:path*"],
  };