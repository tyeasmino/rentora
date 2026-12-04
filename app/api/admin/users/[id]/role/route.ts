import { getSessionActor } from "@/lib/session-actor"
import { db } from "@/lib/auth"
import { ObjectId } from "mongodb"

export const dynamic = "force-dynamic"

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const actor = await getSessionActor()
    if (!actor) {
        return Response.json({ error: "Sign in required." }, { status: 401 })
    }
    if (actor.role !== "admin") {
        return Response.json({ error: "Admin access required." }, { status: 403 })
    }

    const { id } = await params
    const body = (await request.json().catch(() => null)) as { role?: string } | null
    const role = String(body?.role || "").toLowerCase()

    if (!["customer", "owner", "admin"].includes(role)) {
        return Response.json({ error: "Invalid role." }, { status: 400 })
    }

    try {
        if (!ObjectId.isValid(id)) {
            return Response.json({ error: "Invalid user id." }, { status: 400 })
        }

        // Prevent accidentally demoting the currently logged-in admin via this endpoint
        // is allowed? (admin can change others) - but avoid locking self out by mistake is optional.
        const result = await db.collection("user").updateOne(
            { _id: new ObjectId(id) },
            { $set: { role } }
        )

        if (result.matchedCount === 0) {
            return Response.json({ error: "User not found." }, { status: 404 })
        }

        const user = await db.collection("user").findOne({ _id: new ObjectId(id) })
        const mapped = user ? { ...user, id: String(user._id ?? user.id ?? "") } : null

        return Response.json({ ok: true, user: mapped })
    } catch (error) {
        const message =
            error instanceof Error ? error.message : "Could not update role."
        return Response.json({ error: message }, { status: 500 })
    }
}
