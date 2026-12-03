import { headers } from "next/headers"

import { auth } from "@/lib/auth"
import { getSessionActor } from "@/lib/session-actor"

export const dynamic = "force-dynamic"

export async function GET(request: Request) {
    const actor = await getSessionActor()
    if (!actor) {
        return Response.json({ error: "Sign in required." }, { status: 401 })
    }
    if (actor.role !== "admin") {
        return Response.json({ error: "Admin access required." }, { status: 403 })
    }

    const url = new URL(request.url)
    const limit = Number(url.searchParams.get("limit") ?? 100)
    const offset = Number(url.searchParams.get("offset") ?? 0)

    try {
        const result = await auth.api.listUsers({
            headers: await headers(),
            query: {
                limit: Number.isFinite(limit) ? limit : 100,
                offset: Number.isFinite(offset) ? offset : 0,
                sortBy: "createdAt",
                sortDirection: "desc",
            },
        })

        return Response.json(result)
    } catch (error) {
        const message =
            error instanceof Error ? error.message : "Could not load users."
        return Response.json({ error: message }, { status: 500 })
    }
}
