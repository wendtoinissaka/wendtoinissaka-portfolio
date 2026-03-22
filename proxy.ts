// proxy.ts (à la racine du projet)
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Login accessible
  if (pathname === "/admin/login") {
    return NextResponse.next()
  }
  
  // Protéger /admin/*
  if (pathname.startsWith("/admin")) {
    const token = request.cookies.get("next-auth.session-token")?.value ||
                  request.cookies.get("__Secure-next-auth.session-token")?.value
    
    if (!token) {
      return NextResponse.redirect(new URL("/admin/login", request.url))
    }
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: ["/admin/:path*"],
}