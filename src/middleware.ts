import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";


export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const accessToken =
    request.cookies.get(process.env.NEXT_PUBLIC_ACCESSTOKEN_TOKEN_NAME || "")
      ?.value;
  const refreshToken =
    request.cookies.get(process.env.NEXT_PUBLIC_REFRESH_TOKEN_NAME || "")
      ?.value;

  const hasAuth = !!accessToken && !!refreshToken;

  if (pathname === "/") {
    return hasAuth
      ? NextResponse.redirect(new URL("/dashboard", request.url))
      : NextResponse.redirect(new URL("/sign-in", request.url));
  }

  if (pathname.startsWith("/dashboard") || pathname.startsWith("/cms")) {
    if (!hasAuth) {
      return NextResponse.redirect(new URL("/sign-in", request.url));
    }
    return NextResponse.next();
  }

  if (hasAuth && (pathname.startsWith("/sign-in") || pathname.startsWith("/forget-password"))) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (!hasAuth && (pathname.startsWith("/sign-in") || pathname.startsWith("/forget-password"))) {
    return NextResponse.next();
  }

  // Let Next.js handle 404s
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};