import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
    AlertCircle,
    ArrowLeft,
    ArrowUpRight,
    BadgeCheck,
    CalendarDays,
    CheckCircle2,
    MapPin,
    Package,
    ShieldCheck,
    Store,
    Tag,
} from "lucide-react"

import { EquipmentDetailImage } from "@/components/equipment/equipment-detail-image"
import { PageHero } from "@/components/layout/page-hero"
import { buttonVariants } from "@/components/ui/button"
import { canViewEquipment, getEquipmentListing } from "@/lib/equipment-api"
import { formatBdt } from "@/lib/format-price"
import { getSessionActor } from "@/lib/session-actor"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
    title: "Equipment details | Rentora",
    description: "Inspect equipment details, rental terms and owner information.",
}

const rentalLabels: Record<string, string> = {
    daily: "Daily",
    weekly: "Weekly",
    monthly: "Monthly",
}

export default async function EquipmentDetailsPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const { item, error } = await getEquipmentListing(id)

    if (error) {
        return (
            <div className="mx-auto max-w-xl px-4 py-20">
                <div className="rounded-2xl border bg-card p-8 text-center">
                    <span className="mx-auto grid size-12 place-items-center rounded-xl bg-destructive/10 text-destructive">
                        <AlertCircle className="size-5" aria-hidden />
                    </span>
                    <h1 className="mt-4 text-xl font-semibold tracking-tight">
                        Could not load this equipment
                    </h1>
                    <p className="mt-2 text-sm text-muted-foreground">{error}</p>
                    <Link
                        href="/equipment"
                        className={buttonVariants({ className: "mt-6" })}
                    >
                        Back to equipment
                    </Link>
                </div>
            </div>
        )
    }

    if (!item) notFound()

    const actor = await getSessionActor()
    if (!canViewEquipment(item, actor)) notFound()

    const statusLabel = String(item.status ?? "pending").toLowerCase()
    const isApproved = statusLabel === "approved"
    const isOwner = Boolean(
        actor &&
            actor.email.toLowerCase() ===
                String(item.ownerEmail ?? "").toLowerCase()
    )
    const statusTone =
        statusLabel === "rejected"
            ? "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"
            : "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300"
    const statusMessage =
        statusLabel === "rejected"
            ? "This listing was rejected and is not visible to renters."
            : "This listing is awaiting admin approval and is not visible to renters yet."

    const detailPath = `/equipment/${item.id}`
    const rentHref = !actor
        ? `/login?next=${encodeURIComponent(detailPath)}`
        : actor.role === "customer"
          ? "/dashboard/rent"
          : "/dashboard"

    const rentalLabel = rentalLabels[item.rentalType] ?? item.rentalType ?? "Daily"
    const posted = item.createdAt
        ? new Date(item.createdAt).toLocaleDateString("en-BD")
        : "Recently"
    const brandModel = [item.brand, item.model].filter(Boolean).join(" ")

    const specs = [
        { icon: Tag, label: "Category", value: item.category || "Uncategorized" },
        {
            icon: Package,
            label: "Available units",
            value: `${Number(item.quantity) || 0} units`,
        },
        {
            icon: CheckCircle2,
            label: "Condition",
            value: item.condition || "Not specified",
        },
        { icon: Store, label: "Brand / model", value: brandModel || "Not specified" },
        { icon: MapPin, label: "Location", value: item.location || "Not set" },
        { icon: CalendarDays, label: "Posted", value: posted },
    ]

    return (
        <div className="bg-muted/20 pb-20">
            <PageHero
                eyebrow={`${item.category || "Equipment"} · ${rentalLabel} rental`}
                title={item.name}
                description="Review the specifications, rental terms and owner details before you book."
                current={item.name}
                compact
            />

            <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
                <Link
                    href="/equipment"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                    <ArrowLeft className="size-3.5" aria-hidden />
                    Back to all equipment
                </Link>

                {!isApproved ? (
                    <div
                        className={`mt-4 flex flex-wrap items-center gap-2 rounded-xl border px-4 py-3 text-sm ${statusTone}`}
                    >
                        <AlertCircle className="size-4 shrink-0" aria-hidden />
                        <span className="font-medium capitalize">{statusLabel}</span>
                        <span className="opacity-80">{statusMessage}</span>
                    </div>
                ) : null}

                <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-8">
                    <div className="space-y-6">
                        <div className="aspect-[16/10] overflow-hidden rounded-2xl border bg-muted shadow-xs">
                            <EquipmentDetailImage src={item.image} alt={item.name} />
                        </div>

                        <section className="rounded-2xl border bg-card p-5 shadow-xs sm:p-6">
                            <h2 className="text-lg font-semibold tracking-tight">
                                About this equipment
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                {item.description || "No description provided."}
                            </p>
                        </section>

                        <section className="rounded-2xl border bg-card p-5 shadow-xs sm:p-6">
                            <h2 className="text-lg font-semibold tracking-tight">
                                Specifications
                            </h2>
                            <div className="mt-5 grid gap-4 sm:grid-cols-2">
                                {specs.map(({ icon: Icon, label, value }) => (
                                    <div
                                        key={label}
                                        className="flex items-start gap-3 rounded-xl border bg-muted/30 p-3.5"
                                    >
                                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                                            <Icon className="size-4" aria-hidden />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                                                {label}
                                            </p>
                                            <p className="mt-0.5 truncate font-medium capitalize">
                                                {value}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="rounded-2xl border bg-linear-to-br from-primary/5 to-background p-5 shadow-xs sm:p-6">
                            <h2 className="text-lg font-semibold tracking-tight">
                                Rental terms
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                {item.terms || "Contact the owner for rental terms."}
                            </p>
                        </section>
                    </div>

                    <aside className="space-y-5 lg:sticky lg:top-20 lg:self-start">
                        <section className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
                            <p className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                                Rental rate
                            </p>
                            <p className="mt-2 text-3xl font-bold tracking-tight tabular-nums">
                                {formatBdt(item.price)}
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                BDT · per {rentalLabel.toLowerCase()}
                            </p>

                            <div className="mt-4 flex flex-wrap gap-2">
                                <span
                                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${
                                        isApproved
                                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                                            : statusTone
                                    }`}
                                >
                                    {isApproved ? (
                                        <BadgeCheck className="size-3.5" aria-hidden />
                                    ) : (
                                        <AlertCircle className="size-3.5" aria-hidden />
                                    )}
                                    <span className="capitalize">
                                        {isApproved ? "Approved listing" : statusLabel}
                                    </span>
                                </span>
                                <span className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs text-muted-foreground">
                                    <Package className="size-3.5" aria-hidden />
                                    {Number(item.quantity) || 0} available
                                </span>
                            </div>

                            {isApproved ? (
                                <>
                                    <Link
                                        href={rentHref}
                                        className={buttonVariants({
                                            size: "lg",
                                            className: "mt-5 h-11 w-full shadow-sm",
                                        })}
                                    >
                                        Rent now
                                        <ArrowUpRight aria-hidden />
                                    </Link>
                                    <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
                                        <ShieldCheck className="size-3.5" aria-hidden />
                                        Secure booking with a verified Rentora owner
                                    </p>
                                </>
                            ) : (
                                <div className="mt-5 rounded-lg border border-dashed bg-muted/40 px-4 py-3 text-center text-xs leading-relaxed text-muted-foreground">
                                    {isOwner
                                        ? "Your listing is not available for rent yet."
                                        : "This listing is not available for rent."}
                                </div>
                            )}
                        </section>

                        <section className="rounded-2xl border bg-card p-5 shadow-xs sm:p-6">
                            <p className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                                Listed by
                            </p>
                            <div className="mt-3 flex items-center gap-3">
                                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                                    <Store className="size-4.5" aria-hidden />
                                </span>
                                <div className="min-w-0">
                                    <p className="truncate font-semibold">
                                        {item.ownerName || "Rentora owner"}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Verified owner
                                    </p>
                                </div>
                            </div>
                        </section>
                    </aside>
                </div>
            </div>
        </div>
    )
}
