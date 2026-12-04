import { actorHeaders, forwardToApi, getSessionActor } from "@/lib/session-actor"

export const dynamic = "force-dynamic"

async function requireCustomer() {
    const actor = await getSessionActor()
    if (!actor) {
        return {
            actor: null,
            response: Response.json(
                { error: "Log in to manage favorites." },
                { status: 401 }
            ),
        }
    }
    if (actor.role !== "customer") {
        return {
            actor: null,
            response: Response.json(
                { error: "Only customers can save favorites." },
                { status: 403 }
            ),
        }
    }
    return { actor, response: null }
}

export async function GET() {
    const { actor, response } = await requireCustomer()
    if (!actor) return response

    return forwardToApi("/favorites", {
        method: "GET",
        headers: actorHeaders(actor),
    })
}

export async function POST(request: Request) {
    const { actor, response } = await requireCustomer()
    if (!actor) return response

    const body = (await request.json().catch(() => null)) as
        | { equipmentId?: unknown }
        | null
    const equipmentId = String(body?.equipmentId ?? "").trim()
    if (!equipmentId) {
        return Response.json(
            { error: "Equipment id is required." },
            { status: 400 }
        )
    }

    return forwardToApi("/favorites", {
        method: "POST",
        headers: { ...actorHeaders(actor), "content-type": "application/json" },
        body: JSON.stringify({ equipmentId }),
    })
}
