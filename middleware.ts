import { NextResponse, type NextRequest } from "next/server";

import { parseAuthUserFromCookieValue } from "@/shared/auth/auth-parser";
import type { UserRole } from "@/shared/types/auth";

const authCookieKey = "vp_auth";
const roleProtectedRoutes: Array<{ path: string; allowed: UserRole[] }> = [
  { path: "/templates", allowed: ["admin", "operador"] },
  { path: "/handoff", allowed: ["admin", "operador"] },
];

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isPublicRoute = pathname.startsWith("/login") || pathname.startsWith("/_next") || pathname.startsWith("/favicon");

  if (isPublicRoute) {
    return NextResponse.next();
  }

  const auth = parseAuthUserFromCookieValue(request.cookies.get(authCookieKey)?.value);
  if (!auth) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  const blockedRoute = roleProtectedRoutes.find(
    (route) => pathname === route.path || pathname.startsWith(`${route.path}/`),
  );

  if (blockedRoute && !blockedRoute.allowed.includes(auth.role)) {
    return NextResponse.redirect(new URL("/chat", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
};
