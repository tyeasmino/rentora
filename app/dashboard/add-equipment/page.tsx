import { AddEquipmentView } from "@/components/dashboard/add-equipment-view"
import { RoleGate } from "@/components/dashboard/dashboard-context"

export default function AddEquipmentPage() {
    return (
        <RoleGate allow={["owner"]}>
            <AddEquipmentView />
        </RoleGate>
    )
}
