export type EquipmentAvailability = {
    total: number
    reserved: number
    available: number
}

/** Units free for a date range — paid rentals reserve their dates, not the whole listing. */
export async function getEquipmentAvailability(
    id: string,
    startDate: string,
    endDate: string
): Promise<EquipmentAvailability | null> {
    const params = new URLSearchParams({ startDate, endDate })
    try {
        const response = await fetch(
            `/api/equipments/${encodeURIComponent(id)}/availability?${params}`,
            { cache: "no-store" }
        )
        if (!response.ok) return null

        const data = (await response.json()) as EquipmentAvailability
        return {
            total: Number(data.total) || 0,
            reserved: Number(data.reserved) || 0,
            available: Number(data.available) || 0,
        }
    } catch {
        return null
    }
}
