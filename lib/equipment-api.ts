import { allowedEquipmentParams } from "@/lib/equipment-query"
import type { EquipmentListing } from "@/lib/types/equipment"
import { authFetch } from "@/lib/core/server"

// Re-exported so existing imports from this module keep working.
export type { EquipmentListing }

type RawEquipment = Omit<EquipmentListing, "id"> & { _id?: unknown }

/** Public GET: query params are forwarded to the API; approved is enforced there. */
export async function getEquipmentListings(
    searchParams?: URLSearchParams
): Promise<{
    items: EquipmentListing[]
    error: string | null
}> {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
    const query = allowedEquipmentParams(searchParams ?? new URLSearchParams())
    const suffix = query.toString() ? `?${query}` : ""

    try {
        const api = `${apiUrl}/equipments${suffix}`
        const response = await authFetch(api, { cache: "no-store" })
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

        return {
            items: (data as RawEquipment[]).map((item) => ({
                ...item,
                id: String(item._id ?? (item as { id?: unknown }).id ?? ""),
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
    if (!/^[a-fA-F0-9]{24}$/.test(String(id).trim())) {
        return { item: null, error: "Invalid equipment id." }
    }

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

    try {
        const api = `${apiUrl}/equipments/${encodeURIComponent(id)}`
        const response = await authFetch(api, { cache: "no-store" })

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
