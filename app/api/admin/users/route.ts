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
        const safeLimit = Number.isFinite(limit) && limit > 0 ? Math.min(limit, 200) : 100
        const safeOffset = Number.isFinite(offset) && offset >= 0 ? offset : 0

        const [users, total] = await Promise.all([
            db.collection("user")
                .find({}, { projection: { password: 0 } })
                .sort({ createdAt: -1 })
                .skip(safeOffset)
                .limit(safeLimit)
                .toArray(),
            db.collection("user").countDocuments({}),
        ])

        const mapped = users.map((u) => ({
            ...u,
            id: String(u._id ?? u.id ?? ""),
        }))

        return Response.json({
            users: mapped,
            total,
            limit: safeLimit,
            offset: safeOffset,
        })
    } catch (error) {
        const message =
            error instanceof Error ? error.message : "Could not load users."
        return Response.json({ error: message }, { status: 500 })
    }
}
