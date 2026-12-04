import { getSessionActor } from "@/lib/session-actor"
import { db } from "@/lib/auth"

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
        const users = await db.collection("user")
            .find({}, { projection: { password: 0 } })
            .sort({ createdAt: -1 })
            .skip(Number.isFinite(offset) ? offset : 0)
            .limit(Number.isFinite(limit) ? limit : 100)
            .toArray()

        return Response.json(users)
    } catch (error) {
        const message =
            error instanceof Error ? error.message : "Could not load users."
        return Response.json({ error: message }, { status: 500 })
    }
}
