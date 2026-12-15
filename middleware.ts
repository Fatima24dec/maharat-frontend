import { NextResponse, type NextRequest } from "next/server";

const TOKEN = "maharat_token";
const GUEST_ONLY = ["/login", "/register", "/forgot-password"];

export function middleware(req: NextRequest) {
  const signedIn = Boolean(req.cookies.get(TOKEN)?.value);
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/dashboard") && !signedIn) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  if (GUEST_ONLY.includes(pathname) && signedIn) {
    const url = req.nextUrl.clone();
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/register", "/forgot-password"],
};