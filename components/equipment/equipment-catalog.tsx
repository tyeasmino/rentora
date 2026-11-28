"use client"

import * as React from "react"
import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import {
    AlertCircle,
    ArrowUpRight,
    BadgeCheck,
    CheckCircle2,
    ChevronRight,
    MapPin,
    Package,
    RotateCcw,
    Search,
    ShieldCheck,
    SlidersHorizontal,
    Sparkles,
    X,
} from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { authClient } from "@/lib/auth-client"
import type { EquipmentListing } from "@/lib/equipment-api"
import { formatBdt } from "@/lib/format-price"

const fallbackImage = "/images/hero-equipment.jpg"

const rentalLabels: Record<string, string> = {
    daily: "Daily",
    weekly: "Weekly",
    monthly: "Monthly",
}

const sortOptions = [
    { value: "newest", label: "Newest first" },
    { value: "price-low", label: "Price: low to high" },
    { value: "price-high", label: "Price: high to low" },
    { value: "name", label: "Name: A to Z" },
]

const rentalSelectItems = [
    { value: "all", label: "All rentals" },
    ...Object.entries(rentalLabels).map(([value, label]) => ({ value, label })),
]

function CatalogStat({
    icon: Icon,
    label,
    value,
}: {
    icon: LucideIcon
    label: string
    value: string
}) {
    return (
        <div className="flex items-center gap-3 rounded-xl border bg-card px-4 py-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-4" aria-hidden />
            </span>
            <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                    {label}
                </p>
                <p className="truncate text-sm font-semibold tabular-nums">{value}</p>
            </div>
        </div>
    )
}

export function FilterChip({
    label,
    onRemove,
}: {
    label: string
    onRemove: () => void
}) {
    return (
        <button
            type="button"
            onClick={onRemove}
            className="inline-flex items-center gap-1.5 rounded-full border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted"
        >
            {label}
            <X className="size-3 text-muted-foreground" aria-hidden />
        </button>
    )
}

