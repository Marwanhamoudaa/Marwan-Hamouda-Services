import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isAdminRequest } from "@/lib/admin.auth";

export function middleware(req: NextRequest) {
  const isAdmin = isAdminRequest(req);
  const pathname = req.nextUrl.pathname;

  // Non-admin trying to access dashboard → redirect to home
  if (pathname.startsWith("/dashboard") && !isAdmin) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};