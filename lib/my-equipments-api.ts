import { allowedEquipmentParams } from "@/lib/equipment-query"
import type {
    Equipment,
    EquipmentStatus,
    MyEquipmentRow,
    Tone,
} from "@/lib/types/equipment"

// Re-exported so existing imports from this module keep working.
export type { MyEquipmentRow }

const tones: Tone[] = ["violet", "sky", "teal", "amber", "rose", "lime"]

function toneFor(value: string): Tone {
    const hash = [...value].reduce((sum, char) => sum + char.charCodeAt(0), 0)
    return tones[hash % tones.length]
}

function normalizeStatus(value?: string): EquipmentStatus {
    const status = String(value ?? "").toLowerCase()
    if (status === "approved" || status === "rejected") return status
    return "pending"
}

function normalizeRentalType(value?: string): Equipment["rentalType"] {
    const rentalType = String(value ?? "").toLowerCase()
    if (rentalType === "weekly" || rentalType === "monthly") return rentalType
    return "daily"
}

export function toEquipment(row: MyEquipmentRow): Equipment {
    const name = row.name || "Untitled equipment"
    const category = row.category || "Uncategorized"

    return {
        id: String(row._id ?? ""),
        name,
        category,
        location: row.location || "Location not set",
        price: Number(row.price) || 0,
        rentalType: normalizeRentalType(row.rentalType),
        quantity: Number(row.quantity) || 0,
        status: normalizeStatus(row.status),
        owner: row.ownerName || row.ownerEmail || "You",
        earnings: 0,
        tone: toneFor(category),
        image: row.image?.trim() || undefined,
        description: row.description || "",
        condition: row.condition || "Excellent",
        brand: row.brand || "",
        model: row.model || "",
        terms: row.terms || "",
    }
}

/** Private GET: only the logged-in owner's rows. Filters go to the API. */
export async function getMyEquipments(
    signal?: AbortSignal,
    searchParams?: URLSearchParams
) {
    const query = allowedEquipmentParams(searchParams ?? new URLSearchParams())
    const suffix = query.toString() ? `?${query}` : ""

    const response = await fetch(`/api/my-equipments${suffix}`, {
        cache: "no-store",
        signal,
    })

    if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as
            | { error?: string }
            | null
        throw new Error(payload?.error ?? "Could not load your equipment.")
    }

    const rows = (await response.json()) as MyEquipmentRow[]
    return Array.isArray(rows) ? rows.map(toEquipment) : []
}
