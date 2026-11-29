import { RoleGate } from "@/components/dashboard/dashboard-context"
import { EquipmentView } from "@/components/dashboard/equipment-view"
import {
    equipmentFiltersFrom,
    toEquipmentSearchParams,
} from "@/lib/equipment-query"

export default async function EquipmentPage({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
    const params = toEquipmentSearchParams(await searchParams)

    return (
        <RoleGate allow={["owner", "admin"]}>
            <EquipmentView
                key={params.toString()}
                initialFilters={equipmentFiltersFrom(params)}
            />
        </RoleGate>
    )
}
