import type { Metadata } from "next"

import { CheckoutSuccess } from "@/components/checkout/checkout-success"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
    title: "Checkout complete | Rentora",
    description: "Your Stripe Checkout confirmation.",
}

export default async function CheckoutSuccessPage({
    searchParams,
}: {
    searchParams: Promise<{ session_id?: string }>
}) {
    const { session_id } = await searchParams
    return <CheckoutSuccess sessionId={session_id} />
}
