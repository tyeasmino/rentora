import { forwardToApi } from "@/lib/session-actor"

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const query = new URL(request.url).search
    return forwardToApi(
        `/equipments/${encodeURIComponent(id)}/availability${query}`,
        { method: "GET" }
    )
}
