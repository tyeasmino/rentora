import { requireAuth } from "@/lib/core/server"

export default async function ProfileLayout({
    children,
}: {
    children: React.ReactNode
}) {
    await requireAuth()
    return children
}
