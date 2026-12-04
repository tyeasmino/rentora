import { canViewEquipment, getEquipmentListing } from "@/lib/equipment-api"
import { forwardToApi, getSessionActor } from "@/lib/session-actor"

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const { item, error } = await getEquipmentListing(id)

    if (error) {
        const status = error === "Invalid equipment id." ? 400 : 502
        return Response.json({ error }, { status })
    }
    if (!item || !canViewEquipment(item, await getSessionActor())) {
        return Response.json({ error: "Equipment not found." }, { status: 404 })
    }

    return Response.json(item)
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const actor = await getSessionActor()
    if (!actor) {
        return Response.json({ error: "Sign in to edit equipment." }, { status: 401 })
    }
    if (actor.role !== "owner" && actor.role !== "admin") {
        return Response.json({ error: "Owner or admin access required." }, { status: 403 })
    }

    const { id } = await params
    const body = await request.json()
    // Owner identity is taken from the session, never from the browser.
    delete body.ownerEmail
    delete body.ownerName

    return forwardToApi(`/equipments/${encodeURIComponent(id)}`, {
        method: "PUT",
        body: JSON.stringify({
            ...body,
            ownerEmail: actor.email,
            actorRole: actor.role,
        }),
    })
}

export async function DELETE(
    _request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const actor = await getSessionActor()
    if (!actor) {
        return Response.json(
            { error: "Sign in to delete equipment." },
            { status: 401 }
        )
    }
    if (actor.role !== "owner" && actor.role !== "admin") {
        return Response.json({ error: "Owner or admin access required." }, { status: 403 })
    }

    const { id } = await params
    return forwardToApi(`/equipments/${encodeURIComponent(id)}`, {
        method: "DELETE",
        body: JSON.stringify({
            ownerEmail: actor.email,
            actorRole: actor.role,
        }),
    })
}
