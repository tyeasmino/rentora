"use client"

import Link from "next/link"
import * as React from "react"
import { Heart, MapPin, Package, Trash2 } from "lucide-react"
import { toast } from "sonner"

import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getFavoriteEquipment, removeFavorite } from "@/lib/favorites-api"
import { formatBdt } from "@/lib/format-price"
import type { EquipmentListing } from "@/lib/types/equipment"

import { FilterTabs, PageHeader, SearchInput } from "./dashboard-ui"

const fallbackImage = "/images/hero-equipment.jpg"

const rentalLabels: Record<string, string> = {
    daily: "Daily",
    weekly: "Weekly",
    monthly: "Monthly",
}

export function FavoritesView() {
    const [items, setItems] = React.useState<EquipmentListing[]>([])
    const [tab, setTab] = React.useState("all")
    const [query, setQuery] = React.useState("")
    const [loading, setLoading] = React.useState(true)
    const [error, setError] = React.useState<string | null>(null)
    const [reloadKey, setReloadKey] = React.useState(0)
    const [removingId, setRemovingId] = React.useState<string | null>(null)

    React.useEffect(() => {
        const controller = new AbortController()

        getFavoriteEquipment(controller.signal)
            .then((rows) => {
                setItems(rows)
                setError(null)
            })
            .catch((caught: Error) => {
                if (controller.signal.aborted) return
                setError(caught.message)
                toast.error(caught.message)
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false)
            })

        return () => controller.abort()
    }, [reloadKey])

    const counts = React.useMemo(
        () => ({
            all: items.length,
            daily: items.filter((item) => item.rentalType === "daily").length,
            weekly: items.filter((item) => item.rentalType === "weekly").length,
            monthly: items.filter((item) => item.rentalType === "monthly").length,
        }),
        [items]
    )

    const visible = React.useMemo(
        () =>
            items.filter((item) => {
                const matchesTab =
                    tab === "all" ||
                    String(item.rentalType).toLowerCase() === tab
                const haystack = `${item.name} ${item.category} ${item.location} ${item.ownerName}`.toLowerCase()
                return matchesTab && haystack.includes(query.trim().toLowerCase())
            }),
        [items, query, tab]
    )

    function retry() {
        setLoading(true)
        setReloadKey((current) => current + 1)
    }

    async function handleRemove(item: EquipmentListing) {
        if (removingId) return
        setRemovingId(item.id)

        try {
            await removeFavorite(item.id)
            setItems((current) =>
                current.filter((entry) => entry.id !== item.id)
            )
            toast.success(`"${item.name}" removed from favorites.`)
        } catch (caught) {
            toast.error(
                caught instanceof Error
                    ? caught.message
                    : "Could not remove this favorite."
            )
        } finally {
            setRemovingId(null)
        }
    }

    return (
        <div className="space-y-6">
            <PageHeader
                eyebrow="Customer workspace"
                title="Favorites"
                description="Your shortlisted equipment, ready when you are."
            />

            <Card className="overflow-hidden">
                <CardContent className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <FilterTabs
                        value={tab}
                        onChange={setTab}
                        tabs={[
                            { value: "all", label: "All", count: counts.all },
                            {
                                value: "daily",
                                label: "Daily",
                                count: counts.daily,
                            },
                            {
                                value: "weekly",
                                label: "Weekly",
                                count: counts.weekly,
                            },
                            {
                                value: "monthly",
                                label: "Monthly",
                                count: counts.monthly,
                            },
                        ]}
                    />
                    <SearchInput
                        value={query}
                        onChange={setQuery}
                        placeholder="Search favorites..."
                    />
                </CardContent>
            </Card>

            {loading ? (
                <Card>
                    <CardContent className="py-16 text-center text-sm text-muted-foreground">
                        Loading your favorites...
                    </CardContent>
                </Card>
            ) : error ? (
                <Card>
                    <CardContent className="flex flex-col items-center gap-3 py-16 text-center">
                        <span className="grid size-12 place-items-center rounded-xl bg-destructive/10 text-destructive">
                            <Heart className="size-5" aria-hidden />
                        </span>
                        <p className="font-medium">Could not load favorites</p>
                        <p className="max-w-sm text-sm text-muted-foreground">
                            {error}
                        </p>
                        <Button variant="outline" onClick={retry} className="mt-2">
                            Try again
                        </Button>
                    </CardContent>
                </Card>
            ) : visible.length === 0 ? (
                <Card>
                    <CardContent className="flex flex-col items-center gap-3 py-16 text-center">
                        <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                            <Heart className="size-5" aria-hidden />
                        </span>
                        <p className="font-medium">
                            {items.length === 0
                                ? "No favorites yet"
                                : "No favorites match"}
                        </p>
                        <p className="max-w-sm text-sm text-muted-foreground">
                            {items.length === 0
                                ? "Browse the catalog and tap the heart on any listing to save it here."
                                : "Try another search or rental filter, or browse the catalog to save something new."}
                        </p>
                        <Link
                            href="/equipment"
                            className={buttonVariants({ className: "mt-2" })}
                        >
                            Browse equipment
                        </Link>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {visible.map((item) => {
                        const rentalLabel =
                            rentalLabels[item.rentalType] ??
                            item.rentalType ??
                            "Daily"

                        return (
                            <Card
                                key={item.id}
                                className="group flex flex-col overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-md"
                            >
                                <div className="relative aspect-16/10 shrink-0 overflow-hidden bg-muted">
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
                                    <span className="absolute top-3 left-3 inline-flex max-w-[70%] items-center gap-1.5 truncate rounded-full border border-white/20 bg-background/90 px-2.5 py-1 text-[11px] font-medium shadow-sm backdrop-blur-md">
                                        <span
                                            className="size-1.5 shrink-0 rounded-full bg-primary"
                                            aria-hidden
                                        />
                                        <span className="truncate">
                                            {item.category || "Equipment"}
                                        </span>
                                    </span>
                                    <span className="absolute right-3 bottom-3 rounded-lg border border-white/20 bg-background/90 px-2 py-1 text-[10px] font-semibold tracking-wide uppercase backdrop-blur-md">
                                        {rentalLabel}
                                    </span>
                                </div>
                                <CardContent className="flex flex-1 flex-col pt-4">
                                    <div className="min-w-0">
                                        <h2 className="truncate font-semibold">
                                            <Link
                                                href={`/equipment/${encodeURIComponent(item.id)}`}
                                                className="transition-colors hover:text-primary"
                                            >
                                                {item.name}
                                            </Link>
                                        </h2>
                                        <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                                            <MapPin className="size-3" aria-hidden />
                                            {item.location || "Location not set"}
                                        </p>
                                    </div>

                                    <div className="mt-4 flex items-end justify-between gap-2">
                                        <div>
                                            <p className="text-xl font-semibold tabular-nums">
                                                {formatBdt(item.price)}
                                            </p>
                                            <p className="text-xs text-muted-foreground capitalize">
                                                per {rentalLabel.toLowerCase()}
                                            </p>
                                        </div>
                                        <span className="inline-flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
                                            <Package className="size-3" aria-hidden />
                                            {Number(item.quantity) || 0} units
                                        </span>
                                    </div>

                                    <p className="mt-2 truncate text-xs text-muted-foreground">
                                        by {item.ownerName || "Rentora owner"}
                                    </p>

                                    <div className="mt-4 flex items-center gap-2">
                                        <Link
                                            href={`/equipment/${encodeURIComponent(item.id)}`}
                                            className={buttonVariants({
                                                size: "sm",
                                                className: "flex-1",
                                            })}
                                        >
                                            View details
                                        </Link>
                                        <Button
                                            size="icon-sm"
                                            variant="ghost"
                                            aria-label={`Remove ${item.name} from favorites`}
                                            disabled={removingId === item.id}
                                            onClick={() => void handleRemove(item)}
                                        >
                                            <Trash2 aria-hidden />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            )}

            {!loading && !error ? (
                <p className="text-center text-xs text-muted-foreground">
                    Showing {visible.length} of {items.length} saved{" "}
                    {items.length === 1 ? "listing" : "listings"} · live from
                    your account
                </p>
            ) : null}
        </div>
    )
}
