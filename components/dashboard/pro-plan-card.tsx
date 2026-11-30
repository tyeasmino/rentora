import { Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { PRO_PLAN } from "@/lib/plans"

export function ProPlanCard() {
    return (
        <div className="rounded-xl border bg-linear-to-br from-primary/12 via-primary/5 to-transparent p-3">
            <div className="flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-primary" aria-hidden />
                <p className="text-xs font-semibold">{PRO_PLAN.name}</p>
                <span className="ml-auto rounded-full border bg-background/70 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                    Pro
                </span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
                {PRO_PLAN.priceLabel} {PRO_PLAN.periodLabel} — one purchase,
                recorded securely by Stripe.
            </p>
            {/* Same form POST flow as the Stripe quickstart doc. */}
            <form action="/api/checkout_sessions" method="POST" className="mt-2">
                <Button type="submit" size="sm" className="w-full">
                    <Sparkles aria-hidden />
                    Upgrade to Pro
                </Button>
            </form>
        </div>
    )
}
