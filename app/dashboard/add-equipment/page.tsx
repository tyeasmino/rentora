import { RoleGate } from "@/components/dashboard/dashboard-context"
import { AddEquipmentView } from "@/components/dashboard/add-equipment-view"

export default function AddEquipmentPage() {
    return (
        <RoleGate allow={["owner"]}>
            <AddEquipmentView />
        </RoleGate>
    )
}
