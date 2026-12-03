/** Shared equipment domain types. Re-exported from the old modules for compatibility. */

export type Tone = "violet" | "sky" | "teal" | "amber" | "rose" | "lime"

export type EquipmentStatus = "approved" | "pending" | "rejected"

export const RENTAL_TYPES = ["daily", "weekly", "monthly"] as const
export type RentalType = (typeof RENTAL_TYPES)[number]

export type Equipment = {
    id: string
    name: string
    category: string
    location: string
    price: number
    rentalType: RentalType
    quantity: number
    status: EquipmentStatus
    owner: string
    earnings: number
    tone: Tone
    image?: string
    description?: string
    condition?: string
    brand?: string
    model?: string
    terms?: string
}

/** Raw row returned by the equipment service. */
export type MyEquipmentRow = {
    _id?: string
    name?: string
    category?: string
    location?: string
    price?: number | string
    rentalType?: string
    quantity?: number | string
    condition?: string
    description?: string
    brand?: string
    model?: string
    terms?: string
    status?: string
    ownerName?: string
    ownerEmail?: string
    image?: string
}

/** Listing shape used by the public catalog and the edit screen. */
export type EquipmentListing = {
    id: string
    name: string
    description: string
    category: string
    location: string
    price: number | string
    rentalType: string
    quantity: number | string
    availableQuantity?: number | string
    reservedQuantity?: number | string
    condition: string
    brand: string
    model: string
    image: string
    terms: string
    status: string
    ownerName: string
    ownerEmail: string
    createdAt?: string
    updatedAt?: string
}

export type SelectOption = { value: string; label: string }

/** Editable fields shared by the add and edit forms (strings for controlled inputs). */
export type EquipmentFormValues = {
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

/** POST payload. Owner identity is added by the route handler from the session. */
export type EquipmentFormData = EquipmentFormValues

export type EquipmentUpdate = Partial<EquipmentFormData> & { status?: string }
