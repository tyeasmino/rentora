"use server"

import { protectedMutation } from "@/lib/core/server"
import type {
    EquipmentFormData,
    EquipmentUpdate,
} from "@/lib/types/equipment"

// Re-exported so `@/lib/actions/equipments` consumers keep working.
export type { EquipmentFormData, EquipmentUpdate }

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

async function request(path: string, method: string, data?: unknown) {
    // protectedMutation adds `Authorization: Bearer <session token>`.
    // The Express API's verifyToken + verifyOwner middleware then checks the
    // real role and ignores any owner identity sent by the browser.
    const response = await protectedMutation(`${API_URL}${path}`, method, data)
    const result = await response.json().catch(() => ({}))
    if (!response.ok) {
        throw new Error(result?.error ?? "Request failed")
    }
    return result
}

// Owner-only: the API takes ownerName/ownerEmail from the verified token.
export async function createEquipment(data: EquipmentFormData) {
    return request("/equipments", "POST", data)
}

// Owner (own listing) or admin (moderation).
export async function updateEquipment(id: string, data: EquipmentUpdate) {
    return request(`/equipments/${encodeURIComponent(id)}`, "PUT", data)
}

// Owner (own listing) or admin.
export async function deleteEquipment(equipmentId: string) {
    return request(`/equipments/${encodeURIComponent(equipmentId)}`, "DELETE")
}
