const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

export const getEquipments = async () => {
  const res = await fetch(`${BASE_URL}/equipments`)
  return res.json()
}
