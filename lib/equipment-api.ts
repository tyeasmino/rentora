export type EquipmentListing = {
    id: string
    name: string
    description: string
    category: string
    location: string
    price: number | string
    rentalType: string
    quantity: number | string
    condition: string
    brand: string
    model: string
    image: string
    terms: string
    status: string
    ownerName: string
    ownerEmail: string
    createdAt?: string
    updatedAt?: string
}

type RawEquipment = Omit<EquipmentListing, "id"> & { _id?: unknown }

export async function getEquipmentListings(): Promise<{
    items: EquipmentListing[]
    error: string | null
}> {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

    try {
        const response = await fetch(`${apiUrl}/equipments`, {
            cache: "no-store",
        })
        if (!response.ok) {
            return {
                items: [],
                error: `Equipment service responded with ${response.status}.`,
            }
        }

        const data: unknown = await response.json()
        if (!Array.isArray(data)) {
            return { items: [], error: "Unexpected equipment response." }
        }

        // Public catalog only shows admin-approved listings.
        const approved = (data as RawEquipment[]).filter(
            (item) => String(item.status ?? "").toLowerCase() === "approved"
        )

        return {
            items: approved.map((item) => ({
                ...item,
                id: String(item._id ?? ""),
            })),
            error: null,
        }
    } catch {
        return {
            items: [],
            error: "Equipment service is unavailable right now.",
        }
    }
}

export async function getEquipmentListing(id: string): Promise<{
    item: EquipmentListing | null
    error: string | null
}> {
    if (!/^[a-fA-F0-9]{24}$/.test(id)) return { item: null, error: null }

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

    try {
        const response = await fetch(
            `${apiUrl}/equipments/${encodeURIComponent(id)}`,
            { cache: "no-store" }
        )

        if (response.status === 404) return { item: null, error: null }
        if (!response.ok) {
            return {
                item: null,
                error: `Equipment service responded with ${response.status}.`,
            }
        }

        const data = (await response.json()) as RawEquipment

        return {
            item: { ...data, id: String(data._id ?? id) },
            error: null,
        }
    } catch {
        return {
            item: null,
            error: "Equipment service is unavailable right now.",
        }
    }
}

/**
 * Approved listings are public. Pending/rejected listings are visible only to
 * their real owner (matched by session email) or an admin.
 */
export function canViewEquipment(
    item: EquipmentListing,
    actor: { email: string; role: string } | null
) {
    if (String(item.status ?? "").toLowerCase() === "approved") return true
    if (!actor) return false

    return (
        actor.role === "admin" ||
        actor.email.toLowerCase() === String(item.ownerEmail ?? "").toLowerCase()
    )
}
