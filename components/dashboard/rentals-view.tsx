"use client"

import * as React from "react"
import {
    AlertCircle,
    CalendarCheck,
    ClipboardList,
    CreditCard,
    Eye,
    Wallet,
} from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

import { useDashboard } from "./dashboard-context"
import {
    AvatarChip,
    DataTable,
    FilterTabs,
    PageHeader,
    SearchInput,
    StatCard,
    StatusBadge,
    ToneTile,
    type Column,
} from "./dashboard-ui"
import { getBookings, startCheckout } from "@/lib/booking-api"
import { formatBdt } from "@/lib/format-price"
import type { Booking } from "@/lib/types/booking"

function shortDate(value?: string) {
    if (!value) return "—"
    const date = new Date(value)
    return Number.isNaN(date.getTime())
        ? "—"
        : date.toLocaleDateString("en-GB", { day: "2-digit", month: "short" })
}

export function RentalsView() {
    const { role } = useDashboard()
    const isAdmin = role === "admin"
    const [tab, setTab] = React.useState("all")
    const [query, setQuery] = React.useState("")
    const [rows, setRows] = React.useState<Booking[]>([])
    const [loading, setLoading] = React.useState(true)
    const [error, setError] = React.useState<string | null>(null)

    React.useEffect(() => {
        let active = true
        getBookings(isAdmin ? "all" : "mine")
            .then((result) => {
                if (!active) return
                setRows(result.items)
                setError(result.error)
            })
            .finally(() => {
                if (active) setLoading(false)
            })
        return () => {
            active = false
        }
    }, [isAdmin])

    React.useEffect(() => {
        const params = new URLSearchParams(window.location.search)
        const payment = params.get("payment")
        if (payment === "success") toast.success("Payment received. Booking confirmed.")
        if (payment === "cancelled") toast.info("Payment cancelled. You can pay later.")
    }, [])

    const filtered = React.useMemo(() => {
        const needle = query.trim().toLowerCase()
        return rows.filter((row) => {
            const matchesTab = tab === "all" || row.bookingStatus === tab
            const haystack = `${row.id} ${row.equipmentName} ${row.customerName} ${row.customerEmail} ${row.ownerName} ${row.category}`.toLowerCase()
            return matchesTab && haystack.includes(needle)
        })
    }, [query, rows, tab])

    async function handlePay(row: Booking) {
        const result = await startCheckout(row.id)
        if (result.url) {
            window.location.assign(result.url)
            return
        }
        toast.error(result.error ?? "Could not start the payment session.")
    }

    const customerColumns: Column<Booking>[] = [
        {
            key: "equipment",
            header: "Equipment",
            render: (row) => (
                <div className="flex items-center gap-3">
                    <ToneTile
                        tone="violet"
                        icon={ClipboardList}
                        className="size-10 shrink-0 rounded-lg"
                    />
                    <div className="min-w-0">
                        <p className="truncate font-medium">{row.equipmentName}</p>
                        <p className="text-xs text-muted-foreground">
                            {row.category || "Equipment"} · {row.id.slice(0, 8)}
                        </p>
                    </div>
                </div>
            ),
        },
        {
            key: "period",
            header: "Rental period",
            render: (row) => (
                <div className="whitespace-nowrap">
                    <p className="text-sm">{shortDate(row.startDate)}</p>
                    <p className="text-xs text-muted-foreground">
                        to {shortDate(row.endDate)}
                    </p>
                </div>
            ),
        },
        {
            key: "booked",
            header: "Booked on",
            render: (row) => (
                <span className="whitespace-nowrap text-sm text-muted-foreground">
                    {shortDate(row.createdAt)}
                </span>
            ),
        },
        {
            key: "amount",
            header: "Amount",
            render: (row) => (
                <span className="font-medium tabular-nums">
                    {formatBdt(row.totalAmount)}
                </span>
            ),
        },
        {
            key: "payment",
            header: "Payment",
            render: (row) => <StatusBadge value={row.paymentStatus} />,
        },
        {
            key: "booking",
            header: "Status",
            render: (row) => <StatusBadge value={row.bookingStatus} />,
        },
        {
            key: "action",
            header: "",
            render: (row) => (
                <div className="flex items-center gap-1">
                    {row.paymentStatus === "unpaid" ? (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handlePay(row)}
                        >
                            <CreditCard aria-hidden />
                            Pay now
                        </Button>
                    ) : null}
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`View ${row.id}`}
                        onClick={() =>
                            toast.info(
                                `${row.equipmentName} · Owner: ${row.ownerName || "Rentora owner"}`
                            )
                        }
                    >
                        <Eye aria-hidden />
                    </Button>
                </div>
            ),
        },
    ]

    const adminColumns: Column<Booking>[] = [
        {
            key: "id",
            header: "Booking",
            render: (row) => (
                <div>
                    <p className="font-medium">{row.id.slice(0, 8)}</p>
                    <p className="text-xs text-muted-foreground">
                        {shortDate(row.createdAt)}
                    </p>
                </div>
            ),
        },
        {
            key: "customer",
            header: "Customer",
            render: (row) => (
                <AvatarChip
                    name={row.customerName || row.customerEmail || "Customer"}
                    tone="violet"
                    subtitle={row.customerEmail || "Renter"}
                />
            ),
        },
        {
            key: "equipment",
            header: "Equipment",
            render: (row) => (
                <div className="min-w-0">
                    <p className="truncate font-medium">{row.equipmentName}</p>
                    <p className="text-xs text-muted-foreground">{row.category}</p>
                </div>
            ),
        },
        {
            key: "owner",
            header: "Owner",
            render: (row) => (
                <span className="whitespace-nowrap text-sm text-muted-foreground">
                    {row.ownerName || "—"}
                </span>
            ),
        },
        {
            key: "period",
            header: "Duration",
            render: (row) => (
                <div className="whitespace-nowrap text-xs">
                    <p>{shortDate(row.startDate)}</p>
                    <p className="text-muted-foreground">to {shortDate(row.endDate)}</p>
                </div>
            ),
        },
        {
            key: "amount",
            header: "Amount",
            render: (row) => (
                <span className="font-medium tabular-nums">
                    {formatBdt(row.totalAmount)}
                </span>
            ),
        },
        {
            key: "payment",
            header: "Payment",
            render: (row) => <StatusBadge value={row.paymentStatus} />,
        },
        {
            key: "booking",
            header: "Status",
            render: (row) => <StatusBadge value={row.bookingStatus} />,
        },
    ]

    const paidTotal = rows
        .filter((row) => row.paymentStatus === "paid")
        .reduce((sum, row) => sum + (Number(row.totalAmount) || 0), 0)
    const pendingCount = rows.filter(
        (row) => row.bookingStatus === "pending"
    ).length
    const confirmedCount = rows.filter(
        (row) => row.bookingStatus === "confirmed"
    ).length
    const completedCount = rows.filter(
        (row) => row.bookingStatus === "completed"
    ).length

    const tabs = isAdmin
        ? [
              { value: "all", label: "All", count: rows.length },
              { value: "pending", label: "Pending", count: pendingCount },
              { value: "confirmed", label: "Confirmed", count: confirmedCount },
              { value: "completed", label: "Completed", count: completedCount },
          ]
        : [
              { value: "all", label: "All", count: rows.length },
              { value: "confirmed", label: "Active", count: confirmedCount },
              { value: "completed", label: "Completed", count: completedCount },
              {
                  value: "cancelled",
                  label: "Cancelled",
                  count: rows.filter((row) => row.bookingStatus === "cancelled")
                      .length,
              },
          ]

    return (
        <div className="space-y-6">
            <PageHeader
                eyebrow={isAdmin ? "Admin workspace" : "Customer workspace"}
                title={isAdmin ? "All rentals" : "My rentals"}
                description={
                    isAdmin
                        ? "Monitor every booking, payment and fulfilment status across Rentora."
                        : "Follow every booking from checkout to completion in one place."
                }
            />

            <div className="grid gap-4 sm:grid-cols-3">
                {isAdmin ? (
                    <>
                        <StatCard
                            label="Total bookings"
                            value={String(rows.length)}
                            hint="all time"
                            icon={ClipboardList}
                            tone="violet"
                        />
                        <StatCard
                            label="Platform revenue"
                            value={formatBdt(paidTotal)}
                            hint="paid bookings"
                            icon={Wallet}
                            tone="teal"
                        />
                        <StatCard
                            label="Awaiting action"
                            value={String(pendingCount)}
                            hint="pending bookings"
                            icon={CalendarCheck}
                            tone="amber"
                        />
                    </>
                ) : (
                    <>
                        <StatCard
                            label="Active rentals"
                            value={String(confirmedCount)}
                            hint="confirmed bookings"
                            icon={CalendarCheck}
                            tone="sky"
                        />
                        <StatCard
                            label="Completed"
                            value={String(completedCount)}
                            hint="all time"
                            icon={ClipboardList}
                            tone="teal"
                        />
                        <StatCard
                            label="Total spent"
                            value={formatBdt(paidTotal)}
                            hint="paid bookings"
                            icon={Wallet}
                            tone="violet"
                        />
                    </>
                )}
            </div>

            {error ? (
                <p className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    <AlertCircle className="size-4 shrink-0" aria-hidden />
                    {error}
                </p>
            ) : null}

            <Card className="overflow-hidden">
                <CardContent className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <FilterTabs value={tab} onChange={setTab} tabs={tabs} />
                    <SearchInput
                        value={query}
                        onChange={setQuery}
                        placeholder="Search rentals..."
                    />
                </CardContent>
                <div className="border-t">
                    <DataTable
                        columns={isAdmin ? adminColumns : customerColumns}
                        data={filtered}
                        rowKey={(row) => row.id}
                        emptyLabel={
                            loading
                                ? "Loading bookings..."
                                : "No bookings match your filters."
                        }
                    />
                </div>
                <div className="flex items-center justify-between border-t px-4 py-3 text-xs text-muted-foreground">
                    <span>
                        Showing {filtered.length} of {rows.length} bookings
                    </span>
                    <span>Live from booking API</span>
                </div>
            </Card>
        </div>
    )
}
