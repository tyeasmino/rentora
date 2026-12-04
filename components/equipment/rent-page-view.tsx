"use client"

import * as React from "react"
import Link from "next/link"
import {
    AlertCircle,
    ArrowLeft,
    ArrowRight,
    BadgeCheck,
    CalendarDays,
    Check,
    ClipboardList,
    Clock3,
    MapPin,
    Minus,
    Package,
    Plus,
    ShieldCheck,
    UserRound,
    Wallet,
} from "lucide-react"
import {
    differenceInCalendarDays,
    format,
    parseISO,
    startOfDay,
} from "date-fns"
import type { DateRange } from "react-day-picker"
import { toast } from "sonner"

import { EquipmentDetailImage } from "@/components/equipment/equipment-detail-image"
import { Button, buttonVariants } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Textarea } from "@/components/ui/textarea"
import { createRentApplication } from "@/lib/actions/bookings"
import { getEquipmentAvailability } from "@/lib/availability-api"
import { formatBdt } from "@/lib/format-price"
import type { EquipmentListing } from "@/lib/types/equipment"
import { cn } from "@/lib/utils"

const fieldClass =
    "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"

function formatDate(value?: Date) {
    if (!value || Number.isNaN(value.getTime())) return "—"
    return format(value, "dd MMM yyyy")
}

function RentSection({
    index,
    title,
    hint,
    children,
}: {
    index: string
    title: string
    hint?: string
    children: React.ReactNode
}) {
    return (
        <section className="rounded-2xl border bg-card p-5 shadow-xs sm:p-6">
            <div className="flex flex-wrap items-center gap-3">
                <span className="grid size-7 place-items-center rounded-lg bg-primary/10 text-[11px] font-bold text-primary">
                    {index}
                </span>
                <h2 className="text-base font-semibold tracking-tight">{title}</h2>
                {hint ? (
                    <span className="text-xs text-muted-foreground">{hint}</span>
                ) : null}
            </div>
            <div className="mt-5">{children}</div>
        </section>
    )
}

