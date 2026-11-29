import Link from "next/link"
import { ArrowLeft, PackageOpen, ShieldCheck } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

export default function EquipmentNotFound() {
    return (
        <div className="relative isolate overflow-hidden bg-muted/20 py-24">
            <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-linear-to-b from-primary/10 to-transparent"
            />
            <div className="relative mx-auto max-w-xl px-4">
                <div className="rounded-3xl border bg-card p-8 text-center shadow-xl shadow-primary/5 sm:p-10">
                    <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-linear-to-br from-primary/15 to-primary/5 text-primary ring-1 ring-primary/10">
                        <PackageOpen className="size-7" aria-hidden />
                    </span>
                    <p className="mt-6 text-[11px] font-semibold tracking-[0.18em] text-primary uppercase">
                        Listing unavailable
                    </p>
                    <h1 className="mt-2 text-2xl font-semibold tracking-tight">
                        Equipment not found
                    </h1>
                    <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                        This listing may have been removed, or it isn&apos;t publicly
                        available yet. Browse the live catalog for similar gear.
                    </p>
                    <Link
                        href="/equipment"
                        className={buttonVariants({ className: "mt-7" })}
                    >
                        <ArrowLeft aria-hidden />
                        Browse equipment
                    </Link>
                    <p className="mt-6 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <ShieldCheck className="size-3.5 text-primary" aria-hidden />
                        Every listing is admin-approved before going live.
                    </p>
                </div>
            </div>
        </div>
    )
}
