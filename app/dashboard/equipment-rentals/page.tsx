import { RoleGate } from "@/components/dashboard/dashboard-context"
import { OwnerRentalsView } from "@/components/dashboard/owner-rentals-view"

export default function EquipmentRentalsPage() {
    return (
        <RoleGate allow={["owner"]}>
            <OwnerRentalsView />
        </RoleGate>
    )
}
