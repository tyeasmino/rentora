"use client"

import * as React from "react"
import {
    AlertCircle,
    CalendarCheck,
    Check,
    CheckCircle2,
    ClipboardList,
    Eye,
    Mail,
    MapPin,
    NotebookPen,
    Phone,
    UserRound,
    Wallet,
    X,
} from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"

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
import { getBookings, updateBookingStatus } from "@/lib/booking-api"
import { formatBdt } from "@/lib/format-price"
import type { Booking, BookingStatus } from "@/lib/types/booking"

function shortDate(value?: string) {
    if (!value) return "—"
    const date = new Date(value)
    return Number.isNaN(date.getTime())
        ? "—"
        : date.toLocaleDateString("en-GB", { day: "2-digit", month: "short" })
}

function longDate(value?: string) {
    if (!value) return "—"
    const date = new Date(value)
    return Number.isNaN(date.getTime())
        ? "—"
        : date.toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
          })
}

function DetailRow({
    icon: Icon,
    label,
    value,
}: {
    icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
    label: string
    value: React.ReactNode
}) {
    return (
        <div className="flex items-start gap-3 rounded-xl border bg-muted/20 p-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-4" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
                <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                    {label}
                </p>
                <div className="mt-0.5 text-sm font-medium wrap-break-word">
                    {value || "—"}
                </div>
            </div>
        </div>
    )
}

