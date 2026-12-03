import { allowedEquipmentParams } from "@/lib/equipment-query"
import { authFetch } from "@/lib/core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

/** Legacy helper kept working: now forwards the same whitelisted filters. */
export const getEquipments = async (params?: URLSearchParams) => {
    const query = allowedEquipmentParams(params ?? new URLSearchParams())
    const suffix = query.toString() ? `?${query}` : ""
    const api = `${BASE_URL}/equipments${suffix}`
    const res = await authFetch(api)
    return res.json()
}
