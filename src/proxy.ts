import { NextRequest, NextResponse } from "next/server";
import { isRequestAuthorized } from "@/lib/auth";

const PUBLIC_PATHS = new Set([
  "/login",
  "/api/auth/login",
  "/api/auth/logout",
  "/api/health",
]);

const PUBLIC_STATIC_ASSETS = new Set([
  "/file.svg",
  "/globe.svg",
  "/next.svg",
  "/vercel.svg",
  "/window.svg",
]);

function isPublicRequest(pathname: string): boolean {
  if (PUBLIC_PATHS.has(pathname)) {
    return true;
  }
  return !pathname.startsWith("/api/") && PUBLIC_STATIC_ASSETS.has(pathname);
}

/**
 * Next.js 16 request proxy gating all pages and API routes behind `SITE_PASSWORD`
 * when configured.
 */
export function proxy(request: NextRequest): NextResponse {
  const { pathname, search } = request.nextUrl;

  if (isPublicRequest(pathname) || isRequestAuthorized(request)) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const nextTarget = encodeURIComponent(`${pathname}${search}`);
  return NextResponse.redirect(new URL(`/login?next=${nextTarget}`, request.url));
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
