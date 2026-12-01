import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowRight, XCircle } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

export const metadata: Metadata = {
    title: "Checkout cancelled | Rentora",
    description: "Your rental checkout was cancelled — nothing was charged.",
}

export default function CheckoutCancelPage() {
    return (
        <div className="mx-auto flex min-h-[70svh] max-w-lg flex-col justify-center px-4 py-16">
            <div className="rounded-3xl border bg-card p-6 text-center shadow-xs sm:p-8">
                <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <XCircle className="size-5" aria-hidden />
                </span>
                <h1 className="mt-5 text-2xl font-semibold tracking-tight">
                    Checkout cancelled
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Nothing was charged. Your rental dates are still waiting —
                    head back to the equipment you were booking whenever you
                    are ready, or pay later from My Rentals.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                        href="/dashboard"
                        className={buttonVariants({ className: "flex-1" })}
                    >
                        Back to dashboard
                        <ArrowRight aria-hidden />
                    </Link>
                    <Link
                        href="/equipment"
                        className={buttonVariants({
                            variant: "outline",
                            className: "flex-1",
                        })}
                    >
                        <ArrowLeft aria-hidden />
                        Browse equipment
                    </Link>
                </div>
            </div>
        </div>
    )
}
