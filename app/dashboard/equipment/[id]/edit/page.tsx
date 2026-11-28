import type { Metadata } from "next"
import { notFound, redirect } from "next/navigation"

import { EditEquipmentView } from "@/components/dashboard/edit-equipment-view"
import { getEquipmentListing } from "@/lib/equipment-api"
import { getSessionActor } from "@/lib/session-actor"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
    title: "Edit equipment | Rentora",
    description: "Update your equipment listing details and rental terms.",
}

export default async function EditEquipmentPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const actor = await getSessionActor()
    const editPath = `/dashboard/equipment/${id}/edit`

    if (!actor) {
        redirect(`/login?next=${encodeURIComponent(editPath)}`)
    }

    const { item, error } = await getEquipmentListing(id)
    if (error || !item) notFound()

    const isOwner =
        actor.email.toLowerCase() ===
        String(item.ownerEmail ?? "").toLowerCase()
    if (!isOwner && actor.role !== "admin") notFound()

    return <EditEquipmentView equipment={item} />
}
