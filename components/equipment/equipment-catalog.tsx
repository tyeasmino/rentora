"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import {
    AlertCircle,
    ArrowUpRight,
    CheckCircle2,
    ChevronRight,
    Heart,
    MapPin,
    Package,
    RotateCcw,
    Search,
    ShieldCheck,
    SlidersHorizontal,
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
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { authClient } from "@/lib/auth-client"
import type { EquipmentListing } from "@/lib/equipment-api"
import {
    allowedEquipmentParams,
    equipmentParamsFromFilters,
    type EquipmentFilters,
} from "@/lib/equipment-query"
import { equipmentCategories } from "@/lib/equipment-form"
import { formatBdt } from "@/lib/format-price"
import { useFavoriteIds } from "@/lib/use-favorites"
import { cn } from "@/lib/utils"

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

const categoryFilterItems = [
    { value: "all", label: "All categories" },
    ...equipmentCategories.map((value) => ({ value, label: value })),
]

const availabilityItems = [
    { value: "all", label: "Any availability" },
    { value: "available", label: "Available now" },
]

function FilterPanel({
    query,
    category,
    rentalType,
    availability,
    hasFilters,
    onQueryChange,
    onCategoryChange,
    onRentalTypeChange,
    onAvailabilityChange,
    onClear,
}: {
    query: string
    category: string
    rentalType: string
    availability: string
    hasFilters: boolean
    onQueryChange: (value: string) => void
    onCategoryChange: (value: string) => void
    onRentalTypeChange: (value: string) => void
    onAvailabilityChange: (value: string) => void
    onClear: () => void
}) {
    return (
        <div className="space-y-7">
            <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold">Refine results</p>
                {hasFilters ? (
                    <Button
                        variant="ghost"
                        size="xs"
                        onClick={onClear}
                        className="text-muted-foreground"
                    >
                        <RotateCcw aria-hidden />
                        Reset
                    </Button>
                ) : null}
            </div>

            <div className="space-y-2">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                    Search
                </p>
                <div className="relative">
                    <Search
                        className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                        aria-hidden
                    />
                    <Input
                        id="catalog-search"
                        value={query}
                        onChange={(event) => onQueryChange(event.target.value)}
                        placeholder="Name, brand or location"
                        aria-label="Search equipment"
                        className="h-10 bg-background pl-9"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                    Category
                </p>
                <div className="space-y-1">
                    {categoryFilterItems.map((option) => {
                        const active = category === option.value
                        return (
                            <button
                                key={option.value}
                                type="button"
                                aria-pressed={active}
                                onClick={() => onCategoryChange(option.value)}
                                className={cn(
                                    "flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                                    active
                                        ? "bg-primary/10 font-medium text-primary ring-1 ring-primary/15"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                )}
                            >
                                <span className="truncate">{option.label}</span>
                                {active ? (
                                    <CheckCircle2 className="size-4 shrink-0" aria-hidden />
                                ) : null}
                            </button>
                        )
                    })}
                </div>
            </div>

            <div className="space-y-2">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                    Rental type
                </p>
                <div className="grid grid-cols-2 gap-2">
                    {rentalSelectItems.map((option) => {
                        const active = rentalType === option.value
                        return (
                            <button
                                key={option.value}
                                type="button"
                                aria-pressed={active}
                                onClick={() => onRentalTypeChange(option.value)}
                                className={cn(
                                    "rounded-lg border px-2 py-2 text-xs font-medium transition-colors",
                                    active
                                        ? "border-primary/30 bg-primary/10 text-primary"
                                        : "bg-background text-muted-foreground hover:border-primary/20 hover:text-foreground"
                                )}
                            >
                                {option.label}
                            </button>
                        )
                    })}
                </div>
            </div>

            <div className="space-y-2">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                    Availability
                </p>
                <div className="grid grid-cols-2 gap-2">
                    {availabilityItems.map((option) => {
                        const active = availability === option.value
                        return (
                            <button
                                key={option.value}
                                type="button"
                                aria-pressed={active}
                                onClick={() => onAvailabilityChange(option.value)}
                                className={cn(
                                    "rounded-lg border px-2 py-2 text-xs font-medium transition-colors",
                                    active
                                        ? "border-primary/30 bg-primary/10 text-primary"
                                        : "bg-background text-muted-foreground hover:border-primary/20 hover:text-foreground"
                                )}
                            >
                                {option.label}
                            </button>
                        )
                    })}
                </div>
            </div>

            <div className="rounded-xl border bg-muted/40 p-3">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold">
                    <ShieldCheck className="size-4 text-primary" aria-hidden />
                    Approved listings only
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Every item is reviewed by an admin before it appears here.
                </p>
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
    filters,
}: {
    items: EquipmentListing[]
    error: string | null
    filters: EquipmentFilters
}) {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const currentQuery = searchParams.toString()

    const [query, setQuery] = React.useState(filters.q)
    const [category, setCategory] = React.useState(filters.category)
    const [rentalType, setRentalType] = React.useState(filters.rentalType)
    const [availability, setAvailability] = React.useState(filters.availability)
    const [sort, setSort] = React.useState(filters.sort)
    const [filtersOpen, setFiltersOpen] = React.useState(false)
    const { data: session } = authClient.useSession()

    const role = (session?.user as { role?: string } | null | undefined)?.role

    const canBook = role === "customer"
    const { isFavorite, pendingId, toggleFavorite } = useFavoriteIds(canBook)

    // Guests return to the exact rent page after login. Other roles only
    // see the listing details.
    function rentHrefFor(item: EquipmentListing) {
        const detailPath = `/equipment/${encodeURIComponent(item.id)}`
        const rentPath = `${detailPath}/rent`
        if (!session?.user) {
            return `/login?next=${encodeURIComponent(rentPath)}`
        }
        return canBook ? rentPath : detailPath
    }

    // Detail pages are private; guests sign in first and come straight back.
    function detailHrefFor(item: EquipmentListing) {
        const detailPath = `/equipment/${encodeURIComponent(item.id)}`
        if (!session?.user) {
            return `/login?next=${encodeURIComponent(detailPath)}`
        }
        return detailPath
    }

    // URL is the source of truth. Server re-fetches from the API with these params.
    React.useEffect(() => {
        const next = equipmentParamsFromFilters({
            q: query,
            category,
            rentalType,
            status: "all",
            availability,
            sort,
        })
        const current = allowedEquipmentParams(
            new URLSearchParams(currentQuery)
        ).toString()
        if (next.toString() === current) return

        const timer = window.setTimeout(() => {
            const suffix = next.toString()
            router.replace(suffix ? `${pathname}?${suffix}` : pathname, {
                scroll: false,
            })
        }, 250)

        return () => window.clearTimeout(timer)
    }, [query, category, rentalType, availability, sort, pathname, router, currentQuery])

    const hasFilters =
        query.trim() !== "" ||
        category !== "all" ||
        rentalType !== "all" ||
        availability !== "all"

    function clearFilters() {
        setQuery("")
        setCategory("all")
        setRentalType("all")
        setAvailability("all")
    }

    const emptyMessage = error
        ? "We couldn't reach the equipment service. Please try again shortly."
        : hasFilters
          ? "Try a different search or clear your filters."
          : "Listings will appear here once owners publish equipment."

    return (
        <div
            id="equipment-listings"
            className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-12 pb-20 sm:px-6 lg:px-8 lg:pt-14"
        >
            <div className="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
                <aside className="hidden lg:block">
                    <div className="sticky top-24 rounded-2xl border bg-card p-5 shadow-xs">
                        <FilterPanel
                            query={query}
                            category={category}
                            rentalType={rentalType}
                            availability={availability}
                            hasFilters={hasFilters}
                            onQueryChange={setQuery}
                            onCategoryChange={setCategory}
                            onRentalTypeChange={setRentalType}
                            onAvailabilityChange={setAvailability}
                            onClear={clearFilters}
                        />
                    </div>
                </aside>

                <div className="min-w-0">
                    {error ? (
                        <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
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

                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                                Available equipment
                            </h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Showing{" "}
                                <span className="font-semibold text-foreground tabular-nums">
                                    {items.length}
                                </span>{" "}
                                verified {items.length === 1 ? "listing" : "listings"}
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
                                <SheetTrigger
                                    render={
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="h-9 lg:hidden"
                                        />
                                    }
                                >
                                    <SlidersHorizontal aria-hidden />
                                    Filters
                                    {hasFilters ? (
                                        <span className="ml-0.5 rounded-full bg-primary px-1.5 text-[10px] leading-4 font-semibold text-primary-foreground">
                                            !
                                        </span>
                                    ) : null}
                                </SheetTrigger>
                                <SheetContent
                                    side="left"
                                    className="w-[min(22rem,92vw)] gap-0 p-0"
                                >
                                    <SheetHeader className="border-b p-5">
                                        <SheetTitle>Filter equipment</SheetTitle>
                                        <SheetDescription>
                                            Narrow down the catalog.
                                        </SheetDescription>
                                    </SheetHeader>
                                    <div className="flex-1 overflow-y-auto p-5">
                                        <FilterPanel
                                            query={query}
                                            category={category}
                                            rentalType={rentalType}
                                            availability={availability}
                                            hasFilters={hasFilters}
                                            onQueryChange={setQuery}
                                            onCategoryChange={setCategory}
                                            onRentalTypeChange={setRentalType}
                                            onAvailabilityChange={setAvailability}
                                            onClear={clearFilters}
                                        />
                                    </div>
                                    <SheetFooter className="border-t">
                                        <SheetClose
                                            render={<Button className="w-full" />}
                                        >
                                            Show {items.length}{" "}
                                            {items.length === 1 ? "listing" : "listings"}
                                        </SheetClose>
                                    </SheetFooter>
                                </SheetContent>
                            </Sheet>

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
                                            <SelectItem
                                                key={option.value}
                                                value={option.value}
                                            >
                                                {option.label}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {hasFilters ? (
                        <div className="mt-5 flex flex-wrap items-center gap-2">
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
                            {availability !== "all" ? (
                                <FilterChip
                                    label="Available now"
                                    onRemove={() => setAvailability("all")}
                                />
                            ) : null}
                            <Button
                                variant="link"
                                size="xs"
                                onClick={clearFilters}
                                className="text-muted-foreground"
                            >
                                Clear all
                            </Button>
                        </div>
                    ) : null}

                {items.length === 0 ? (
                    <div className="mt-6 rounded-3xl border border-dashed bg-muted/20 py-16 text-center">
                        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/10">
                            <Search className="size-6" aria-hidden />
                        </span>
                        <p className="mt-4 text-base font-semibold">No equipment found</p>
                        <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
                            {emptyMessage}
                        </p>
                        {hasFilters ? (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={clearFilters}
                                className="mt-5"
                            >
                                <RotateCcw aria-hidden />
                                Clear filters
                            </Button>
                        ) : null}
                    </div>
                ) : (
                    <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {items.map((item) => {
                        const condition = (item.condition ?? "").toLowerCase()
                        const initials = String(item.brand || item.name || "RE")
                            .slice(0, 2)
                            .toUpperCase()
                        const rentalLabel =
                            rentalLabels[item.rentalType] ?? item.rentalType ?? "Daily"
                        const favorited = isFavorite(item.id)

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

                                    <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3">
                                        <span className="inline-flex max-w-full items-center gap-1.5 truncate rounded-full border border-white/20 bg-background/90 px-2.5 py-1 text-[11px] font-medium shadow-sm backdrop-blur-md">
                                            <span
                                                className="size-1.5 shrink-0 rounded-full bg-primary"
                                                aria-hidden
                                            />
                                            <span className="truncate">{item.category}</span>
                                        </span>
                                        {canBook ? (
                                            <button
                                                type="button"
                                                aria-label={
                                                    favorited
                                                        ? `Remove ${item.name} from favorites`
                                                        : `Add ${item.name} to favorites`
                                                }
                                                aria-pressed={favorited}
                                                disabled={pendingId === item.id}
                                                onClick={() =>
                                                    void toggleFavorite(item.id)
                                                }
                                                className={cn(
                                                    "grid size-9 shrink-0 place-items-center rounded-full border border-white/30 bg-background/90 shadow-sm backdrop-blur-md transition-colors hover:bg-background disabled:opacity-60",
                                                    favorited
                                                        ? "text-rose-500"
                                                        : "text-muted-foreground hover:text-rose-500"
                                                )}
                                            >
                                                <Heart
                                                    className={cn(
                                                        "size-4",
                                                        favorited && "fill-current",
                                                        pendingId === item.id &&
                                                            "animate-pulse"
                                                    )}
                                                    aria-hidden
                                                />
                                            </button>
                                        ) : null}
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
                                                    href={detailHrefFor(item)}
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
                                        {(() => {
                                            const total = Number(item.quantity) || 0
                                            const available =
                                                item.availableQuantity === undefined
                                                    ? total
                                                    : Number(item.availableQuantity) || 0
                                            return (
                                                <>
                                                    <span
                                                        className={cn(
                                                            "inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium",
                                                            available > 0
                                                                ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                                                                : "bg-rose-500/10 text-rose-700 dark:text-rose-300"
                                                        )}
                                                    >
                                                        <CheckCircle2
                                                            className="size-3"
                                                            aria-hidden
                                                        />
                                                        {available > 0
                                                            ? "Available"
                                                            : "Unavailable"}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1 rounded-md border bg-background px-2 py-1 text-[11px] text-muted-foreground tabular-nums">
                                                        <Package
                                                            className="size-3"
                                                            aria-hidden
                                                        />
                                                        {available}/{total} units
                                                    </span>
                                                </>
                                            )
                                        })()}
                                        {condition ? (
                                            <span className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-2 py-1 text-[11px] font-medium capitalize text-primary">
                                                {condition}
                                            </span>
                                        ) : null}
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
                                                    href={rentHrefFor(item)}
                                                    className={buttonVariants({
                                                        size: "sm",
                                                        className: "h-9 shrink-0 px-3 shadow-sm",
                                                    })}
                                                >
                                                    {canBook || !session?.user
                                                        ? "Rent now"
                                                        : "View details"}
                                                    <ArrowUpRight aria-hidden />
                                                </Link>
                                            </div>
                                        </div>

                                        <Link
                                            href={detailHrefFor(item)}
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
            </div>
        </div>
    )
}
