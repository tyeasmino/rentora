import { allowedEquipmentParams } from "@/lib/equipment-query"
import { toEquipment, type MyEquipmentRow } from "@/lib/my-equipments-api"
import type { Equipment } from "@/lib/types/equipment"

export const EQUIPMENT_CHANGED_EVENT = "rentora:equipment-changed"

/** Ask the dashboard shell to refresh its sidebar equipment count. */
export function notifyEquipmentChanged() {
    if (typeof window === "undefined") return
    window.dispatchEvent(new Event(EQUIPMENT_CHANGED_EVENT))
}

/** Admin GET: every stored listing, including pending and rejected ones. */
export async function getAdminEquipments(
    signal?: AbortSignal,
    searchParams?: URLSearchParams
): Promise<Equipment[]> {
    const query = allowedEquipmentParams(searchParams ?? new URLSearchParams())
    const suffix = query.toString() ? `?${query}` : ""

    const response = await fetch(`/api/admin/equipments${suffix}`, {
        cache: "no-store",
        signal,
    })

    if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as
            | { error?: string }
            | null
        throw new Error(payload?.error ?? "Could not load equipment.")
    }

    const rows = (await response.json()) as MyEquipmentRow[]
    return Array.isArray(rows) ? rows.map(toEquipment) : []
}

/** Admin GET: total equipment count for the sidebar badge. */
export async function getAdminEquipmentCount(
    signal?: AbortSignal
): Promise<number> {
    const response = await fetch("/api/admin/equipments/count", {
        cache: "no-store",
        signal,
    })

    if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as
            | { error?: string }
            | null
        throw new Error(payload?.error ?? "Could not count equipment.")
    }

    const payload = (await response.json()) as { total?: unknown }
    return Math.max(0, Number(payload.total) || 0)
}
