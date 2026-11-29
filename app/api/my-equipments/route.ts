import { allowedEquipmentParams } from "@/lib/equipment-query"
import { forwardToApi, getSessionActor } from "@/lib/session-actor"

export const dynamic = "force-dynamic"

export async function GET(request: Request) {
    const actor = await getSessionActor()
    if (!actor) {
        return Response.json(
            { error: "Log in to view your equipment." },
            { status: 401 }
        )
    }

    // Session wins: ownerEmail is never trusted from the browser.
    const params = allowedEquipmentParams(
        new URL(request.url).searchParams
    )
    params.set("ownerEmail", actor.email)

    return forwardToApi(`/my-equipments?${params}`, { method: "GET" })
}
