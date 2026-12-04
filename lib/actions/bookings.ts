"use server"

import { protectedMutation } from "@/lib/core/server"
import type { BookingInput } from "@/lib/types/booking"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

/**
 * Customer-only: starts a Stripe Checkout session for a rental application.
 *
 * protectedMutation sends the session token as `Authorization: Bearer ...`.
 * The Express API's verifyToken + verifyCustomer middleware rejects owners and
 * admins before any booking or payment code runs.
 */
export async function createRentApplication(input: BookingInput) {
    const response = await protectedMutation(
        `${API_URL}/bookings/checkout`,
        "POST",
        input
    )
    const result = (await response.json().catch(() => ({}))) as {
        url?: string
        error?: string
    }

    if (!response.ok) {
        return {
            error: result.error ?? "Could not start the payment session.",
        }
    }

    return { url: result.url }
}
