import "server-only"

import {
    actorHeaders,
    forwardToApi,
    getSessionActor,
} from "@/lib/session-actor"

export type CheckoutBooking = {
    id: string
    equipmentId?: string
    equipmentName: string
    equipmentImage?: string
    category?: string
    location?: string
    ownerName?: string
    startDate?: string
    endDate?: string
    days?: number
    quantity?: number
    contactNumber?: string
    deliveryAddress?: string
    notes?: string
    price?: number
    subtotal?: number
    serviceFee?: number
    totalAmount?: number
    bookingStatus?: string
    paymentStatus?: string
}

export type CheckoutVerification = {
    sessionId: string
    transactionId: string
    paymentStatus: string
    amount: number
    currency: string
    customerEmail: string
    customerName: string
    plan: string
    premium: boolean
    paidAt: string
    booking: CheckoutBooking | null
}

export type CheckoutVerifyResult = {
    data?: CheckoutVerification
    error?: string
    status?: number
}

/**
 * POST {Base_URL}/payments/checkout-verify
 * Confirms a paid Checkout Session for the logged-in user, then returns the
 * booking/equipment and payment details used by the success page.
 */
export async function checkoutVerify(
    sessionId: string
): Promise<CheckoutVerifyResult> {
    const actor = await getSessionActor()
    if (!actor) {
        return { error: "Sign in to view this payment.", status: 401 }
    }

    try {
        const response = await forwardToApi("/payments/checkout-verify", {
            method: "POST",
            headers: {
                ...actorHeaders(actor),
                "content-type": "application/json",
            },
            body: JSON.stringify({ sessionId }),
        })

        const data = (await response.json().catch(() => ({}))) as
            | CheckoutVerification
            | { error?: string }

        if (!response.ok) {
            return {
                error:
                    ("error" in data && data.error) ||
                    "Could not verify this payment.",
                status: response.status,
            }
        }

        return { data: data as CheckoutVerification }
    } catch {
        return { error: "Could not reach the payment service." }
    }
}
