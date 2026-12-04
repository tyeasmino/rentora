import { getSessionActor } from "@/lib/session-actor"
import { db } from "@/lib/auth"
import { ObjectId } from "mongodb"

export const dynamic = "force-dynamic"

export async function PATCH(request: Request) {
    const actor = await getSessionActor()
    if (!actor) {
        return Response.json({ error: "Sign in required." }, { status: 401 })
    }

    const body = (await request.json().catch(() => null)) as { role?: string } | null
    const role = String(body?.role || "").toLowerCase()

    if (!["customer", "owner"].includes(role)) {
        return Response.json({ error: "Invalid role. Choose customer or owner." }, { status: 400 })
    }

    try {
        await db.collection("user").updateOne(
            { _id: new ObjectId(actor.id) },
            { $set: { role } }
        )

        return Response.json({ ok: true, role })
    } catch (error) {
        const message =
            error instanceof Error ? error.message : "Could not update role."
        return Response.json({ error: message }, { status: 500 })
    }
}
