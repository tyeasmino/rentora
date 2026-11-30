import {
    actorHeaders,
    forwardToApi,
    getSessionActor,
} from "@/lib/session-actor"

/** Verifies a paid Stripe session for the signed-in user. */
export async function POST(request: Request) {
    const actor = await getSessionActor()
    if (!actor) {
        return Response.json({ error: "Sign in required." }, { status: 401 })
    }

    const body = await request.text()
    return forwardToApi("/payments/checkout-verify", {
        method: "POST",
        headers: { ...actorHeaders(actor), "content-type": "application/json" },
        body,
    })
}
