import { allowedEquipmentParams } from "@/lib/equipment-query"
import { forwardToApi, getSessionActor } from "@/lib/session-actor"

export async function GET(request: Request) {
    const query = allowedEquipmentParams(
        new URL(request.url).searchParams
    ).toString()
    const response = await forwardToApi(`/equipments${query ? `?${query}` : ""}`, {})
    if (!response.ok) return response

    const data: unknown = await response.json()
    const items = Array.isArray(data)
        ? data.map((item: Record<string, unknown>) => ({
              ...item,
              id: String(item._id ?? item.id ?? ""),
          }))
        : []
    return Response.json({ items })
}

export async function POST(request: Request) {
    const actor = await getSessionActor()
    if (!actor) {
        return Response.json({ error: "Sign in to add equipment." }, { status: 401 })
    }
    if (actor.role !== "owner") {
        return Response.json(
            { error: "Only owner accounts can add equipment." },
            { status: 403 }
        )
    }

    const body = await request.json()
    // Owner identity is taken from the session, never from the browser.
    delete body.ownerEmail
    delete body.ownerName
    delete body.status

    return forwardToApi("/equipments", {
        method: "POST",
        body: JSON.stringify({
            ...body,
            ownerEmail: actor.email,
            actorRole: actor.role,
        }),
    })
}
