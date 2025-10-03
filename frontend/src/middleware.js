import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

// Define which roles can access which paths
const routeRoles = [
  { path: "/Books", roles: ["admin", "superAdmin"] }, // multiple routes prefix
  { path: "/Categories", roles: ["admin", "superAdmin"] },
  { path: "/Users/Account", roles: ["superAdmin"] }, // only superAdmin
];

export function middleware(req) {
  const token = req.cookies.get("BMSToken")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/Login", req.url));
  }

  try {
    const decoded = jwt.decode(token);
    if (!decoded) throw new Error("Invalid token");

    const userRole = decoded.role;
    const matchedRoute = routeRoles.find((route) =>
      req.nextUrl.pathname.startsWith(route.path)
    );

    // If route is protected and user role is not allowed
    if (matchedRoute && !matchedRoute.roles.includes(userRole)) {
      return NextResponse.redirect(new URL("/Unauthorized", req.url));
    }

    // User has access
    return NextResponse.next();
  } catch (err) {
    console.error("Token error:", err);
    return NextResponse.redirect(new URL("/Login", req.url));
  }
}

// Apply middleware to all routes that need protection
export const config = {
  matcher: [
    "/Books/Add",
    "/Books/View",
    "/Books/Update/:path*",
    "/Categories/Update/:path*",
    "/Categories/Add",
    "/Categories/View",
    "/Users/Account",
  ],
};
