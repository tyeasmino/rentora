import { actorHeaders, forwardToApi, getSessionActor } from "@/lib/session-actor"

export const dynamic = "force-dynamic"

export async function GET() {
    const actor = await getSessionActor()
    if (!actor) {
        return Response.json(
            { error: "Log in to view equipment totals." },
            { status: 401 }
        )
    }
    if (actor.role !== "admin") {
        return Response.json(
            { error: "Admin access required." },
            { status: 403 }
        )
    }

    return forwardToApi("/admin/equipments/count", {
        method: "GET",
        headers: actorHeaders(actor),
    })
}
