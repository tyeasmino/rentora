export type PaymentStatus = "unpaid" | "paid" | "failed" | "refunded"
export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled"

export type Booking = {
    id: string
    equipmentId: string
    equipmentName: string
    equipmentImage?: string
    category?: string
    location?: string
    ownerId?: string
    ownerName?: string
    ownerEmail?: string
    customerId?: string
    customerName?: string
    customerEmail?: string
    startDate: string
    endDate: string
    days: number
    quantity: number
    contactNumber?: string
    deliveryAddress?: string
    notes?: string
    price?: number
    subtotal?: number
    serviceFee?: number
    totalAmount: number
    paymentStatus: PaymentStatus
    bookingStatus: BookingStatus
    createdAt?: string
    updatedAt?: string
}

/** Customer identity comes from the session; the page sends only booking choices. */
export type BookingInput = {
    equipmentId: string
    startDate?: string
    endDate?: string
    quantity?: number
    contactNumber?: string
    deliveryAddress?: string
    notes?: string
}

export type BookingsResult = {
    items: Booking[]
    error: string | null
}
