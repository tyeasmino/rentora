import { RoleGate } from "@/components/dashboard/dashboard-context"
import { RentalsView } from "@/components/dashboard/rentals-view"

export default function RentalsPage() {
    return (
        <RoleGate allow={["customer", "admin"]}>
            <RentalsView />
        </RoleGate>
    )
}
