import type {
    Booking,
    BookingInput,
    BookingsResult,
    BookingStatus,
} from "@/lib/types/booking"

const JSON_HEADERS = { "content-type": "application/json" } as const

async function messageFrom(response: Response) {
    try {
        const data = (await response.json()) as { error?: string }
        return data.error ?? "Request failed. Please try again."
    } catch {
        return "Request failed. Please try again."
    }
}

export async function createBooking(
    input: BookingInput | string
): Promise<Booking | { error: string }> {
    const payload: BookingInput =
        typeof input === "string" ? { equipmentId: input } : input
    try {
        const response = await fetch("/api/bookings", {
            method: "POST",
            headers: JSON_HEADERS,
            body: JSON.stringify(payload),
        })
        if (!response.ok) return { error: await messageFrom(response) }
        return (await response.json()) as Booking
    } catch {
        return { error: "Could not reach the booking service." }
    }
}

export async function getBookings(
    scope?: "mine" | "owner" | "all"
): Promise<BookingsResult> {
    try {
        const query = scope ? `?scope=${scope}` : ""
        const response = await fetch(`/api/bookings${query}`, {
            cache: "no-store",
        })
        if (!response.ok) {
            return { items: [], error: await messageFrom(response) }
        }
        const items = (await response.json()) as Booking[]
        return { items: Array.isArray(items) ? items : [], error: null }
    } catch {
        return { items: [], error: "Could not load your rentals." }
    }
}

export async function updateBookingStatus(
    id: string,
    status: BookingStatus
): Promise<{ ok: true } | { error: string }> {
    try {
        const response = await fetch(`/api/bookings/${id}/status`, {
            method: "PATCH",
            headers: JSON_HEADERS,
            body: JSON.stringify({ status }),
        })
        if (!response.ok) return { error: await messageFrom(response) }
        return { ok: true }
    } catch {
        return { error: "Could not update the booking." }
    }
}

export async function startBookingCheckout(
    input: BookingInput
): Promise<{ url?: string; error?: string }> {
    try {
        const response = await fetch("/api/bookings/checkout", {
            method: "POST",
            headers: JSON_HEADERS,
            body: JSON.stringify(input),
        })
        const data = (await response.json().catch(() => ({}))) as {
            url?: string
            error?: string
        }
        if (!response.ok) {
            return {
                error: data.error ?? "Could not start the payment session.",
            }
        }
        return { url: data.url }
    } catch {
        return { error: "Could not reach the payment service." }
    }
}

export async function startCheckout(
    bookingId: string
): Promise<{ url?: string; error?: string }> {
    try {
        const response = await fetch("/api/payments/checkout", {
            method: "POST",
            headers: JSON_HEADERS,
            body: JSON.stringify({ bookingId }),
        })
        const data = (await response.json().catch(() => ({}))) as {
            url?: string
            error?: string
        }
        if (!response.ok) {
            return {
                error: data.error ?? "Could not start the payment session.",
            }
        }
        return { url: data.url }
    } catch {
        return { error: "Could not reach the payment service." }
    }
}
