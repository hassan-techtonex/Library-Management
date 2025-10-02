import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function middleware(req) {
  const token = req.cookies.get("BMSToken")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/Login", req.url));
  }

  try {
    const decoded = jwt.decode(token); // if you want to verify, use jwt.verify with secret
    console.log("Decoded token:", decoded);

    const { role } = decoded;

    // ✅ Allow both admin and superAdmin
    const allowedRoles = ["admin", "superAdmin"];

    if (
      (req.nextUrl.pathname.startsWith("/Books/Add") ||
        req.nextUrl.pathname.startsWith("/Books/View")) &&
      !allowedRoles.includes(role)
    ) {
      return NextResponse.redirect(new URL("/Unauthorized", req.url));
    }

    return NextResponse.next();
  } catch (err) {
    console.error("Invalid token:", err);
    return NextResponse.redirect(new URL("/Login", req.url));
  }
}

// ✅ Apply middleware to protected routes
export const config = {
  matcher: [
    "/Books/Add",
    "/Books/View",
    "/Books/Update/:path*",
    "/Categories/Update/:path*",
    "/Categories/Add",
    "/Categories/View",
  ],
};
