import { requireRoles } from "@/lib/core/server"

export default async function RentalsLayout({
    children,
}: {
    children: React.ReactNode
}) {
    await requireRoles(["customer", "admin"])
    return children
}
