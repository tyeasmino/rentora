import {
    actorHeaders,
    forwardToApi,
    getSessionActor,
} from "@/lib/session-actor"

/** Starts a Stripe Checkout session for a rental — no booking is saved yet. */
export async function POST(request: Request) {
    const actor = await getSessionActor()
    if (!actor) {
        return Response.json({ error: "Sign in required." }, { status: 401 })
    }

    const body = await request.text()
    return forwardToApi("/bookings/checkout", {
        method: "POST",
        headers: { ...actorHeaders(actor), "content-type": "application/json" },
        body,
    })
}
