import type { Metadata } from "next"
import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import { AlertCircle, ArrowLeft } from "lucide-react"

import { EquipmentDetailView } from "@/components/equipment/equipment-detail-view"
import { buttonVariants } from "@/components/ui/button"
import { canViewEquipment, getEquipmentListing } from "@/lib/equipment-api"
import { getSessionActor } from "@/lib/session-actor"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
    title: "Equipment details | Rentora",
    description: "Inspect equipment details, rental terms and owner information.",
}

export default async function EquipmentDetailsPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const { item, error } = await getEquipmentListing(id)

    if (error) {
        return (
            <div className="mx-auto max-w-xl px-4 py-20">
                <div className="rounded-3xl border bg-card p-8 text-center shadow-xs">
                    <span className="mx-auto grid size-12 place-items-center rounded-xl bg-destructive/10 text-destructive">
                        <AlertCircle className="size-5" aria-hidden />
                    </span>
                    <h1 className="mt-4 text-xl font-semibold tracking-tight">
                        Could not load this equipment
                    </h1>
                    <p className="mt-2 text-sm text-muted-foreground">{error}</p>
                    <Link
                        href="/equipment"
                        className={buttonVariants({ className: "mt-6" })}
                    >
                        <ArrowLeft aria-hidden />
                        Back to equipment
                    </Link>
                </div>
            </div>
        )
    }

    if (!item) notFound()

    const actor = await getSessionActor()
    if (!actor) {
        redirect(`/login?next=${encodeURIComponent(`/equipment/${item.id}`)}`)
    }
    if (!canViewEquipment(item, actor)) notFound()

    return <EquipmentDetailView item={item} actor={actor} />
}
