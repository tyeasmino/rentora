export type EquipmentFormData = {
  name: string
  description: string
  category: string
  location: string
  price: string
  rentalType: string
  quantity: string
  condition: string
  brand: string
  model: string
  image: string
  terms: string
}

export type EquipmentUpdate = Partial<EquipmentFormData> & { status?: string }

async function request(url: string, init: RequestInit) {
  const response = await fetch(url, {
    ...init,
    headers: {
      "content-type": "application/json",
      ...init.headers,
    },
  })
  const result = await response.json()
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
