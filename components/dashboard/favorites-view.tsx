"use client"

import Link from "next/link"
import * as React from "react"
import {
    Boxes,
    Camera,
    Heart,
    MapPin,
    Music2,
    Star,
    Trash2,
    Truck,
    type LucideIcon,
} from "lucide-react"
import { toast } from "sonner"

import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
    currency,
    favorites,
    type Favorite,
} from "@/lib/dashboard-data"

import { FilterTabs, PageHeader, SearchInput, ToneTile } from "./dashboard-ui"

const categoryIcon: Record<string, LucideIcon> = {
    Photography: Camera,
    Vehicles: Truck,
    Events: Music2,
    Construction: Boxes,
}

export function FavoritesView() {
    const [tab, setTab] = React.useState("all")
    const [query, setQuery] = React.useState("")
    const [removed, setRemoved] = React.useState<string[]>([])

    const visible = React.useMemo(
        () =>
            favorites.filter((item) => {
                if (removed.includes(item.id)) return false
                const matchesTab = tab === "all" || item.rentalType === tab
                const haystack = `${item.name} ${item.category} ${item.location} ${item.owner}`.toLowerCase()
                return matchesTab && haystack.includes(query.trim().toLowerCase())
            }),
        [query, removed, tab]
    )

    const cards: Favorite[] = visible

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
                            { value: "all", label: "All", count: favorites.length },
                            { value: "daily", label: "Daily" },
                            { value: "weekly", label: "Weekly" },
                            { value: "monthly", label: "Monthly" },
                        ]}
                    />
                    <SearchInput
                        value={query}
                        onChange={setQuery}
                        placeholder="Search favorites..."
                    />
                </CardContent>
            </Card>

            {cards.length === 0 ? (
                <Card>
                    <CardContent className="flex flex-col items-center gap-3 py-16 text-center">
                        <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                            <Heart className="size-5" aria-hidden />
                        </span>
                        <p className="font-medium">No favorites match</p>
                        <p className="max-w-sm text-sm text-muted-foreground">
                            Try another search, or browse the catalog to save
                            something new.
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
                    {cards.map((item) => {
                        const Icon = categoryIcon[item.category] ?? Boxes
                        return (
                            <Card
                                key={item.id}
                                className="group overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-md"
                            >
                                <ToneTile
                                    tone={item.tone}
                                    icon={Icon}
                                    label={item.category}
                                    className="h-36"
                                />
                                <CardContent className="pt-4">
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="min-w-0">
                                            <h2 className="truncate font-semibold">
                                                {item.name}
                                            </h2>
                                            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                                                <MapPin
                                                    className="size-3"
                                                    aria-hidden
                                                />
                                                {item.location}
                                            </p>
                                        </div>
                                        <span className="flex shrink-0 items-center gap-1 text-xs font-medium">
                                            <Star
                                                className="size-3 fill-amber-400 text-amber-400"
                                                aria-hidden
                                            />
                                            {item.rating}
                                        </span>
                                    </div>

                                    <div className="mt-4 flex items-end justify-between gap-2">
                                        <div>
                                            <p className="text-xl font-semibold tabular-nums">
                                                {currency(item.price)}
                                            </p>
                                            <p className="text-xs text-muted-foreground capitalize">
                                                per {item.rentalType}
                                            </p>
                                        </div>
                                        <span className="truncate text-xs text-muted-foreground">
                                            by {item.owner}
                                        </span>
                                    </div>

                                    <div className="mt-4 flex items-center gap-2">
                                        <Link
                                            href="/equipment"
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
                                            onClick={() => {
                                                setRemoved((current) => [
                                                    ...current,
                                                    item.id,
                                                ])
                                                toast.success(
                                                    `${item.name} removed from favorites`
                                                )
                                            }}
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

            <p className="text-center text-xs text-muted-foreground">
                Showing {cards.length} of {favorites.length} demo favorites ·
                changes are local until the API is connected.
            </p>
        </div>
    )
}
