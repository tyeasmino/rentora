import { headers } from "next/headers"

import { auth } from "@/lib/auth"
import { getSessionActor } from "@/lib/session-actor"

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
        const result = await auth.api.adminUpdateUser({
            headers: await headers(),
            body: {
                userId: id,
                data: { role },
            },
        })

        return Response.json({ ok: true, user: result })
    } catch (error) {
        const message =
            error instanceof Error ? error.message : "Could not update role."
        return Response.json({ error: message }, { status: 500 })
    }
}
