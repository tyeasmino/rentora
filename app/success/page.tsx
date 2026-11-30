import { redirect } from "next/navigation"

/** Kept for older links — the checkout confirmation now lives under /checkout. */
export default async function LegacyCheckoutSuccessPage({
    searchParams,
}: {
    searchParams: Promise<{ session_id?: string }>
}) {
    const { session_id } = await searchParams
    redirect(
        session_id
            ? `/checkout/success?session_id=${encodeURIComponent(session_id)}`
            : "/checkout/success"
    )
}
