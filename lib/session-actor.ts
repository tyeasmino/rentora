import { headers } from "next/headers"

import { auth } from "@/lib/auth"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

export async function getSessionActor() {
    const session = await auth.api.getSession({ headers: await headers() })
    const user = session?.user
    if (!user?.email) return null

    return {
        email: user.email,
        name: user.name ?? user.email,
        role: String((user as { role?: string }).role ?? "customer"),
    }
}

export async function forwardToApi(path: string, init: RequestInit) {
    const response = await fetch(`${API_URL}${path}`, {
        ...init,
        headers: {
            "content-type": "application/json",
            ...init.headers,
        },
        cache: "no-store",
    })

    return new Response(await response.text(), {
        status: response.status,
        headers: {
            "content-type":
                response.headers.get("content-type") ?? "application/json",
        },
    })
}
