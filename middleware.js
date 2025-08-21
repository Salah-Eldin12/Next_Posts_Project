import { NextResponse } from "next/server";
import { decrypt } from "./app/_lib/session";
import { cookies } from "next/headers";

export default async function middleware(req) {
  const protecdedRoutes = ["/profile", "/posts", "/author"];
  const authRoutes = [
    "/login",
    "/register",
    "/",
    "/verify-email",
    "/email-verified",
  ];

  const currentPath = req.nextUrl.pathname;
  const isProtectedRoute = protecdedRoutes.some((r) =>
    currentPath.startsWith(r)
  );
  const isAuthRoute = authRoutes.some((r) => currentPath.startsWith(r));

  const cookiesStore = await cookies();
  const sessionCookie = cookiesStore.get("session")?.value;
  const session = await decrypt(sessionCookie);

  // if the user not loged
  if (isProtectedRoute) {
    if (!session) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }
  // if the user loged
  else if (isAuthRoute) {
    if (session) {
      return NextResponse.redirect(new URL("/posts", req.url));
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
