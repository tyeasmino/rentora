import { RoleGate } from "@/components/dashboard/dashboard-context"
import { UsersView } from "@/components/dashboard/users-view"

export default function UsersPage() {
    return (
        <RoleGate allow={["admin"]}>
            <UsersView />
        </RoleGate>
    )
}
