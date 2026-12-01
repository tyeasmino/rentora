import { actorHeaders, forwardToApi, getSessionActor } from "@/lib/session-actor"

export const dynamic = "force-dynamic"

export async function GET() {
    const actor = await getSessionActor()
    if (!actor) {
        return Response.json({ error: "Log in to manage favorites." }, { status: 401 })
    }
    if (actor.role !== "customer") {
        return Response.json(
            { error: "Only customers can save favorites." },
            { status: 403 }
        )
    }

    return forwardToApi("/favorites/ids", {
        method: "GET",
        headers: actorHeaders(actor),
    })
}