export function OwnerRentalsView() {
    const [tab, setTab] = React.useState("all")
    const [query, setQuery] = React.useState("")
    const [rows, setRows] = React.useState<Booking[]>([])
    const [loading, setLoading] = React.useState(true)
    const [error, setError] = React.useState<string | null>(null)
    const [selected, setSelected] = React.useState<Booking | null>(null)
    const [busyId, setBusyId] = React.useState<string | null>(null)

    React.useEffect(() => {
        let active = true
        getBookings("owner")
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
    }, [])

    const filtered = React.useMemo(() => {
        const needle = query.trim().toLowerCase()
        return rows.filter((row) => {
            const matchesTab = tab === "all" || row.bookingStatus === tab
            const haystack = `${row.id} ${row.equipmentName} ${row.customerName} ${row.customerEmail}`.toLowerCase()
            return matchesTab && haystack.includes(needle)
        })
    }, [query, rows, tab])

    async function setBookingStatus(id: string, status: BookingStatus) {
        setBusyId(id)
        const result = await updateBookingStatus(id, status)
        setBusyId(null)

        if ("error" in result) {
            toast.error(result.error)
            return
        }

        setRows((current) =>
            current.map((row) =>
                row.id === id ? { ...row, bookingStatus: status } : row
            )
        )
        setSelected((current) =>
            current?.id === id ? { ...current, bookingStatus: status } : current
        )

        toast.success(
            status === "confirmed"
                ? "Rental request confirmed"
                : status === "completed"
                  ? "Rental marked as completed"
                  : "Rental request cancelled"
        )
    }

    const columns: Column<Booking>[] = [
        {
            key: "customer",
            header: "Customer",
            render: (row) => (
                <AvatarChip
                    name={row.customerName || row.customerEmail || "Customer"}
                    tone="violet"
                    subtitle={row.id.slice(0, 8)}
                />
            ),
        },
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
                            {row.category || "Equipment"}
                        </p>
                    </div>
                </div>
            ),
        },
        {
            key: "duration",
            header: "Rental duration",
            render: (row) => (
                <div className="whitespace-nowrap text-xs">
                    <p>{shortDate(row.startDate)}</p>
                    <p className="text-muted-foreground">to {shortDate(row.endDate)}</p>
                </div>
            ),
        },
        {
            key: "quantity",
            header: "Qty",
            render: (row) => (
                <span className="tabular-nums">{row.quantity ?? 1}</span>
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
            key: "status",
            header: "Status",
            render: (row) => <StatusBadge value={row.bookingStatus} />,
        },
        {
            key: "actions",
            header: "Actions",
            render: (row) => {
                const busy = busyId === row.id
                const canComplete =
                    row.bookingStatus === "confirmed" &&
                    row.paymentStatus === "paid"

                return (
                    <div className="flex items-center gap-1">
                        {row.bookingStatus === "pending" ? (
                            <>
                                <Button
                                    variant="ghost"
                                    size="icon-sm"
                                    disabled={busy}
                                    aria-label={`Confirm ${row.id}`}
                                    onClick={() =>
                                        void setBookingStatus(row.id, "confirmed")
                                    }
                                >
                                    <Check aria-hidden />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon-sm"
                                    disabled={busy}
                                    aria-label={`Cancel ${row.id}`}
                                    onClick={() =>
                                        void setBookingStatus(row.id, "cancelled")
                                    }
                                >
                                    <X aria-hidden />
                                </Button>
                            </>
                        ) : null}
                        {canComplete ? (
                            <Button
                                variant="ghost"
                                size="icon-sm"
                                disabled={busy}
                                aria-label={`Mark ${row.id} completed`}
                                onClick={() =>
                                    void setBookingStatus(row.id, "completed")
                                }
                            >
                                <CheckCircle2 aria-hidden />
                            </Button>
                        ) : null}
                        <Button
                            variant="ghost"
                            size="icon-sm"
                            aria-label={`View ${row.id}`}
                            onClick={() => setSelected(row)}
                        >
                            <Eye aria-hidden />
                        </Button>
                    </div>
                )
            },
        },
    ]

    const pendingCount = rows.filter(
        (row) => row.bookingStatus === "pending"
    ).length
    const confirmedCount = rows.filter(
        (row) => row.bookingStatus === "confirmed"
    ).length
    const bookingValue = rows
        .filter((row) => row.paymentStatus === "paid")
        .reduce((sum, row) => sum + (Number(row.totalAmount) || 0), 0)

    return (
        <div className="space-y-6">
            <PageHeader
                eyebrow="Owner workspace"
                title="Rental requests"
                description="Review incoming bookings, confirm availability and keep customers updated."
            />

            <div className="grid gap-4 sm:grid-cols-3">
                <StatCard
                    label="New requests"
                    value={String(pendingCount)}
                    hint="need your response"
                    icon={CalendarCheck}
                    tone="amber"
                />
                <StatCard
                    label="Confirmed"
                    value={String(confirmedCount)}
                    hint="ready to fulfil"
                    icon={ClipboardList}
                    tone="sky"
                />
                <StatCard
                    label="Booking value"
                    value={formatBdt(bookingValue)}
                    hint="paid bookings"
                    icon={Wallet}
                    tone="teal"
                />
            </div>

            {error ? (
                <p className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    <AlertCircle className="size-4 shrink-0" aria-hidden />
                    {error}
                </p>
            ) : null}

            <Card className="overflow-hidden">
                <CardContent className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <FilterTabs
                        value={tab}
                        onChange={setTab}
                        tabs={[
                            { value: "all", label: "All", count: rows.length },
                            {
                                value: "pending",
                                label: "Pending",
                                count: pendingCount,
                            },
                            {
                                value: "confirmed",
                                label: "Confirmed",
                                count: confirmedCount,
                            },
                            {
                                value: "completed",
                                label: "Completed",
                                count: rows.filter(
                                    (row) => row.bookingStatus === "completed"
                                ).length,
                            },
                        ]}
                    />
                    <SearchInput
                        value={query}
                        onChange={setQuery}
                        placeholder="Search requests..."
                    />
                </CardContent>
                <div className="border-t">
                    <DataTable
                        columns={columns}
                        data={filtered}
                        rowKey={(row) => row.id}
                        emptyLabel={
                            loading
                                ? "Loading rental requests..."
                                : "No rental requests match your filters."
                        }
                    />
                </div>
                <div className="flex items-center justify-between border-t px-4 py-3 text-xs text-muted-foreground">
                    <span>
                        Showing {filtered.length} of {rows.length} requests
                    </span>
                    <span className="flex items-center gap-1">
                        <UserRound className="size-3" aria-hidden />
                        Live from booking API
                    </span>
                </div>
            </Card>

            <Sheet
                open={Boolean(selected)}
                onOpenChange={(open) => {
                    if (!open) setSelected(null)
                }}
            >
                <SheetContent side="right" className="w-full sm:max-w-lg">
                    {selected ? (
                        <>
                            <SheetHeader className="border-b pr-12">
                                <SheetTitle>Rental request</SheetTitle>
                                <SheetDescription>
                                    {selected.equipmentName} ·{" "}
                                    {selected.id.slice(0, 8)}
                                </SheetDescription>
                            </SheetHeader>

                            <div className="flex-1 space-y-4 overflow-y-auto p-4">
                                <div className="flex flex-wrap gap-2">
                                    <StatusBadge value={selected.bookingStatus} />
                                    <StatusBadge value={selected.paymentStatus} />
                                </div>

                                <div className="rounded-2xl border bg-card p-4">
                                    <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                                        Booking summary
                                    </p>
                                    <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                                        <div>
                                            <p className="text-muted-foreground">
                                                Rental period
                                            </p>
                                            <p className="font-medium">
                                                {longDate(selected.startDate)} –{" "}
                                                {longDate(selected.endDate)}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-muted-foreground">
                                                Quantity / days
                                            </p>
                                            <p className="font-medium tabular-nums">
                                                {selected.quantity ?? 1} unit(s) ·{" "}
                                                {selected.days ?? 1} day(s)
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-muted-foreground">
                                                Amount
                                            </p>
                                            <p className="font-medium tabular-nums">
                                                {formatBdt(selected.totalAmount)}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-muted-foreground">
                                                Category
                                            </p>
                                            <p className="font-medium">
                                                {selected.category || "Equipment"}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <p className="text-sm font-semibold">
                                        Customer information
                                    </p>
                                    <DetailRow
                                        icon={UserRound}
                                        label="Name"
                                        value={
                                            selected.customerName || "Customer"
                                        }
                                    />
                                    <DetailRow
                                        icon={Mail}
                                        label="Email"
                                        value={selected.customerEmail || "—"}
                                    />
                                    <DetailRow
                                        icon={Phone}
                                        label="Contact number"
                                        value={selected.contactNumber || "—"}
                                    />
                                    <DetailRow
                                        icon={MapPin}
                                        label="Delivery address"
                                        value={selected.deliveryAddress || "—"}
                                    />
                                    <DetailRow
                                        icon={NotebookPen}
                                        label="Additional notes"
                                        value={selected.notes || "No notes provided."}
                                    />
                                </div>

                                <div className="flex flex-wrap gap-2 border-t pt-4">
                                    {selected.bookingStatus === "pending" ? (
                                        <>
                                            <Button
                                                disabled={busyId === selected.id}
                                                onClick={() =>
                                                    void setBookingStatus(
                                                        selected.id,
                                                        "confirmed"
                                                    )
                                                }
                                            >
                                                <Check aria-hidden />
                                                Confirm
                                            </Button>
                                            <Button
                                                variant="outline"
                                                disabled={busyId === selected.id}
                                                onClick={() =>
                                                    void setBookingStatus(
                                                        selected.id,
                                                        "cancelled"
                                                    )
                                                }
                                            >
                                                <X aria-hidden />
                                                Cancel
                                            </Button>
                                        </>
                                    ) : null}
                                    {selected.bookingStatus === "confirmed" &&
                                    selected.paymentStatus === "paid" ? (
                                        <Button
                                            disabled={busyId === selected.id}
                                            onClick={() =>
                                                void setBookingStatus(
                                                    selected.id,
                                                    "completed"
                                                )
                                            }
                                        >
                                            <CheckCircle2 aria-hidden />
                                            Mark completed
                                        </Button>
                                    ) : null}
                                </div>
                            </div>
                        </>
                    ) : null}
                </SheetContent>
            </Sheet>
        </div>
    )
}
