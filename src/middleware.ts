import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const isTargetingAdmin = req.nextUrl.pathname.startsWith("/admin");

    
    if (isTargetingAdmin && token?.role !== "Admin") {
      return NextResponse.redirect(new URL("/", req.url));
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
 matcher: ["/", "/admin/:path*"],
};
