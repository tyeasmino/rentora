import { allowedEquipmentParams } from "@/lib/equipment-query"

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

/** Legacy helper kept working: now forwards the same whitelisted filters. */
export const getEquipments = async (params?: URLSearchParams) => {
    const query = allowedEquipmentParams(params ?? new URLSearchParams())
    const suffix = query.toString() ? `?${query}` : ""
    const res = await fetch(`${BASE_URL}/equipments${suffix}`)
    return res.json()
}
