import type { EquipmentListing } from "@/lib/types/equipment"

/** Raw equipment row returned by the favorites API. */
type RawFavoriteEquipment = Omit<EquipmentListing, "id"> & {
    _id?: unknown
    id?: unknown
}

async function errorMessage(response: Response, fallback: string) {
    const payload = (await response.json().catch(() => null)) as
        | { error?: string }
        | null
    return payload?.error ?? fallback
}

/** Every equipment listing saved by the signed-in customer. */
export async function getFavoriteEquipment(
    signal?: AbortSignal
): Promise<EquipmentListing[]> {
    const response = await fetch("/api/favorites", {
        cache: "no-store",
        signal,
    })

    if (!response.ok) {
        throw new Error(await errorMessage(response, "Could not load favorites."))
    }

    const rows = (await response.json()) as unknown
    if (!Array.isArray(rows)) return []

    return (rows as RawFavoriteEquipment[]).map((row) => ({
        ...row,
        id: String(row._id ?? row.id ?? ""),
    }))
}

/** Equipment ids saved by the signed-in customer, used by heart buttons. */
export async function getFavoriteIds(signal?: AbortSignal): Promise<string[]> {
    const response = await fetch("/api/favorites/ids", {
        cache: "no-store",
        signal,
    })

    if (!response.ok) {
        throw new Error(await errorMessage(response, "Could not load favorites."))
    }

    const payload = (await response.json()) as { ids?: unknown }
    return Array.isArray(payload.ids) ? payload.ids.map((id) => String(id)) : []
}

export async function addFavorite(equipmentId: string): Promise<void> {
    const response = await fetch("/api/favorites", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ equipmentId }),
    })

    if (!response.ok) {
        throw new Error(await errorMessage(response, "Could not save this favorite."))
    }
}

export async function removeFavorite(equipmentId: string): Promise<void> {
    const response = await fetch(
        `/api/favorites/${encodeURIComponent(equipmentId)}`,
        { method: "DELETE" }
    )

    if (!response.ok) {
        throw new Error(
            await errorMessage(response, "Could not remove this favorite.")
        )
    }
}
