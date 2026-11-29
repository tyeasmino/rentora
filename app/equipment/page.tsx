import { EquipmentCatalog } from "@/components/equipment/equipment-catalog"
import { EquipmentHero } from "@/components/equipment/equipment-hero"
import { getEquipmentListings } from "@/lib/equipment-api"
import {
    equipmentFiltersFrom,
    toEquipmentSearchParams,
} from "@/lib/equipment-query"
import { formatBdt } from "@/lib/format-price"

export const dynamic = "force-dynamic"

export default async function EquipmentPage({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
    const params = toEquipmentSearchParams(await searchParams)
    const { items, error } = await getEquipmentListings(params)

    const availableUnits = items.reduce(
        (total, item) => total + (Number(item.quantity) || 0),
        0
    )
    const cities = new Set(items.map((item) => item.location).filter(Boolean)).size
    const cheapest = items.length
        ? Math.min(...items.map((item) => Number(item.price) || 0))
        : 0

    return (
        <div>
            <EquipmentHero
                stats={{
                    listings: items.length,
                    units: availableUnits,
                    cities,
                    startingPrice: formatBdt(cheapest),
                }}
            />

            <EquipmentCatalog
                key={params.toString()}
                items={items}
                error={error}
                filters={equipmentFiltersFrom(params)}
            />
        </div>
    )
}
