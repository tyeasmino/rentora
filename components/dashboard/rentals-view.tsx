"use client"

import * as React from "react"
import { CalendarCheck, ClipboardList, Eye, Wallet } from "lucide-react"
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
import { currency, rentals, type Rental } from "@/lib/dashboard-data"

export function RentalsView() {
    const { role } = useDashboard()
    const [tab, setTab] = React.useState("all")
    const [query, setQuery] = React.useState("")

    const filtered = React.useMemo(() => {
        return rentals.filter((rental) => {
            const matchesTab = tab === "all" || rental.booking === tab
            const haystack = `${rental.id} ${rental.equipment} ${rental.customer} ${rental.owner} ${rental.category}`.toLowerCase()
            return matchesTab && haystack.includes(query.trim().toLowerCase())
        })
    }, [query, tab])

    const customerColumns: Column<Rental>[] = [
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
                            {row.category} · {row.id}
                        </p>
                    </div>
                </div>
            ),
        },
        {
            key: "period",
            header: "Rental period",
            render: (row) => (
                <div>
                    <p className="whitespace-nowrap text-sm">{row.startDate}</p>
                    <p className="text-xs text-muted-foreground">
                        to {row.endDate}
                    </p>
                </div>
            ),
        },
        {
            key: "booked",
            header: "Booked on",
            render: (row) => (
                <span className="whitespace-nowrap text-sm text-muted-foreground">
                    {row.bookedAt}
                </span>
            ),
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
            key: "booking",
            header: "Status",
            render: (row) => <StatusBadge value={row.booking} />,
        },
        {
            key: "action",
            header: "",
            render: () => (
                <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="View rental details"
                    onClick={() => toast.info("Rental details arrive with the API.")}
                >
                    <Eye aria-hidden />
                </Button>
            ),
        },
    ]

    const adminColumns: Column<Rental>[] = [
        {
            key: "id",
            header: "Booking",
            render: (row) => (
                <div>
                    <p className="font-medium">{row.id}</p>
                    <p className="text-xs text-muted-foreground">{row.bookedAt}</p>
                </div>
            ),
        },
        {
            key: "customer",
            header: "Customer",
            render: (row) => (
                <AvatarChip
                    name={row.customer}
                    tone={row.tone}
                    subtitle="Renter"
                />
            ),
        },
        {
            key: "equipment",
            header: "Equipment",
            render: (row) => (
                <div className="min-w-0">
                    <p className="truncate font-medium">{row.equipment}</p>
                    <p className="text-xs text-muted-foreground">{row.category}</p>
                </div>
            ),
        },
        {
            key: "owner",
            header: "Owner",
            render: (row) => (
                <span className="whitespace-nowrap text-sm text-muted-foreground">
                    {row.owner}
                </span>
            ),
        },
        {
            key: "period",
            header: "Duration",
            render: (row) => (
                <div className="whitespace-nowrap text-xs">
                    <p>{row.startDate}</p>
                    <p className="text-muted-foreground">to {row.endDate}</p>
                </div>
            ),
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
            key: "booking",
            header: "Status",
            render: (row) => <StatusBadge value={row.booking} />,
        },
    ]

    const isAdmin = role === "admin"

    return (
        <div className="space-y-6">
            <PageHeader
                eyebrow={isAdmin ? "Admin workspace" : "Customer workspace"}
                title={isAdmin ? "All rentals" : "My rentals"}
                description={
                    isAdmin
                        ? "Monitor every booking, payment and fulfilment status across Rentora."
                        : "Follow every rental from checkout to completion in one place."
                }
            />

            <div className="grid gap-4 sm:grid-cols-3">
                {isAdmin ? (
                    <>
                        <StatCard
                            label="Total bookings"
                            value="2,406"
                            change={11}
                            hint="this year"
                            icon={ClipboardList}
                            tone="violet"
                            spark={[1200, 1450, 1620, 1850, 2050, 2250, 2406]}
                        />
                        <StatCard
                            label="Platform revenue"
                            value={currency(48920)}
                            change={24}
                            hint="all time"
                            icon={Wallet}
                            tone="teal"
                            spark={[21000, 26000, 31000, 35500, 40200, 45000, 48920]}
                        />
                        <StatCard
                            label="Awaiting action"
                            value="18"
                            hint="pending bookings"
                            icon={CalendarCheck}
                            tone="amber"
                            spark={[9, 12, 10, 15, 13, 17, 18]}
                        />
                    </>
                ) : (
                    <>
                        <StatCard
                            label="Active rentals"
                            value="3"
                            hint="2 starting soon"
                            icon={CalendarCheck}
                            tone="sky"
                            spark={[1, 2, 2, 3, 2, 4, 3]}
                        />
                        <StatCard
                            label="Completed"
                            value="8"
                            change={16}
                            hint="all time"
                            icon={ClipboardList}
                            tone="teal"
                            spark={[3, 4, 4, 5, 6, 7, 8]}
                        />
                        <StatCard
                            label="Total spent"
                            value={currency(4340)}
                            change={8}
                            hint="lifetime value"
                            icon={Wallet}
                            tone="violet"
                            spark={[800, 1200, 1500, 1900, 2600, 3400, 4340]}
                        />
                    </>
                )}
            </div>

            <Card className="overflow-hidden">
                <CardContent className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <FilterTabs
                        value={tab}
                        onChange={setTab}
                        tabs={
                            isAdmin
                                ? [
                                      { value: "all", label: "All", count: rentals.length },
                                      {
                                          value: "pending",
                                          label: "Pending",
                                          count: rentals.filter(
                                              (rental) =>
                                                  rental.booking === "pending"
                                          ).length,
                                      },
                                      {
                                          value: "confirmed",
                                          label: "Confirmed",
                                          count: rentals.filter(
                                              (rental) =>
                                                  rental.booking === "confirmed"
                                          ).length,
                                      },
                                      {
                                          value: "completed",
                                          label: "Completed",
                                          count: rentals.filter(
                                              (rental) =>
                                                  rental.booking === "completed"
                                          ).length,
                                      },
                                  ]
                                : [
                                      { value: "all", label: "All", count: rentals.length },
                                      {
                                          value: "confirmed",
                                          label: "Active",
                                          count: rentals.filter(
                                              (rental) =>
                                                  rental.booking === "confirmed"
                                          ).length,
                                      },
                                      {
                                          value: "completed",
                                          label: "Completed",
                                          count: rentals.filter(
                                              (rental) =>
                                                  rental.booking === "completed"
                                          ).length,
                                      },
                                      {
                                          value: "cancelled",
                                          label: "Cancelled",
                                          count: rentals.filter(
                                              (rental) =>
                                                  rental.booking === "cancelled"
                                          ).length,
                                      },
                                  ]
                        }
                    />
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
                        emptyLabel="No rentals match your filters."
                    />
                </div>
                <div className="flex items-center justify-between border-t px-4 py-3 text-xs text-muted-foreground">
                    <span>
                        Showing {filtered.length} of {rentals.length} demo rentals
                    </span>
                    <span>Static data · API coming next</span>
                </div>
            </Card>
        </div>
    )
}
