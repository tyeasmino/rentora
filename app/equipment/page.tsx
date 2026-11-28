import { BadgeCheck, MapPin, ShieldCheck } from "lucide-react"

import { EquipmentCatalog } from "@/components/equipment/equipment-catalog"
import { PageHero } from "@/components/layout/page-hero"
import { getEquipmentListings } from "@/lib/equipment-api"

export const dynamic = "force-dynamic"

export default async function EquipmentPage() {
    const { items, error } = await getEquipmentListings()

    return (
        <div>
            <PageHero
                eyebrow="Live equipment catalog"
                title="Find the right gear for your next project."
                description="Every listing from the Rentora catalog, in one place. Compare prices in taka, filter by category and rental type, and see who owns each item."
                current="Equipment"
                compact
            >
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                        <BadgeCheck className="size-4 text-primary" aria-hidden />
                        Live listings
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="size-4 text-primary" aria-hidden />
                        Verified owners
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <MapPin className="size-4 text-primary" aria-hidden />
                        Across Bangladesh
                    </span>
                </div>
            </PageHero>

            <EquipmentCatalog items={items} error={error} />
        </div>
    )
}
