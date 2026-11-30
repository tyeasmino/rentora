import { redirect } from "next/navigation"

import { TakeRentView } from "@/components/dashboard/take-rent-view"
import { getSessionActor } from "@/lib/session-actor"

export const dynamic = "force-dynamic"

export default async function RentPage() {
    const actor = await getSessionActor()
    if (!actor) {
        redirect(`/login?next=${encodeURIComponent("/dashboard/rent")}`)
    }
    if (actor.role !== "customer") {
        redirect("/dashboard")
    }

    return <TakeRentView />
}
