import type {
  EquipmentFormData,
  EquipmentUpdate,
} from "@/lib/types/equipment"

// Re-exported so `@/lib/actions/equipments` consumers keep working.
export type { EquipmentFormData, EquipmentUpdate }

async function request(url: string, init: RequestInit) {
  const response = await fetch(url, {
    ...init,
    headers: {
      "content-type": "application/json",
      ...init.headers,
    },
  })
  // DELETE may answer with an empty body (204).
  const result = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(result?.error ?? "Request failed")
  }
  return result
}

// Owner name/email are resolved from the logged-in session on the server.
export const createEquipment = async (data: EquipmentFormData) =>
  request("/api/equipments", {
    method: "POST",
    body: JSON.stringify(data),
  })

export const updateEquipment = async (id: string, data: EquipmentUpdate) =>
  request(`/api/equipments/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(data),
  })

export const deleteEquipment = async (equipmentId: string) =>
  request(`/api/equipments/${equipmentId}`, {
    method: "DELETE",
  })
