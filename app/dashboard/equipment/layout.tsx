import { requireRoles } from "@/lib/core/server"

export default async function EquipmentLayout({
    children,
}: {
    children: React.ReactNode
}) {
    await requireRoles(["owner", "admin"])
    return children
}
