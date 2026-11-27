import { RoleGate } from "@/components/dashboard/dashboard-context"
import { TakeRentView } from "@/components/dashboard/take-rent-view"

export default function RentPage() {
    return (
        <RoleGate allow={["customer"]}>
            <TakeRentView />
        </RoleGate>
    )
}
