"use client"

import * as React from "react"
import {
    CalendarCheck,
    Check,
    ClipboardList,
    Eye,
    UserRound,
    Wallet,
    X,
} from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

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
import {
    currency,
    rentals,
    type BookingStatus,
    type Rental,
} from "@/lib/dashboard-data"

export function OwnerRentalsView() {
    const [tab, setTab] = React.useState("all")
    const [query, setQuery] = React.useState("")
    const [rows, setRows] = React.useState(rentals)

    const filtered = React.useMemo(
        () =>
            rows.filter((row) => {
                const matchesTab = tab === "all" || row.booking === tab
                const haystack = `${row.id} ${row.equipment} ${row.customer} ${row.owner}`.toLowerCase()
                return matchesTab && haystack.includes(query.trim().toLowerCase())
            }),
        [query, rows, tab]
    )

    function setBookingStatus(id: string, status: BookingStatus) {
        setRows((current) =>
            current.map((row) => (row.id === id ? { ...row, booking: status } : row))
        )
        toast.success(
            status === "confirmed"
                ? "Rental request confirmed"
                : "Rental request cancelled"
        )
    }

    const columns: Column<Rental>[] = [
        {
            key: "customer",
            header: "Customer",
            render: (row) => (
                <AvatarChip
                    name={row.customer}
                    tone={row.tone}
                    subtitle={row.id}
                />
            ),
        },
        {
            key: "equipment",
            header: "Equipment",
            render: (row) => (
                <div className="flex items-center gap-3">
                    <ToneTile
                        tone={row.tone}
                        icon={ClipboardList}
                        className="size-10 shrink-0 rounded-lg"
                    />
                    <div className="min-w-0">
                        <p className="truncate font-medium">{row.equipment}</p>
                        <p className="text-xs text-muted-foreground">
                            {row.category}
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
                    <p>{row.startDate}</p>
                    <p className="text-muted-foreground">to {row.endDate}</p>
                </div>
            ),
        },
        {
            key: "quantity",
            header: "Qty",
            render: () => <span className="tabular-nums">1</span>,
        },
        {
            key: "amount",
            header: "Amount",
            render: (row) => (
                <span className="font-medium tabular-nums">
                    {currency(row.amount)}
                </span>
            ),
        },
        {
            key: "payment",
            header: "Payment",
            render: (row) => <StatusBadge value={row.payment} />,
        },
        {
            key: "status",
            header: "Status",
            render: (row) => <StatusBadge value={row.booking} />,
        },
        {
            key: "actions",
            header: "Actions",
            render: (row) => (
                <div className="flex items-center gap-1">
                    {row.booking === "pending" && (
                        <>
                            <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label={`Confirm ${row.id}`}
                                onClick={() =>
                                    setBookingStatus(row.id, "confirmed")
                                }
                            >
                                <Check aria-hidden />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label={`Cancel ${row.id}`}
                                onClick={() =>
                                    setBookingStatus(row.id, "cancelled")
                                }
                            >
                                <X aria-hidden />
                            </Button>
                        </>
                    )}
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`View ${row.id}`}
                        onClick={() => toast.info("Request details come with the API.")}
                    >
                        <Eye aria-hidden />
                    </Button>
                </div>
            ),
        },
    ]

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
                    value={String(
                        rows.filter((row) => row.booking === "pending").length
                    )}
                    hint="need your response"
                    icon={CalendarCheck}
                    tone="amber"
                    spark={[1, 2, 1, 3, 2, 3, 2]}
                />
                <StatCard
                    label="Confirmed"
                    value={String(
                        rows.filter((row) => row.booking === "confirmed").length
                    )}
                    change={14}
                    hint="ready to fulfil"
                    icon={ClipboardList}
                    tone="sky"
                    spark={[1, 1, 2, 2, 3, 2, 3]}
                />
                <StatCard
                    label="Booking value"
                    value={currency(4340)}
                    change={22}
                    hint="this month"
                    icon={Wallet}
                    tone="teal"
                    spark={[800, 1200, 1500, 1900, 2600, 3400, 4340]}
                />
            </div>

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
                                count: rows.filter(
                                    (row) => row.booking === "pending"
                                ).length,
                            },
                            {
                                value: "confirmed",
                                label: "Confirmed",
                                count: rows.filter(
                                    (row) => row.booking === "confirmed"
                                ).length,
                            },
                            {
                                value: "completed",
                                label: "Completed",
                                count: rows.filter(
                                    (row) => row.booking === "completed"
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
                        emptyLabel="No rental requests match your filters."
                    />
                </div>
                <div className="flex items-center justify-between border-t px-4 py-3 text-xs text-muted-foreground">
                    <span>
                        Showing {filtered.length} of {rows.length} demo requests
                    </span>
                    <span className="flex items-center gap-1">
                        <UserRound className="size-3" aria-hidden />
                        Customer details arrive with the API
                    </span>
                </div>
            </Card>
        </div>
    )
}
