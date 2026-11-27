import { RoleGate } from "@/components/dashboard/dashboard-context"
import { EquipmentView } from "@/components/dashboard/equipment-view"

export default function EquipmentPage() {
    return (
        <RoleGate allow={["owner", "admin"]}>
            <EquipmentView />
        </RoleGate>
    )
}
