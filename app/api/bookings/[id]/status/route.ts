import {
    actorHeaders,
    forwardToApi,
    getSessionActor,
} from "@/lib/session-actor"

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const actor = await getSessionActor()
    if (!actor) return Response.json({ error: "Sign in required." }, { status: 401 })
    if (!["owner", "admin"].includes(actor.role)) {
        return Response.json(
            { error: "Only owners and admins can manage bookings." },
            { status: 403 }
        )
    }

    const { id } = await params
    const body = await request.text()
    return forwardToApi(`/bookings/${encodeURIComponent(id)}/status`, {
        method: "PATCH",
        headers: { ...actorHeaders(actor), "content-type": "application/json" },
        body,
    })
}
