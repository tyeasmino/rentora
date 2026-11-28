import { NextResponse, type NextRequest } from "next/server"

import { safeNextPath } from "@/lib/auth-redirect"

const sessionCookieNames = [
    "better-auth.session_token",
    "__Secure-better-auth.session_token",
]

/** Optimistic check only — real session validation happens at the data source. */
function isSignedIn(request: NextRequest) {
    return sessionCookieNames.some((name) =>
        Boolean(request.cookies.get(name)?.value)
    )
}

export function proxy(request: NextRequest) {
    const { pathname, search } = request.nextUrl
    const signedIn = isSignedIn(request)

    if (pathname.startsWith("/dashboard") && !signedIn) {
        const loginUrl = new URL("/login", request.url)
        loginUrl.searchParams.set("next", `${pathname}${search}`)
        return NextResponse.redirect(loginUrl)
    }

    if (
        (pathname === "/login" || pathname === "/register") &&
        signedIn
    ) {
        return NextResponse.redirect(
            new URL(safeNextPath(request.nextUrl.searchParams.get("next")), request.url)
        )
    }

    return NextResponse.next()
}

export const config = {
    matcher: ["/dashboard", "/dashboard/:path*", "/login", "/register"],
}
