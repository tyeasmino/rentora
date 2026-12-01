import { allowedEquipmentParams } from "@/lib/equipment-query"
import { actorHeaders, forwardToApi, getSessionActor } from "@/lib/session-actor"

export const dynamic = "force-dynamic"

export async function GET(request: Request) {
    const actor = await getSessionActor()
    if (!actor) {
        return Response.json(
            { error: "Log in to view all equipment." },
            { status: 401 }
        )
    }
    if (actor.role !== "admin") {
        return Response.json(
            { error: "Admin access required." },
            { status: 403 }
        )
    }

    const params = allowedEquipmentParams(
        new URL(request.url).searchParams
    ).toString()
    const suffix = params ? `?${params}` : ""

    return forwardToApi(`/admin/equipments${suffix}`, {
        method: "GET",
        headers: actorHeaders(actor),
    })
}
