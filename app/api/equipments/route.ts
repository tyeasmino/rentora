import { forwardToApi, getSessionActor } from "@/lib/session-actor"

export async function POST(request: Request) {
    const actor = await getSessionActor()
    if (!actor) {
        return Response.json({ error: "Sign in to add equipment." }, { status: 401 })
    }

    const body = await request.json()
    // Owner identity is taken from the session, never from the browser.
    delete body.ownerEmail
    delete body.ownerName
    delete body.status

    return forwardToApi("/equipments", {
        method: "POST",
        body: JSON.stringify({
            ...body,
            ownerEmail: actor.email,
            actorRole: actor.role,
        }),
    })
}
