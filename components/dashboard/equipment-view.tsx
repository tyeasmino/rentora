"use client"

import Link from "next/link"
import * as React from "react"
import {
    Boxes,
    Check,
    ClipboardList,
    Eye,
    Pencil,
    PlusCircle,
    Trash2,
    Wallet,
    X,
} from "lucide-react"
import { toast } from "sonner"

import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

import { useDashboard } from "./dashboard-context"
import {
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
    equipment as seedEquipment,
    type Equipment,
} from "@/lib/dashboard-data"

export function EquipmentView() {
    const { role } = useDashboard()
    const isAdmin = role === "admin"
    const [tab, setTab] = React.useState("all")
    const [query, setQuery] = React.useState("")
    const [items, setItems] = React.useState(seedEquipment)

    const filtered = React.useMemo(
        () =>
            items.filter((item) => {
                const matchesTab = tab === "all" || item.status === tab
                const haystack = `${item.name} ${item.category} ${item.location} ${item.owner}`.toLowerCase()
                return matchesTab && haystack.includes(query.trim().toLowerCase())
            }),
        [items, query, tab]
    )

    function updateStatus(id: string, status: Equipment["status"]) {
        setItems((current) =>
            current.map((item) => (item.id === id ? { ...item, status } : item))
        )
        toast.success(
            status === "approved"
                ? "Equipment approved"
                : "Equipment rejected"
        )
    }

    const ownerColumns: Column<Equipment>[] = [
        {
            key: "equipment",
            header: "Equipment",
            render: (row) => (
                <div className="flex items-center gap-3">
                    <ToneTile
                        tone={row.tone}
                        icon={Boxes}
                        className="size-10 shrink-0 rounded-lg"
                    />
                    <div className="min-w-0">
                        <p className="truncate font-medium">{row.name}</p>
                        <p className="text-xs text-muted-foreground">
                            {row.category} · {row.id}
                        </p>
                    </div>
                </div>
            ),
        },
        {
            key: "location",
            header: "Location",
            render: (row) => (
                <span className="whitespace-nowrap text-sm text-muted-foreground">
                    {row.location}
                </span>
            ),
        },
        {
            key: "price",
            header: "Rental price",
            render: (row) => (
                <div>
                    <p className="font-medium tabular-nums">
                        {currency(row.price)}
                    </p>
                    <p className="text-xs text-muted-foreground capitalize">
                        per {row.rentalType}
                    </p>
                </div>
            ),
        },
        {
            key: "quantity",
            header: "Available",
            render: (row) => (
                <span className="tabular-nums">{row.quantity} units</span>
            ),
        },
        {
            key: "earnings",
            header: "Earnings",
            render: (row) => (
                <span className="font-medium tabular-nums">
                    {currency(row.earnings)}
                </span>
            ),
        },
        {
            key: "status",
            header: "Status",
            render: (row) => <StatusBadge value={row.status} />,
        },
        {
            key: "actions",
            header: "Actions",
            render: (row) => (
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`View ${row.name}`}
                        onClick={() => toast.info("Details view comes with the API.")}
                    >
                        <Eye aria-hidden />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Edit ${row.name}`}
                        onClick={() => toast.info("Editing comes with the API.")}
                    >
                        <Pencil aria-hidden />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Delete ${row.name}`}
                        onClick={() => toast.error("Deletion comes with the API.")}
                    >
                        <Trash2 aria-hidden />
                    </Button>
                </div>
            ),
        },
    ]

    const adminColumns: Column<Equipment>[] = [
        {
            key: "equipment",
            header: "Equipment",
            render: (row) => (
                <div className="flex items-center gap-3">
                    <ToneTile
                        tone={row.tone}
                        icon={Boxes}
                        className="size-10 shrink-0 rounded-lg"
                    />
                    <div className="min-w-0">
                        <p className="truncate font-medium">{row.name}</p>
                        <p className="text-xs text-muted-foreground">
                            {row.category} · {row.id}
                        </p>
                    </div>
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
            key: "location",
            header: "Location",
            render: (row) => (
                <span className="whitespace-nowrap text-sm text-muted-foreground">
                    {row.location}
                </span>
            ),
        },
        {
            key: "price",
            header: "Price",
            render: (row) => (
                <div>
                    <p className="font-medium tabular-nums">
                        {currency(row.price)}
                    </p>
                    <p className="text-xs text-muted-foreground capitalize">
                        per {row.rentalType}
                    </p>
                </div>
            ),
        },
        {
            key: "quantity",
            header: "Stock",
            render: (row) => <span className="tabular-nums">{row.quantity}</span>,
        },
        {
            key: "status",
            header: "Status",
            render: (row) => <StatusBadge value={row.status} />,
        },
        {
            key: "actions",
            header: "Moderation",
            render: (row) => (
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Approve ${row.name}`}
                        onClick={() => updateStatus(row.id, "approved")}
                    >
                        <Check aria-hidden />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Reject ${row.name}`}
                        onClick={() => updateStatus(row.id, "rejected")}
                    >
                        <X aria-hidden />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`View ${row.name}`}
                        onClick={() => toast.info("Details view comes with the API.")}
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
                eyebrow={isAdmin ? "Admin workspace" : "Owner workspace"}
                title={isAdmin ? "All equipment" : "My equipment"}
                description={
                    isAdmin
                        ? "Review listings, moderate new submissions and keep the catalog clean."
                        : "Manage your listings, pricing and availability from one table."
                }
            >
                {!isAdmin && (
                    <Link
                        href="/dashboard/add-equipment"
                        className={buttonVariants({})}
                    >
                        <PlusCircle aria-hidden />
                        Add equipment
                    </Link>
                )}
            </PageHeader>

            <div className="grid gap-4 sm:grid-cols-3">
                {isAdmin ? (
                    <>
                        <StatCard
                            label="Total listings"
                            value="348"
                            change={15}
                            hint="platform-wide"
                            icon={Boxes}
                            tone="violet"
                            spark={[210, 235, 252, 278, 301, 326, 348]}
                        />
                        <StatCard
                            label="Pending review"
                            value={String(
                                items.filter((item) => item.status === "pending")
                                    .length
                            )}
                            hint="needs a decision"
                            icon={ClipboardList}
                            tone="amber"
                            spark={[1, 2, 2, 3, 2, 3, 2]}
                        />
                        <StatCard
                            label="Catalog value"
                            value={currency(126400)}
                            change={9}
                            hint="estimated inventory"
                            icon={Wallet}
                            tone="teal"
                            spark={[80000, 92000, 99000, 108000, 115000, 121000, 126400]}
                        />
                    </>
                ) : (
                    <>
                        <StatCard
                            label="Listed equipment"
                            value={String(items.length)}
                            change={20}
                            hint="2 awaiting review"
                            icon={Boxes}
                            tone="amber"
                            spark={[2, 3, 3, 4, 5, 5, 6]}
                        />
                        <StatCard
                            label="Approved listings"
                            value={String(
                                items.filter(
                                    (item) => item.status === "approved"
                                ).length
                            )}
                            hint="visible to renters"
                            icon={ClipboardList}
                            tone="teal"
                            spark={[1, 2, 2, 3, 3, 4, 4]}
                        />
                        <StatCard
                            label="Total earnings"
                            value={currency(13080)}
                            change={22}
                            hint="from 9 rentals"
                            icon={Wallet}
                            tone="violet"
                            spark={[2400, 3800, 5200, 6800, 8900, 11000, 13080]}
                        />
                    </>
                )}
            </div>

            <Card className="overflow-hidden">
                <CardContent className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <FilterTabs
                        value={tab}
                        onChange={setTab}
                        tabs={[
                            { value: "all", label: "All", count: items.length },
                            {
                                value: "approved",
                                label: "Approved",
                                count: items.filter(
                                    (item) => item.status === "approved"
                                ).length,
                            },
                            {
                                value: "pending",
                                label: "Pending",
                                count: items.filter(
                                    (item) => item.status === "pending"
                                ).length,
                            },
                            {
                                value: "rejected",
                                label: "Rejected",
                                count: items.filter(
                                    (item) => item.status === "rejected"
                                ).length,
                            },
                        ]}
                    />
                    <SearchInput
                        value={query}
                        onChange={setQuery}
                        placeholder="Search equipment..."
                    />
                </CardContent>
                <div className="border-t">
                    <DataTable
                        columns={isAdmin ? adminColumns : ownerColumns}
                        data={filtered}
                        rowKey={(row) => row.id}
                        emptyLabel="No equipment matches your filters."
                    />
                </div>
                <div className="flex items-center justify-between border-t px-4 py-3 text-xs text-muted-foreground">
                    <span>
                        Showing {filtered.length} of {items.length} demo listings
                    </span>
                    <span>Static data · API coming next</span>
                </div>
            </Card>
        </div>
    )
}
