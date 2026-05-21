import type { NextRequest } from "next/server";
import { isAdminRequest } from "@/lib/admin.auth";

export function isAdmin(req: NextRequest): boolean {
  return isAdminRequest(req);
}
