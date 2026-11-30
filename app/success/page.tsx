import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { CheckCircle2 } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import {
    actorHeaders,
    forwardToApi,
    getSessionActor,
} from "@/lib/session-actor"
import { stripe } from "@/lib/stripe"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
    title: "Checkout complete | Rentora",
    description: "Your Stripe Checkout confirmation.",
}

export default async function Success({
    searchParams,
}: {
    searchParams: Promise<{ session_id?: string }>
}) {
    const { session_id } = await searchParams

    if (!session_id)
        throw new Error("Please provide a valid session_id (`cs_test_...`)")

    const {
        status,
        customer_details,
        metadata,
    } = await stripe.checkout.sessions.retrieve(session_id, {
        expand: ["line_items", "payment_intent"],
    })

    if (status === "open") {
        return redirect("/")
    }

    if (status === "complete") {
        const isBooking = metadata?.kind === "booking"
        let bookingId: string | null = null
        let bookingError: string | null = null

        if (isBooking) {
            const actor = await getSessionActor()
            if (!actor) {
                bookingError =
                    "Sign in again so we can attach this payment to your booking."
            } else {
                try {
                    const response = await forwardToApi("/bookings/confirm", {
                        method: "POST",
                        headers: {
                            ...actorHeaders(actor),
                            "content-type": "application/json",
                        },
                        body: JSON.stringify({ sessionId: session_id }),
                    })
                    if (response.ok) {
                        const booking = (await response.json()) as {
                            id?: string
                        }
                        bookingId = booking.id ?? null
                    } else {
                        const data = (await response.json().catch(() => ({}))) as {
                            error?: string
                        }
                        bookingError =
                            data.error ??
                            "Payment received, but the booking could not be saved."
                    }
                } catch {
                    bookingError =
                        "Payment received, but the booking could not be saved yet."
                }
            }
        }

        return (
            <div className="mx-auto flex min-h-[70svh] max-w-lg flex-col justify-center px-4 py-16">
                <section
                    id="success"
                    className="rounded-3xl border bg-card p-6 text-center shadow-xs sm:p-8"
                >
                    <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="size-5" aria-hidden />
                    </span>
                    <h1 className="mt-5 text-2xl font-semibold tracking-tight">
                        {isBooking
                            ? "Booking payment received"
                            : "Payment complete"}
                    </h1>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {isBooking
                            ? bookingError ??
                              "Your rental is recorded and waiting for the owner to confirm. Stripe has emailed your receipt."
                            : "We appreciate your business! A confirmation email will be sent" +
                              (customer_details?.email
                                  ? ` to ${customer_details.email}`
                                  : "") +
                              ". If you have any questions, please email orders@example.com."}
                    </p>
                    {isBooking && bookingId && !bookingError && (
                        <p className="mt-2 font-mono text-[11px] text-muted-foreground">
                            Booking {bookingId}
                        </p>
                    )}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                        <Link
                            href={
                                isBooking
                                    ? "/dashboard/rentals"
                                    : "/dashboard"
                            }
                            className={buttonVariants({ className: "flex-1" })}
                        >
                            {isBooking ? "View my rentals" : "Go to dashboard"}
                        </Link>
                        <Link
                            href="/equipment"
                            className={buttonVariants({
                                variant: "outline",
                                className: "flex-1",
                            })}
                        >
                            Browse equipment
                        </Link>
                    </div>
                </section>
            </div>
        )
    }

    return (
        <div className="mx-auto flex min-h-[70svh] max-w-lg flex-col justify-center px-4 py-16">
            <section className="rounded-3xl border bg-card p-6 text-center shadow-xs sm:p-8">
                <h1 className="text-2xl font-semibold tracking-tight">
                    Payment not completed
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    This checkout session is {status}. Start a new checkout from
                    your dashboard.
                </p>
                <Link
                    href="/dashboard"
                    className={buttonVariants({ className: "mt-6 w-full" })}
                >
                    Back to dashboard
                </Link>
            </section>
        </div>
    )
}
