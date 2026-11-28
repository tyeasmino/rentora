import { forwardToApi, getSessionActor } from "@/lib/session-actor"

export const dynamic = "force-dynamic"

export async function GET() {
    const actor = await getSessionActor()
    if (!actor) {
        return Response.json(
            { error: "Log in to view your equipment." },
            { status: 401 }
        )
    }

    return forwardToApi(
        `/my-equipments?ownerEmail=${encodeURIComponent(actor.email)}`,
        { method: "GET" }
    )
}