export function EquipmentCatalog({
    items,
    error,
}: {
    items: EquipmentListing[]
    error: string | null
}) {
    const [query, setQuery] = React.useState("")
    const [category, setCategory] = React.useState("all")
    const [rentalType, setRentalType] = React.useState("all")
    const [sort, setSort] = React.useState("newest")
    const { data: session } = authClient.useSession()

    const role = (session?.user as { role?: string } | null | undefined)?.role
    const rentHref = !session?.user
        ? "/login"
        : role === "customer"
          ? "/dashboard/rent"
          : "/dashboard"

    const categories = React.useMemo(
        () =>
            Array.from(
                new Set(items.map((item) => item.category).filter(Boolean))
            ).sort(),
        [items]
    )

    const categorySelectItems = React.useMemo(
        () => [
            { value: "all", label: "All categories" },
            ...categories.map((value) => ({ value, label: value })),
        ],
        [categories]
    )

    const filtered = React.useMemo(() => {
        const needle = query.trim().toLowerCase()
        const result = items.filter((item) => {
            const matchesQuery =
                !needle ||
                `${item.name} ${item.description} ${item.category} ${item.location} ${item.brand} ${item.model}`
                    .toLowerCase()
                    .includes(needle)
            const matchesCategory = category === "all" || item.category === category
            const matchesRental =
                rentalType === "all" || item.rentalType === rentalType

            return matchesQuery && matchesCategory && matchesRental
        })

        return [...result].sort((a, b) => {
            const priceA = Number(a.price) || 0
            const priceB = Number(b.price) || 0
            const nameA = String(a.name ?? "").toLowerCase()
            const nameB = String(b.name ?? "").toLowerCase()

            if (sort === "price-low") return priceA - priceB
            if (sort === "price-high") return priceB - priceA
            if (sort === "name") return nameA.localeCompare(nameB)

            return String(b.createdAt ?? "").localeCompare(String(a.createdAt ?? ""))
        })
    }, [items, query, category, rentalType, sort])

    const hasFilters =
        query.trim() !== "" || category !== "all" || rentalType !== "all"

    function clearFilters() {
        setQuery("")
        setCategory("all")
        setRentalType("all")
    }

    const availableUnits = items.reduce(
        (total, item) => total + (Number(item.quantity) || 0),
        0
    )
    const cityCount = new Set(items.map((item) => item.location).filter(Boolean))
        .size
    const cheapest = items.length
        ? Math.min(...items.map((item) => Number(item.price) || 0))
        : 0

    return (
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            {error ? (
                <div className="mb-8 flex flex-wrap items-center gap-3 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                    <AlertCircle className="size-4" aria-hidden />
                    <span className="flex-1">{error}</span>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.location.reload()}
                    >
                        <RotateCcw aria-hidden />
                        Try again
                    </Button>
                </div>
            ) : null}

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <CatalogStat
                    icon={Sparkles}
                    label="Total listings"
                    value={`${items.length} equipment`}
                />
                <CatalogStat
                    icon={BadgeCheck}
                    label="Ready to rent"
                    value={`${availableUnits} units available`}
                />
                <CatalogStat
                    icon={MapPin}
                    label="Locations"
                    value={`${cityCount} cities covered`}
                />
                <CatalogStat
                    icon={ShieldCheck}
                    label="Starting from"
                    value={formatBdt(cheapest)}
                />
            </div>

            <div className="mt-10 rounded-2xl border bg-muted/30 p-3 sm:p-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div className="relative w-full lg:max-w-xs">
                        <Search
                            className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                            aria-hidden
                        />
                        <Input
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder="Search name, brand or location..."
                            aria-label="Search equipment"
                            className="h-10 bg-background pl-9"
                        />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <span className="hidden items-center gap-1.5 text-xs font-medium text-muted-foreground sm:inline-flex">
                            <SlidersHorizontal className="size-3.5" aria-hidden />
                            Filters
                        </span>

                        <Select
                            value={category}
                            onValueChange={(value) => setCategory(value ?? "all")}
                            items={categorySelectItems}
                            modal={false}
                        >
                            <SelectTrigger
                                className="h-10 w-full min-w-44 bg-background sm:w-auto"
                                aria-label="Filter by category"
                            >
                                <SelectValue placeholder="All categories" />
                            </SelectTrigger>
                            <SelectContent
                                alignItemWithTrigger={false}
                                className="w-60"
                            >
                                <SelectGroup>
                                    <SelectItem value="all">All categories</SelectItem>
                                    {categories.map((value) => (
                                        <SelectItem key={value} value={value}>
                                            {value}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>

                        <Select
                            value={rentalType}
                            onValueChange={(value) => setRentalType(value ?? "all")}
                            items={rentalSelectItems}
                            modal={false}
                        >
                            <SelectTrigger
                                className="h-10 w-full min-w-36 bg-background sm:w-auto"
                                aria-label="Filter by rental type"
                            >
                                <SelectValue placeholder="All rentals" />
                            </SelectTrigger>
                            <SelectContent
                                alignItemWithTrigger={false}
                                className="w-44"
                            >
                                <SelectGroup>
                                    <SelectItem value="all">All rentals</SelectItem>
                                    {Object.entries(rentalLabels).map(([value, label]) => (
                                        <SelectItem key={value} value={value}>
                                            {label}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>

                    </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3">
                    <p className="text-xs text-muted-foreground">
                        Showing <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
                        of {items.length} listings
                    </p>
                    <div className="flex items-center gap-2">
                        {hasFilters ? (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={clearFilters}
                                className="text-muted-foreground"
                            >
                                <RotateCcw aria-hidden />
                                Clear filters
                            </Button>
                        ) : null}
                        <Select
                            value={sort}
                            onValueChange={(value) => setSort(value ?? "newest")}
                            items={sortOptions}
                            modal={false}
                        >
                            <SelectTrigger
                                className="h-9 w-44 bg-background"
                                aria-label="Sort equipment"
                            >
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent
                                alignItemWithTrigger={false}
                                className="w-56"
                            >
                                <SelectGroup>
                                    {sortOptions.map((option) => (
                                        <SelectItem key={option.value} value={option.value}>
                                            {option.label}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>

            {hasFilters ? (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-muted-foreground">
                        Active filters:
                    </span>
                    {query.trim() ? (
                        <FilterChip
                            label={`Search: ${query.trim()}`}
                            onRemove={() => setQuery("")}
                        />
                    ) : null}
                    {category !== "all" ? (
                        <FilterChip
                            label={category}
                            onRemove={() => setCategory("all")}
                        />
                    ) : null}
                    {rentalType !== "all" ? (
                        <FilterChip
                            label={rentalLabels[rentalType] ?? rentalType}
                            onRemove={() => setRentalType("all")}
                        />
                    ) : null}
                </div>
            ) : null}

            {filtered.length === 0 ? (
                <div className="mt-10 rounded-2xl border border-dashed py-16 text-center">
                    <span className="mx-auto grid size-12 place-items-center rounded-xl bg-muted text-muted-foreground">
                        <Search className="size-5" aria-hidden />
                    </span>
                    <p className="mt-4 text-base font-semibold">No equipment found</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                        {items.length === 0
                            ? "Listings will appear here once the equipment service is available."
                            : "Try a different search or clear your filters."}
                    </p>
                    {hasFilters ? (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={clearFilters}
                            className="mt-5"
                        >
                            Clear filters
                        </Button>
                    ) : null}
                </div>
            ) : (
                <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {filtered.map((item) => {
                        const condition = (item.condition ?? "").toLowerCase()
                        const initials = String(item.brand || item.name || "RE")
                            .slice(0, 2)
                            .toUpperCase()
                        const rentalLabel =
                            rentalLabels[item.rentalType] ?? item.rentalType ?? "Daily"

                        return (
                            <article
                                key={item.id || item.name}
                                className="group relative flex flex-col overflow-hidden rounded-2xl border bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
                            >
                                <div className="relative aspect-4/3 overflow-hidden bg-muted">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={item.image || fallbackImage}
                                        alt={item.name}
                                        className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                                        onError={(event) => {
                                            event.currentTarget.src = fallbackImage
                                        }}
                                    />
                                    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/5 to-transparent" />

                                    <div className="absolute inset-x-0 top-0 flex items-start p-3">
                                        <span className="inline-flex max-w-full items-center gap-1.5 truncate rounded-full border border-white/20 bg-background/90 px-2.5 py-1 text-[11px] font-medium shadow-sm backdrop-blur-md">
                                            <span
                                                className="size-1.5 shrink-0 rounded-full bg-primary"
                                                aria-hidden
                                            />
                                            <span className="truncate">{item.category}</span>
                                        </span>
                                    </div>

                                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3">
                                        <span className="inline-flex min-w-0 items-center gap-1.5 text-[11px] font-medium text-white drop-shadow">
                                            <MapPin className="size-3.5 shrink-0" aria-hidden />
                                            <span className="truncate">
                                                {item.location || "Location not set"}
                                            </span>
                                        </span>
                                        <span className="shrink-0 rounded-lg border border-white/20 bg-background/90 px-2 py-1 text-[10px] font-semibold tracking-wide uppercase backdrop-blur-md">
                                            {rentalLabel}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex flex-1 flex-col p-5">
                                    <div className="flex items-start gap-3">
                                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-linear-to-br from-primary/15 to-primary/5 text-sm font-bold tracking-tight text-primary ring-1 ring-primary/10">
                                            {initials}
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <h3 className="truncate text-base leading-tight font-semibold tracking-tight transition-colors group-hover:text-primary">
                                                <Link
                                                    href={`/equipment/${encodeURIComponent(item.id)}`}
                                                    className="hover:text-primary"
                                                >
                                                    {item.name}
                                                </Link>
                                            </h3>
                                            <p className="mt-1 truncate text-xs text-muted-foreground">
                                                {item.brand || "Unbranded"}
                                                {item.model ? ` · ${item.model}` : ""}
                                            </p>
                                        </div>
                                    </div>

                                    <p className="mt-3.5 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
                                        {item.description || "No description provided."}
                                    </p>

                                    <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                                        {condition ? (
                                            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-1 text-[11px] font-medium capitalize text-emerald-700 dark:text-emerald-300">
                                                <CheckCircle2 className="size-3" aria-hidden />
                                                {condition}
                                            </span>
                                        ) : null}
                                        <span className="inline-flex items-center gap-1 rounded-md border bg-background px-2 py-1 text-[11px] text-muted-foreground tabular-nums">
                                            <Package className="size-3" aria-hidden />
                                            {Number(item.quantity) || 0} units available
                                        </span>
                                    </div>

                                    <div className="mt-auto pt-4">
                                        <div className="rounded-xl border bg-muted/30 p-3.5 transition-colors group-hover:bg-muted/50">
                                            <p className="text-[10px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                                                Rental rate
                                            </p>
                                            <div className="mt-1 flex items-end justify-between gap-3">
                                                <div className="min-w-0">
                                                    <p className="truncate text-2xl font-bold tracking-tight tabular-nums">
                                                        {formatBdt(item.price)}
                                                    </p>
                                                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                                                        BDT · per {rentalLabel.toLowerCase()}
                                                    </p>
                                                </div>
                                                <Link
                                                    href={rentHref}
                                                    className={buttonVariants({
                                                        size: "sm",
                                                        className: "h-9 shrink-0 px-3 shadow-sm",
                                                    })}
                                                >
                                                    Rent now
                                                    <ArrowUpRight aria-hidden />
                                                </Link>
                                            </div>
                                        </div>

                                        <Link
                                            href={`/equipment/${encodeURIComponent(item.id)}`}
                                            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                        >
                                            View details &amp; terms
                                            <ChevronRight className="size-3.5" aria-hidden />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
