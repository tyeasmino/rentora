const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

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
    status: string
    ownerName: string
    ownerEmail: string
}

export const createEquipment = async (data: EquipmentFormData) => {
  const res = await fetch(`${BASE_URL}/equipments`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  })

  return res.json()
}
