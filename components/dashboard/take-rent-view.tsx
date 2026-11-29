"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import * as React from "react"
import {
    AlertCircle,
    ArrowRight,
    CalendarCheck,
    CheckCircle2,
    Info,
    MapPin,
    Package,
    ShieldCheck,
} from "lucide-react"
import { toast } from "sonner"

import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { createBooking } from "@/lib/booking-api"
import { formatBdt } from "@/lib/format-price"
import type { EquipmentListing } from "@/lib/types/equipment"

import { PageHeader, StatusBadge } from "./dashboard-ui"

const fieldClass =
    "h-10 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"

export function TakeRentView() {
    const router = useRouter()
    const [items, setItems] = React.useState<EquipmentListing[]>([])
    const [equipmentId, setEquipmentId] = React.useState("")
    const [loading, setLoading] = React.useState(true)
    const [error, setError] = React.useState<string | null>(null)
    const [pending, setPending] = React.useState(false)

    React.useEffect(() => {
        let active = true
        fetch("/api/equipments", { cache: "no-store" })
            .then(async (response) => {
                if (!response.ok) throw new Error("Could not load equipment.")
                return (await response.json()) as { items?: EquipmentListing[] }
            })
            .then((data) => {
                if (!active) return
                const rows = Array.isArray(data.items) ? data.items : []
                setItems(rows)
                setEquipmentId(rows[0]?.id ?? "")
            })
            .catch(() => {
                if (active) setError("Could not load approved equipment.")
            })
            .finally(() => {
                if (active) setLoading(false)
            })
        return () => {
            active = false
        }
    }, [])

    const selected = items.find((item) => item.id === equipmentId) ?? items[0]
    const price = Number(selected?.price) || 0
    const serviceFee = Math.round(price * 0.05)

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError(null)

        if (!selected) {
            setError("No approved equipment is available right now.")
            return
        }

        setPending(true)
        const result = await createBooking(selected.id)
        setPending(false)

        if ("error" in result) {
            setError(result.error)
            toast.error(result.error)
            return
        }

        toast.success("Booking created. Complete payment to confirm it.")
        router.push(`/dashboard/rentals?booking=${result.id}`)
        router.refresh()
    }

    return (
        <div className="space-y-6">
            <PageHeader
                eyebrow="Customer workspace"
                title="Take a rental"
                description="Choose approved equipment and create a booking. Payment confirms the request."
            >
                <StatusBadge value="pending" />
            </PageHeader>

            <div className="grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Card>
                        <CardHeader className="border-b pb-4">
                            <div className="flex items-center gap-3">
                                <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
                                    <CalendarCheck className="size-4" aria-hidden />
                                </span>
                                <div>
                                    <CardTitle>Choose equipment</CardTitle>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Only admin-approved listings are shown.
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-5">
                            <div className="space-y-2">
                                <Label htmlFor="equipment">Equipment</Label>
                                <select
                                    id="equipment"
                                    value={equipmentId}
                                    onChange={(event) => {
                                        setEquipmentId(event.target.value)
                                        setError(null)
                                    }}
                                    className={fieldClass}
                                    disabled={loading || items.length === 0}
                                    required
                                >
                                    {loading ? (
                                        <option>Loading approved equipment...</option>
                                    ) : items.length === 0 ? (
                                        <option>No equipment available</option>
                                    ) : (
                                        items.map((item) => (
                                            <option key={item.id} value={item.id}>
                                                {item.name} · {formatBdt(item.price)}
                                            </option>
                                        ))
                                    )}
                                </select>
                            </div>

                            {selected ? (
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border bg-muted/30 p-4 text-sm">
                                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                                        <MapPin className="size-3.5 text-primary" aria-hidden />
                                        {selected.location || "Location not set"}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                                        <Package className="size-3.5 text-primary" aria-hidden />
                                        {Number(selected.quantity) || 0} units available
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                                        <ShieldCheck className="size-3.5 text-primary" aria-hidden />
                                        {selected.ownerName || "Verified owner"}
                                    </span>
                                </div>
                            ) : null}
                        </CardContent>
                    </Card>

                    {error ? (
                        <p className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                            <AlertCircle className="size-4 shrink-0" aria-hidden />
                            {error}
                        </p>
                    ) : null}

                    <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => router.push("/dashboard")}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={pending} className="min-w-48">
                            {pending ? "Creating booking..." : "Create booking"}
                            {!pending ? <ArrowRight aria-hidden /> : null}
                        </Button>
                    </div>
                </form>

                <div className="space-y-4">
                    <Card>
                        <CardHeader className="border-b pb-4">
                            <CardTitle className="text-base">Price summary</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-5">
                            <div className="flex items-center justify-between text-sm text-muted-foreground">
                                <span>1 day rental</span>
                                <span className="tabular-nums">
                                    {formatBdt(price)}
                                </span>
                            </div>
                            <div className="mt-2 flex items-center justify-between text-sm text-muted-foreground">
                                <span>Service fee (5%)</span>
                                <span className="tabular-nums">
                                    {formatBdt(serviceFee)}
                                </span>
                            </div>
                            <div className="mt-3 flex items-end justify-between border-t pt-3">
                                <span className="text-sm font-medium">Total</span>
                                <span className="text-2xl font-bold tracking-tight text-primary tabular-nums">
                                    {formatBdt(price + serviceFee)}
                                </span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="space-y-3 pt-5 text-sm">
                            <p className="inline-flex items-center gap-2 font-medium">
                                <CheckCircle2 className="size-4 text-primary" aria-hidden />
                                How it works
                            </p>
                            <p className="flex gap-2 text-muted-foreground">
                                <span className="font-semibold text-foreground">01</span>
                                Create the booking from approved equipment.
                            </p>
                            <p className="flex gap-2 text-muted-foreground">
                                <span className="font-semibold text-foreground">02</span>
                                Complete the secure payment to confirm it.
                            </p>
                            <p className="flex gap-2 text-muted-foreground">
                                <span className="font-semibold text-foreground">03</span>
                                The owner prepares the equipment for you.
                            </p>
                            <Link
                                href="/equipment"
                                className={buttonVariants({
                                    variant: "ghost",
                                    size: "sm",
                                    className: "w-full",
                                })}
                            >
                                Browse all equipment
                                <Info aria-hidden />
                            </Link>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
