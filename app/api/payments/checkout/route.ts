import {
    actorHeaders,
    forwardToApi,
    getSessionActor,
} from "@/lib/session-actor"

export async function POST(request: Request) {
    const actor = await getSessionActor()
    if (!actor) return Response.json({ error: "Sign in required." }, { status: 401 })

    const body = await request.text()
    return forwardToApi("/payments/checkout", {
        method: "POST",
        headers: { ...actorHeaders(actor), "content-type": "application/json" },
        body,
    })
}
