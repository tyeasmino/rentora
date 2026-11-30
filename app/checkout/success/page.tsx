import { redirect } from "next/navigation"

/** The Stripe quickstart points to /success; keep the old path working. */
export default async function LegacyCheckoutSuccessPage({
    searchParams,
}: {
    searchParams: Promise<{ session_id?: string }>
}) {
    const { session_id } = await searchParams
    redirect(
        session_id
            ? `/success?session_id=${encodeURIComponent(session_id)}`
            : "/success"
    )
}
