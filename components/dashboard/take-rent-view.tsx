"use client"

import Link from "next/link"
import * as React from "react"
import {
    ArrowRight,
    CalendarCheck,
    Info,
    MapPin,
    ShieldCheck,
} from "lucide-react"
import { toast } from "sonner"

import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { currency, equipment as seedEquipment } from "@/lib/dashboard-data"

import { PageHeader, StatusBadge } from "./dashboard-ui"

const fieldClass =
    "h-9 w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"

const bookableEquipment = seedEquipment.filter(
    (item) => item.status === "approved"
)

export function TakeRentView() {
    const [form, setForm] = React.useState({
        equipmentId: bookableEquipment[0]?.id ?? "",
        startDate: "",
        endDate: "",
        quantity: "1",
        location: "",
    })

    const selected =
        bookableEquipment.find((item) => item.id === form.equipmentId) ??
        bookableEquipment[0]

    const days = React.useMemo(() => {
        if (!form.startDate || !form.endDate) return 0
        const start = new Date(form.startDate).getTime()
        const end = new Date(form.endDate).getTime()
        const diff = Math.ceil((end - start) / 86_400_000)
        return diff > 0 ? diff : 0
    }, [form.endDate, form.startDate])

    const quantity = Math.max(Number(form.quantity) || 1, 1)
    const subtotal = selected ? selected.price * Math.max(days, 1) * quantity : 0
    const serviceFee = Math.round(subtotal * 0.05)
    const total = subtotal + serviceFee

    function update(field: keyof typeof form, value: string) {
        setForm((current) => ({ ...current, [field]: value }))
    }

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()

        if (!form.startDate || !form.endDate || days === 0) {
            toast.error("Choose a valid start and end date first.")
            return
        }
        if (!form.location.trim()) {
            toast.error("Add a drop-off location for the equipment.")
            return
        }

        toast.success(
            `Rental request for ${selected?.name ?? "equipment"} sent. Status: pending.`
        )
    }

    return (
        <div className="space-y-6">
            <PageHeader
                eyebrow="Customer workspace"
                title="Take a rental"
                description="Pick your gear, set the dates and send a booking request. The owner confirms it before payment."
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
                                    <CardTitle>Rental details</CardTitle>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Tell us what you need and when.
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="grid gap-4 pt-5 sm:grid-cols-2">
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="equipment">Equipment</Label>
                                <select
                                    id="equipment"
                                    value={form.equipmentId}
                                    onChange={(event) =>
                                        update("equipmentId", event.target.value)
                                    }
                                    className={fieldClass}
                                >
                                    {bookableEquipment.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name} · {currency(item.price)}/{item.rentalType}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="start-date">Start date</Label>
                                <Input
                                    id="start-date"
                                    type="date"
                                    value={form.startDate}
                                    onChange={(event) =>
                                        update("startDate", event.target.value)
                                    }
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="end-date">End date</Label>
                                <Input
                                    id="end-date"
                                    type="date"
                                    value={form.endDate}
                                    onChange={(event) =>
                                        update("endDate", event.target.value)
                                    }
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="quantity">Quantity</Label>
                                <Input
                                    id="quantity"
                                    type="number"
                                    min="1"
                                    max={selected?.quantity ?? 1}
                                    value={form.quantity}
                                    onChange={(event) =>
                                        update("quantity", event.target.value)
                                    }
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="location">Drop-off location</Label>
                                <div className="relative">
                                    <MapPin
                                        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                                        aria-hidden
                                    />
                                    <Input
                                        id="location"
                                        value={form.location}
                                        onChange={(event) =>
                                            update("location", event.target.value)
                                        }
                                        placeholder="e.g. Dhaka, Gulshan"
                                        className="pl-9"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Button type="submit" size="lg" className="w-full">
                        Request rental
                        <ArrowRight aria-hidden />
                    </Button>
                </form>

                <div className="space-y-4">
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle>Rental summary</CardTitle>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Estimated from the details above.
                            </p>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-muted-foreground">Equipment</span>
                                <span className="truncate font-medium">
                                    {selected?.name ?? "—"}
                                </span>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-muted-foreground">Daily rate</span>
                                <span className="font-medium">
                                    {currency(selected?.price ?? 0)}
                                </span>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-muted-foreground">Duration</span>
                                <span className="font-medium">
                                    {days > 0 ? `${days} day${days > 1 ? "s" : ""}` : "—"}
                                </span>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-muted-foreground">Quantity</span>
                                <span className="font-medium">{quantity}</span>
                            </div>
                            <div className="border-t pt-3">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-muted-foreground">Subtotal</span>
                                    <span>{currency(subtotal)}</span>
                                </div>
                                <div className="mt-2 flex items-center justify-between gap-3 text-muted-foreground">
                                    <span>Service fee (5%)</span>
                                    <span>{currency(serviceFee)}</span>
                                </div>
                                <div className="mt-3 flex items-center justify-between gap-3 text-base font-semibold">
                                    <span>Total estimate</span>
                                    <span>{currency(total)}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle>How it works</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm text-muted-foreground">
                            <p className="flex gap-2">
                                <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                                Choose equipment and dates, then send your request.
                            </p>
                            <p className="flex gap-2">
                                <CalendarCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                                The owner reviews and confirms availability.
                            </p>
                            <p className="flex gap-2">
                                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                                Pay securely after confirmation, then pick up or get delivery.
                            </p>
                        </CardContent>
                    </Card>

                    <Link
                        href="/equipment"
                        className={buttonVariants({
                            variant: "outline",
                            className: "w-full",
                        })}
                    >
                        Browse all equipment
                    </Link>
                </div>
            </div>
        </div>
    )
}
