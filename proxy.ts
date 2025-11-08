import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const { nextUrl } = req;
  const isOnDashboard = nextUrl.pathname.startsWith("/dashboard");
  const isOnSignIn = nextUrl.pathname.startsWith("/auth/signin");
  const isOnApiAuth = nextUrl.pathname.startsWith("/api/auth");

  // Allow API auth routes to pass through
  if (isOnApiAuth) {
    return NextResponse.next();
  }

  // Protect dashboard routes - redirect to signin if not authenticated
  if (isOnDashboard) {
    if (!isLoggedIn) {
      const signInUrl = new URL("/auth/signin", nextUrl.origin);
      signInUrl.searchParams.set("callbackUrl", nextUrl.pathname);
      return NextResponse.redirect(signInUrl);
    }
    return NextResponse.next();
  }

  // Redirect authenticated users away from signin page
  if (isOnSignIn) {
    if (isLoggedIn) {
      const callbackUrl = nextUrl.searchParams.get("callbackUrl") || "/dashboard";
      return NextResponse.redirect(new URL(callbackUrl, nextUrl.origin));
    }
    return NextResponse.next();
  }

  return NextResponse.next();
});

// Configure which routes the middleware should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public folder)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};

