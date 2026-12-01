"use client"

import * as React from "react"
import type { LucideIcon } from "lucide-react"
import {
    AlertCircle,
    ArrowLeft,
    ArrowUpRight,
    BadgeCheck,
    CalendarDays,
    Check,
    CheckCircle2,
    ClipboardCheck,
    Clock3,
    Heart,
    MapPin,
    Package,
    ShieldCheck,
    Sparkles,
    Store,
    Tag,
} from "lucide-react"
import Link from "next/link"

import { EquipmentDetailImage } from "@/components/equipment/equipment-detail-image"
import { Button, buttonVariants } from "@/components/ui/button"
import { formatBdt } from "@/lib/format-price"
import type { EquipmentListing } from "@/lib/types/equipment"
import { useFavoriteIds } from "@/lib/use-favorites"
import { cn } from "@/lib/utils"

const rentalLabels: Record<string, string> = {
    daily: "Daily",
    weekly: "Weekly",
    monthly: "Monthly",
}

function DetailSection({
    index,
    title,
    children,
}: {
    index: string
    title: string
    children: React.ReactNode
}) {
    return (
        <section className="rounded-2xl border bg-card p-6 shadow-xs">
            <div className="flex items-center gap-3">
                <span className="grid size-7 place-items-center rounded-lg bg-primary/10 text-[11px] font-bold text-primary">
                    {index}
                </span>
                <h2 className="text-base font-semibold tracking-tight">{title}</h2>
            </div>
            <div className="mt-4">{children}</div>
        </section>
    )
}

function HighlightTile({
    icon: Icon,
    label,
    value,
}: {
    icon: LucideIcon
    label: string
    value: string
}) {
    return (
        <div className="rounded-2xl border bg-card p-4">
            <span className="grid size-9 place-items-center rounded-lg bg-muted text-primary">
                <Icon className="size-4" aria-hidden />
            </span>
            <p className="mt-3 text-[10px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                {label}
            </p>
            <p className="mt-1 truncate text-sm font-semibold capitalize">{value}</p>
        </div>
    )
}

