import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Read tokens (assuming cookies)
  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;
  const role = request.cookies.get("role")?.value; // 'admin' or 'user'

  const isLoggedIn = !!accessToken && !!refreshToken;

  // Public auth pages (should not be visible to logged-in users)
  if (pathname.startsWith("/auth/login") || pathname.startsWith("/auth/register")) {
    if (isLoggedIn) {
      if (role === "admin") {
        return NextResponse.redirect(new URL("/admin/dashboard", request.url));
      } else {
        return NextResponse.redirect(new URL("/", request.url));
      }
    }
    return NextResponse.next();
  }

  // Protected routes for all logged-in users
  const protectedRoutes = ["/", "/profile"];
  if (protectedRoutes.some((route) => pathname.startsWith(route))) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL("/auth/login", request.url));
    }
  }

  // Admin-only routes
  const adminRoutes = [
    "/admin/dashboard",
    "/admin/add-question",
    "/admin/user-management",
  ];
  if (adminRoutes.some((route) => pathname.startsWith(route))) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL("/auth/login", request.url));
    }
    if (role !== "admin") {
      return NextResponse.redirect(new URL("/", request.url)); // deny non-admins
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/profile",
    "/auth/login",
    "/auth/register",
    "/admin/:path*",
  ],
};
