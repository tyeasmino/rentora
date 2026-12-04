import { headers } from "next/headers"

import { auth } from "@/lib/auth"
import { authFetch } from "@/lib/core/server"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

export async function getSessionActor() {
    const session = await auth.api.getSession({ headers: await headers() })
    const user = session?.user
    if (!user?.email) return null

    return {
        id: user.id,
        email: user.email,
        name: user.name ?? user.email,
        role: String((user as { role?: string }).role ?? "customer"),
        token: session?.session?.token ?? "",
    }
}

/** Identity headers for the Express API — always derived from the session. */
export function actorHeaders(actor: {
    id?: string
    email: string
    role: string
}) {
    return {
        "x-user-id": actor.id ?? "",
        "x-user-email": actor.email,
        "x-user-role": actor.role,
    }
}

export async function forwardToApi(path: string, init: RequestInit) {
    const api = `${API_URL}${path}`
    const headers = new Headers(init.headers)
    if (init.body && !headers.has("content-type")) {
        // Express JSON parser expects this; without it req.body is empty.
        headers.set("content-type", "application/json")
    }
    const response = await authFetch(api, { ...init, headers })

    return new Response(await response.text(), {
        status: response.status,
        headers: {
            "content-type":
                response.headers.get("content-type") ?? "application/json",
        },
    })
}