/** Neutral, editorial product page: white canvas, precise accents, no color-block hero. */
export function EquipmentDetailView({
    item,
    actor,
}: {
    item: EquipmentListing
    actor: { email: string; role: string } | null
}) {
    const statusLabel = String(item.status ?? "pending").toLowerCase()
    const isApproved = statusLabel === "approved"
    const isOwner = Boolean(
        actor &&
        actor.email.toLowerCase() ===
        String(item.ownerEmail ?? "").toLowerCase()
    )

    const canBook = actor?.role === "customer"
    const { isFavorite, pendingId, toggleFavorite } = useFavoriteIds(canBook)
    const favorited = isFavorite(item.id)
    const detailPath = `/equipment/${item.id}`
    const rentPath = `${detailPath}/rent`
    const loginHref = `/login?next=${encodeURIComponent(rentPath)}`
    const manageHref =
        actor?.role === "admin" ? "/dashboard" : "/dashboard/equipment"

    const rentalLabel = rentalLabels[item.rentalType] ?? item.rentalType ?? "Daily"
    const posted = item.createdAt
        ? new Date(item.createdAt).toLocaleDateString("en-BD")
        : "Recently"
    const brandModel = [item.brand, item.model].filter(Boolean).join(" ")
    const ownerName = item.ownerName || "Rentora owner"
    const ownerInitials = ownerName.slice(0, 2).toUpperCase()
    const quantity = Number(item.quantity) || 0

    const statusTone =
        statusLabel === "rejected"
            ? "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"
            : "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300"

    const specs = [
        { icon: Tag, label: "Category", value: item.category || "Uncategorized" },
        { icon: Package, label: "Available units", value: `${quantity} units` },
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
        <div className="min-h-screen bg-background">
            <div className="border-b bg-card/60">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
                    <nav
                        aria-label="Breadcrumb"
                        className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
                    >
                        <Link href="/" className="rounded-sm hover:text-foreground">
                            Home
                        </Link>
                        <span aria-hidden>/</span>
                        <Link
                            href="/equipment"
                            className="rounded-sm hover:text-foreground"
                        >
                            Equipment
                        </Link>
                        <span aria-hidden>/</span>
                        <span className="max-w-52 truncate font-medium text-foreground">
                            {item.name}
                        </span>
                    </nav>
                    <Link
                        href="/equipment"
                        className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <ArrowLeft className="size-3.5" aria-hidden />
                        <span className="hidden sm:inline">All equipment</span>
                    </Link>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 pt-9 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
                        {item.category || "Equipment"}
                    </span>
                    <span className="rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
                        {rentalLabel} rental
                    </span>
                    <span
                        className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
                            isApproved
                                ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                                : statusTone
                        )}
                    >
                        {isApproved ? (
                            <BadgeCheck className="size-3.5" aria-hidden />
                        ) : (
                            <AlertCircle className="size-3.5" aria-hidden />
                        )}
                        <span className="capitalize">
                            {isApproved ? "Approved" : statusLabel}
                        </span>
                    </span>
                </div>

                <h1 className="mt-5 max-w-4xl text-3xl leading-[1.12] font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]">
                    {item.name}
                </h1>
                <p className="mt-3 text-sm text-muted-foreground">
                    {brandModel ? `${brandModel} · ` : ""}
                    Listed by {ownerName} · {posted}
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                        <MapPin className="size-4 text-primary" aria-hidden />
                        {item.location || "Location not set"}
                    </span>
                    <span className="inline-flex items-center gap-2">
                        <Package className="size-4 text-primary" aria-hidden />
                        {quantity} units available
                    </span>
                </div>

                {!isApproved ? (
                    <div
                        className={cn(
                            "mt-6 flex flex-wrap items-center gap-2 rounded-xl border px-4 py-3 text-sm",
                            statusTone
                        )}
                    >
                        <AlertCircle className="size-4 shrink-0" aria-hidden />
                        <span
                            className={cn(
                                "font-medium capitalize",
                                statusLabel === "rejected"
                                    ? "text-rose-700 dark:text-rose-300"
                                    : "text-amber-700 dark:text-amber-300"
                            )}
                        >
                            {statusLabel}
                        </span>
                        <span className="opacity-80">{statusMessage(statusLabel)}</span>
                    </div>
                ) : null}

                <div className="mt-8 grid gap-7 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-9 xl:grid-cols-[minmax(0,1fr)_23rem]">
                    <div className="min-w-0 space-y-6">
                        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_11rem]">
                            <div className="relative aspect-16/10 overflow-hidden rounded-2xl border bg-muted shadow-xs">
                                <EquipmentDetailImage src={item.image} alt={item.name} />
                                <div className="absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-transparent" />
                                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white drop-shadow">
                                        <MapPin className="size-3.5" aria-hidden />
                                        {item.location || "Location not set"}
                                    </span>
                                    <span className="rounded-lg border border-white/20 bg-background/90 px-2.5 py-1.5 text-[11px] font-semibold shadow-sm backdrop-blur-md">
                                        {rentalLabel}
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
                                <HighlightTile
                                    icon={Sparkles}
                                    label="Condition"
                                    value={item.condition || "Not specified"}
                                />
                                <HighlightTile
                                    icon={Package}
                                    label="Units"
                                    value={`${quantity} available`}
                                />
                                <HighlightTile
                                    icon={Clock3}
                                    label="Rental"
                                    value={rentalLabel}
                                />
                            </div>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                            <DetailSection index="01" title="About this equipment">
                                <p className="text-sm leading-7 text-muted-foreground">
                                    {item.description || "No description provided."}
                                </p>
                            </DetailSection>

                            <DetailSection index="02" title="Rental terms">
                                <p className="text-sm leading-7 text-muted-foreground">
                                    {item.terms || "Contact the owner for rental terms."}
                                </p>
                                <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                                    <ClipboardCheck
                                        className="size-3.5 text-primary"
                                        aria-hidden
                                    />
                                    Terms set by the owner, approved by Rentora.
                                </p>
                            </DetailSection>
                        </div>

                        <DetailSection index="03" title="Specifications">
                            <div className="grid gap-3 sm:grid-cols-2">
                                {specs.map(({ icon: Icon, label, value }) => (
                                    <div
                                        key={label}
                                        className="flex items-start gap-3 rounded-xl border bg-muted/25 p-3.5"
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
                        </DetailSection>

                        <div className="grid gap-4 rounded-2xl border bg-muted/25 p-5 sm:grid-cols-3">
                            <div className="flex items-start gap-2.5">
                                <BadgeCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                                <div>
                                    <p className="text-sm font-medium">Verified owner</p>
                                    <p className="mt-0.5 text-xs text-muted-foreground">
                                        Identity checked by Rentora.
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                                <div>
                                    <p className="text-sm font-medium">Approved listing</p>
                                    <p className="mt-0.5 text-xs text-muted-foreground">
                                        Reviewed before going live.
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <CalendarDays className="mt-0.5 size-4 shrink-0 text-primary" />
                                <div>
                                    <p className="text-sm font-medium">Flexible rental</p>
                                    <p className="mt-0.5 text-xs text-muted-foreground">
                                        Daily, weekly or monthly.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <aside className="lg:sticky lg:top-24 lg:self-start">
                        <div className="rounded-2xl border bg-card p-6 shadow-sm">
                            <p className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                                Rental rate
                            </p>
                            <p className="mt-2 text-4xl font-bold tracking-tight text-primary tabular-nums">
                                {formatBdt(item.price)}
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                BDT · per {rentalLabel.toLowerCase()}
                            </p>

                            <div className="mt-5 grid grid-cols-2 gap-4 border-y py-4">
                                <div>
                                    <p className="text-[10px] font-semibold tracking-[0.1em] text-muted-foreground uppercase">
                                        Availability
                                    </p>
                                    <p className="mt-1 text-sm font-semibold tabular-nums">
                                        {quantity} units
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-semibold tracking-[0.1em] text-muted-foreground uppercase">
                                        Status
                                    </p>
                                    <p className="mt-1 text-sm font-semibold capitalize">
                                        {isApproved ? "Approved" : statusLabel}
                                    </p>
                                </div>
                            </div>

                            {isApproved ? (
                                <>
                                    {!actor ? (
                                        <Link
                                            href={loginHref}
                                            className={buttonVariants({
                                                size: "lg",
                                                className: "mt-5 h-11 w-full shadow-sm",
                                            })}
                                        >
                                            Rent now
                                            <ArrowUpRight aria-hidden />
                                        </Link>
                                    ) : canBook ? (
                                        <Link
                                            href={rentPath}
                                            className={buttonVariants({
                                                size: "lg",
                                                className:
                                                    "mt-5 h-11 w-full shadow-sm",
                                            })}
                                        >
                                            Rent now
                                            <ArrowUpRight aria-hidden />
                                        </Link>
                                    ) : (
                                        <Link
                                            href={manageHref}
                                            className={buttonVariants({
                                                size: "lg",
                                                variant: "outline",
                                                className: "mt-5 h-11 w-full",
                                            })}
                                        >
                                            {isOwner ? "Manage listing" : "Admin dashboard"}
                                            <ArrowUpRight aria-hidden />
                                        </Link>
                                    )}
                                    {canBook ? (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            disabled={pendingId === item.id}
                                            onClick={() =>
                                                void toggleFavorite(item.id)
                                            }
                                            className="mt-3 h-10 w-full justify-center"
                                        >
                                            <Heart
                                                className={cn(
                                                    "size-4",
                                                    favorited &&
                                                        "fill-current text-rose-500"
                                                )}
                                                aria-hidden
                                            />
                                            {favorited
                                                ? "Saved to favorites"
                                                : "Save to favorites"}
                                        </Button>
                                    ) : null}
                                    <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
                                        <ShieldCheck className="size-3.5" aria-hidden />
                                        {canBook || !actor
                                            ? "Secure booking with a verified owner"
                                            : "Bookings are available to customer accounts"}
                                    </p>
                                </>
                            ) : (
                                <div className="mt-5 rounded-xl border border-dashed bg-muted/40 px-4 py-3 text-center text-xs leading-relaxed text-muted-foreground">
                                    {isOwner
                                        ? "Your listing is not available for rent yet."
                                        : "This listing is not available for rent."}
                                </div>
                            )}

                            <div className="mt-6 border-t pt-5">
                                <p className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                                    Listed by
                                </p>
                                <div className="mt-3 flex items-center gap-3">
                                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted text-xs font-bold text-primary">
                                        {ownerInitials}
                                    </span>
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold">
                                            {ownerName}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            Verified owner
                                        </p>
                                    </div>
                                    <BadgeCheck
                                        className="ml-auto size-4 shrink-0 text-primary"
                                        aria-hidden
                                    />
                                </div>
                            </div>

                            <div className="mt-5 space-y-2.5 rounded-xl bg-muted/40 p-4">
                                <p className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                                    <Check className="size-3.5 text-primary" aria-hidden />
                                    Admin-approved listing
                                </p>
                                <p className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                                    <Check className="size-3.5 text-primary" aria-hidden />
                                    Owner identity verified
                                </p>
                                <p className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                                    <Check className="size-3.5 text-primary" aria-hidden />
                                    Clear terms, no surprises
                                </p>
                            </div>
                        </div>

                        <p className="mt-4 text-center text-xs text-muted-foreground">
                            Need a custom rental period? Contact the owner after booking.
                        </p>
                    </aside>
                </div>
            </div>
        </div>
    )
}

function statusMessage(status: string) {
    return status === "rejected"
        ? "This listing was rejected and is not visible to renters."
        : "This listing is awaiting admin approval and is not visible to renters yet."
}
