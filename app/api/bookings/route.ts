import {
    actorHeaders,
    forwardToApi,
    getSessionActor,
} from "@/lib/session-actor"

export async function GET(request: Request) {
    const actor = await getSessionActor()
    if (!actor) return Response.json({ error: "Sign in required." }, { status: 401 })

    const scope = new URL(request.url).searchParams.get("scope")
    const suffix = scope && ["mine", "owner", "all"].includes(scope)
        ? `?scope=${scope}`
        : ""
    return forwardToApi(`/bookings${suffix}`, {
        headers: actorHeaders(actor),
    })
}

export async function POST(request: Request) {
    const actor = await getSessionActor()
    if (!actor) return Response.json({ error: "Sign in required." }, { status: 401 })
    if (actor.role !== "customer") {
        return Response.json(
            { error: "Only customer accounts can create bookings." },
            { status: 403 }
        )
    }

    const body = await request.text()
    return forwardToApi("/bookings", {
        method: "POST",
        headers: { ...actorHeaders(actor), "content-type": "application/json" },
        body,
    })
}