/** Dedicated rental page: product context on the left, live booking summary on the right. */
export function RentPageView({
    item,
    actor,
    today,
}: {
    item: EquipmentListing
    actor: { name: string; email: string }
    today: string
}) {
    const totalUnits = Math.max(0, Number(item.quantity) || 0)
    const [availability, setAvailability] = React.useState({
        total: totalUnits,
        reserved: 0,
        available: totalUnits,
    })
    const available = availability.available
    const maxQuantity = Math.max(1, available)
    const soldOut = available < 1

    const todayDate = React.useMemo(() => startOfDay(parseISO(today)), [today])
    const [range, setRange] = React.useState<DateRange>({
        from: todayDate,
        to: todayDate,
    })
    const [dateOpen, setDateOpen] = React.useState(false)
    const [quantity, setQuantity] = React.useState(1)
    const [contactNumber, setContactNumber] = React.useState("")
    const [deliveryAddress, setDeliveryAddress] = React.useState("")
    const [notes, setNotes] = React.useState("")
    const [error, setError] = React.useState<string | null>(null)
    const [pending, setPending] = React.useState(false)

    const days =
        range.from && range.to
            ? differenceInCalendarDays(range.to, range.from) + 1
            : 0
    const startDate = range.from ? format(range.from, "yyyy-MM-dd") : ""
    const endDate = range.to ? format(range.to, "yyyy-MM-dd") : ""

    React.useEffect(() => {
        let active = true
        if (!startDate || !endDate) return

        getEquipmentAvailability(item.id, startDate, endDate).then((next) => {
            if (!active || !next) return
            setAvailability(next)
            setQuantity((current) => Math.min(current, Math.max(1, next.available)))
        })

        return () => {
            active = false
        }
    }, [item.id, startDate, endDate])

    const rate = Number(item.price) || 0
    const subtotal = rate * days * quantity
    const serviceFee = Math.round(subtotal * 0.05)
    const total = subtotal + serviceFee

    const detailPath = `/equipment/${item.id}`
    const ownerName = item.ownerName || "Rentora owner"

    function changeQuantity(delta: number) {
        setQuantity((current) =>
            Math.min(maxQuantity, Math.max(1, current + delta))
        )
        setError(null)
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError(null)

        if (soldOut) {
            setError("This equipment is currently out of stock.")
            return
        }
        if (!startDate || !endDate || days < 1 || days > 365) {
            setError("Choose a valid start and end date (up to 365 days).")
            return
        }
        if (!contactNumber.trim() || !deliveryAddress.trim()) {
            setError("Add a contact number and delivery address.")
            return
        }

        setPending(true)
        const result = await createRentApplication({
            equipmentId: item.id,
            startDate,
            endDate,
            quantity,
            contactNumber: contactNumber.trim(),
            deliveryAddress: deliveryAddress.trim(),
            notes: notes.trim(),
        })

        if (result.error || !result.url) {
            const message =
                result.error ?? "Could not start the payment session."
            setError(message)
            toast.error(message)
            setPending(false)
            return
        }

        toast.success("Redirecting to secure Stripe checkout…")
        window.location.assign(result.url)
    }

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
                        <Link
                            href={detailPath}
                            className="max-w-44 truncate rounded-sm hover:text-foreground"
                        >
                            {item.name}
                        </Link>
                        <span aria-hidden>/</span>
                        <span className="font-medium text-foreground">Rent</span>
                    </nav>
                    <Link
                        href={detailPath}
                        className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <ArrowLeft className="size-3.5" aria-hidden />
                        <span className="hidden sm:inline">Back to details</span>
                    </Link>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 pt-9 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
                        {item.category || "Equipment"}
                    </span>
                    <span className="rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
                        Booking page
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                        <BadgeCheck className="size-3.5" aria-hidden />
                        Approved
                    </span>
                </div>

                <h1 className="mt-5 max-w-4xl text-3xl leading-[1.12] font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]">
                    Rent {item.name}
                </h1>
                <p className="mt-3 text-sm text-muted-foreground">
                    Choose your period and quantity — the total updates instantly.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                        <MapPin className="size-4 text-primary" aria-hidden />
                        {item.location || "Location not set"}
                    </span>
                    <span className="inline-flex items-center gap-2">
                        <Package className="size-4 text-primary" aria-hidden />
                        {available} units available
                    </span>
                    <span className="inline-flex items-center gap-2">
                        <UserRound className="size-4 text-primary" aria-hidden />
                        Listed by {ownerName}
                    </span>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="mt-8 grid gap-7 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-9 xl:grid-cols-[minmax(0,1fr)_25rem]"
                >
                    <div className="min-w-0 space-y-6">
                        <div className="flex flex-col gap-4 rounded-2xl border bg-card p-4 shadow-xs sm:flex-row sm:items-center">
                            <div className="relative aspect-16/10 w-full shrink-0 overflow-hidden rounded-xl border bg-muted sm:aspect-square sm:w-28">
                                <EquipmentDetailImage
                                    src={item.image}
                                    alt={item.name}
                                />
                            </div>
                            <div className="min-w-0">
                                <p className="text-[10px] font-semibold tracking-[0.14em] text-primary uppercase">
                                    Selected equipment
                                </p>
                                <p className="mt-1 truncate text-lg font-semibold tracking-tight">
                                    {item.name}
                                </p>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    {item.condition || "Good condition"} ·{" "}
                                    {formatBdt(rate)} per day
                                </p>
                                <Link
                                    href={detailPath}
                                    className={buttonVariants({
                                        variant: "ghost",
                                        size: "sm",
                                        className: "mt-2 -ml-3",
                                    })}
                                >
                                    View full details
                                    <ArrowRight aria-hidden />
                                </Link>
                            </div>
                        </div>

                        <RentSection
                            index="01"
                            title="Rental period"
                            hint="Choose any dates"
                        >
                            <div className="space-y-2">
                                <Label>
                                    <CalendarDays className="mr-1 inline size-3.5" aria-hidden />
                                    Start date → End date
                                </Label>
                                <Popover open={dateOpen} onOpenChange={setDateOpen}>
                                    <PopoverTrigger
                                        render={
                                            <Button
                                                variant="outline"
                                                className={cn(
                                                    fieldClass,
                                                    "flex h-auto min-h-10 items-center justify-between gap-3 py-2 font-normal"
                                                )}
                                            />
                                        }
                                        aria-label="Choose rental dates"
                                    >
                                        <span className="flex flex-wrap items-center gap-2 text-left">
                                            <span>
                                                {range.from
                                                    ? formatDate(range.from)
                                                    : "Start date"}
                                            </span>
                                            <span className="text-muted-foreground" aria-hidden>
                                                →
                                            </span>
                                            <span
                                                className={
                                                    range.to
                                                        ? undefined
                                                        : "text-muted-foreground"
                                                }
                                            >
                                                {range.to
                                                    ? formatDate(range.to)
                                                    : "End date"}
                                            </span>
                                        </span>
                                        <CalendarDays
                                            className="size-4 shrink-0 text-primary"
                                            aria-hidden
                                        />
                                    </PopoverTrigger>
                                    <PopoverContent
                                        align="start"
                                        className="w-auto p-0"
                                    >
                                        <Calendar
                                            mode="range"
                                            selected={range}
                                            onSelect={(next) => {
                                                setRange(next ?? { from: undefined })
                                                setError(null)
                                                if (next?.from && next.to) {
                                                    setDateOpen(false)
                                                }
                                            }}
                                            disabled={{ before: todayDate }}
                                            defaultMonth={range.from ?? todayDate}
                                            numberOfMonths={1}
                                        />
                                        <p className="border-t px-3 py-2 text-[11px] text-muted-foreground">
                                            Both selected days are included in the rental.
                                        </p>
                                    </PopoverContent>
                                </Popover>
                            </div>

                            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border bg-muted/25 px-4 py-3 text-sm">
                                <span className="inline-flex items-center gap-2 text-muted-foreground">
                                    <Clock3 className="size-4 text-primary" aria-hidden />
                                    {days} day(s) selected
                                </span>
                                <span className="text-xs text-muted-foreground">
                                    {days > 0 ? "Total updates automatically" : "Pick a start and end date"}
                                </span>
                            </div>
                        </RentSection>

                        <RentSection
                            index="02"
                            title="Quantity"
                            hint={`${available} free for these dates`}
                        >
                            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-muted/25 p-4">
                                <div>
                                    <p className="text-sm font-semibold">
                                        How many units?
                                    </p>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        {soldOut
                                            ? "No units are free for these dates"
                                            : `${available - quantity} unit(s) left for these dates after this booking`}
                                    </p>
                                    {availability.reserved > 0 ? (
                                        <p className="mt-1 text-[11px] text-amber-600 dark:text-amber-400">
                                            {availability.reserved} unit(s) already
                                            reserved for these dates
                                        </p>
                                    ) : null}
                                </div>
                                <div className="inline-flex items-center gap-1 rounded-xl border bg-background p-1 shadow-xs">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon-sm"
                                        aria-label="Decrease quantity"
                                        disabled={quantity <= 1}
                                        onClick={() => changeQuantity(-1)}
                                    >
                                        <Minus aria-hidden />
                                    </Button>
                                    <span className="w-10 text-center text-base font-semibold tabular-nums">
                                        {quantity}
                                    </span>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon-sm"
                                        aria-label="Increase quantity"
                                        disabled={quantity >= maxQuantity}
                                        onClick={() => changeQuantity(1)}
                                    >
                                        <Plus aria-hidden />
                                    </Button>
                                </div>
                            </div>
                        </RentSection>

                        <RentSection index="03" title="Delivery details">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="rent-contact">
                                        Contact number
                                    </Label>
                                    <Input
                                        id="rent-contact"
                                        type="tel"
                                        placeholder="+880 1XXX-XXXXXX"
                                        value={contactNumber}
                                        onChange={(event) => {
                                            setContactNumber(event.target.value)
                                            setError(null)
                                        }}
                                        className={fieldClass}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="rent-address">
                                        Delivery address
                                    </Label>
                                    <Input
                                        id="rent-address"
                                        placeholder="Where should it be delivered?"
                                        value={deliveryAddress}
                                        onChange={(event) => {
                                            setDeliveryAddress(event.target.value)
                                            setError(null)
                                        }}
                                        className={fieldClass}
                                        required
                                    />
                                </div>
                                <div className="space-y-2 sm:col-span-2">
                                    <Label htmlFor="rent-notes">
                                        Additional notes{" "}
                                        <span className="text-muted-foreground">
                                            (optional)
                                        </span>
                                    </Label>
                                    <Textarea
                                        id="rent-notes"
                                        rows={3}
                                        placeholder="Anything the owner should know..."
                                        value={notes}
                                        onChange={(event) => setNotes(event.target.value)}
                                        className="w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                                    />
                                </div>
                            </div>
                        </RentSection>

                        <RentSection index="04" title="Description & terms">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="rounded-xl border bg-muted/25 p-4">
                                    <p className="text-xs font-semibold text-muted-foreground uppercase">
                                        About
                                    </p>
                                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                        {item.description || "No description provided."}
                                    </p>
                                </div>
                                <div className="rounded-xl border bg-muted/25 p-4">
                                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase">
                                        <ClipboardList className="size-3.5 text-primary" aria-hidden />
                                        Terms
                                    </p>
                                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                        {item.terms || "Standard owner terms apply."}
                                    </p>
                                </div>
                            </div>
                        </RentSection>
                    </div>

                    <aside className="lg:sticky lg:top-24 lg:self-start">
                        <div className="rounded-2xl border bg-card p-5 shadow-xs">
                            <div className="flex items-center justify-between">
                                <h2 className="text-base font-semibold tracking-tight">
                                    Booking summary
                                </h2>
                                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-primary uppercase">
                                    Live
                                </span>
                            </div>

                            <div className="mt-5 space-y-3 text-sm">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="inline-flex items-center gap-2 text-muted-foreground">
                                        <CalendarDays className="size-4 text-primary" aria-hidden />
                                        Duration
                                    </span>
                                    <span className="max-w-40 text-right font-medium">
                                        {days} day(s)
                                        <span className="block text-[11px] font-normal text-muted-foreground">
                                            {formatDate(range.from)} → {formatDate(range.to)}
                                        </span>
                                    </span>
                                </div>
                                <div className="flex items-center justify-between gap-3">
                                    <span className="inline-flex items-center gap-2 text-muted-foreground">
                                        <Package className="size-4 text-primary" aria-hidden />
                                        Quantity
                                    </span>
                                    <span className="font-medium tabular-nums">
                                        {quantity} unit(s)
                                    </span>
                                </div>
                                <div className="flex items-center justify-between gap-3">
                                    <span className="inline-flex items-center gap-2 text-muted-foreground">
                                        <UserRound className="size-4 text-primary" aria-hidden />
                                        Booking as
                                    </span>
                                    <span className="max-w-36 truncate font-medium">
                                        {actor.email}
                                    </span>
                                </div>
                            </div>

                            <div className="mt-5 space-y-2.5 border-t pt-4 text-sm">
                                <div className="flex items-center justify-between gap-3 text-muted-foreground">
                                    <span>
                                        {formatBdt(rate)} × {days} day(s) × {quantity}
                                    </span>
                                    <span className="tabular-nums">
                                        {formatBdt(subtotal)}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between gap-3 text-muted-foreground">
                                    <span>Service fee (5%)</span>
                                    <span className="tabular-nums">
                                        {formatBdt(serviceFee)}
                                    </span>
                                </div>
                            </div>

                            <div className="mt-4 flex items-end justify-between rounded-xl bg-muted/40 p-4">
                                <span className="inline-flex items-center gap-2 text-sm font-medium">
                                    <Wallet className="size-4 text-primary" aria-hidden />
                                    Total
                                </span>
                                <span className="text-2xl font-bold tracking-tight text-primary tabular-nums">
                                    {formatBdt(total)}
                                </span>
                            </div>

                            {error ? (
                                <p className="mt-4 flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                                    <AlertCircle
                                        className="mt-0.5 size-4 shrink-0"
                                        aria-hidden
                                    />
                                    {error}
                                </p>
                            ) : null}

                            <Button
                                type="submit"
                                size="lg"
                                disabled={pending || soldOut}
                                className="mt-5 h-11 w-full shadow-sm"
                            >
                                {pending
                                    ? "Opening Stripe..."
                                    : soldOut
                                      ? "Currently unavailable"
                                      : "Continue to payment"}
                                {!pending && !soldOut ? (
                                    <ArrowRight aria-hidden />
                                ) : null}
                            </Button>

                            <p className="mt-3 flex items-start justify-center gap-1.5 text-center text-[11px] leading-4 text-muted-foreground">
                                <ShieldCheck
                                    className="mt-0.5 size-3.5 shrink-0 text-primary"
                                    aria-hidden
                                />
                                Booking is saved first. Complete payment on the next step
                                to confirm it.
                            </p>

                            <div className="mt-5 space-y-2 border-t pt-4 text-xs text-muted-foreground">
                                <p className="inline-flex items-center gap-2">
                                    <Check className="size-3.5 text-primary" aria-hidden />
                                    Admin-approved equipment
                                </p>
                                <p className="inline-flex items-center gap-2">
                                    <Check className="size-3.5 text-primary" aria-hidden />
                                    Verified owner · {ownerName}
                                </p>
                                <p className="inline-flex items-center gap-2">
                                    <Check className="size-3.5 text-primary" aria-hidden />
                                    No charge until payment step
                                </p>
                            </div>
                        </div>
                    </aside>
                </form>
            </div>
        </div>
    )
}
