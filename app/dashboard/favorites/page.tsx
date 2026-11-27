import { RoleGate } from "@/components/dashboard/dashboard-context"
import { FavoritesView } from "@/components/dashboard/favorites-view"

export default function FavoritesPage() {
    return (
        <RoleGate allow={["customer"]}>
            <FavoritesView />
        </RoleGate>
    )
}
