"use client"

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
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import * as React from "react"
import { toast } from "sonner"

import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

import { currency, type Equipment } from "@/lib/dashboard-data"
import { deleteEquipment, updateEquipment } from "@/lib/actions/equipments"
import {
    allowedEquipmentParams,
    equipmentParamsFromFilters,
    type EquipmentFilters,
} from "@/lib/equipment-query"
import {
    getAdminEquipments,
    notifyEquipmentChanged,
} from "@/lib/admin-equipments-api"
import { getMyEquipments } from "@/lib/my-equipments-api"

import { DeleteEquipmentDialog } from "./delete-equipment-dialog"
import { EquipmentThumb } from "./equipment-thumb"

import { useDashboard } from "./dashboard-context"
import {
    DataTable,
    FilterTabs,
    PageHeader,
    SearchInput,
    StatCard,
    StatusBadge,
    type Column,
} from "./dashboard-ui"

export function EquipmentView({
    initialFilters,
}: {
    initialFilters?: EquipmentFilters
}) {
    const { role, email } = useDashboard()
    const isAdmin = role === "admin"
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const currentQuery = searchParams.toString()

    const urlStatus = searchParams.get("status") ?? "all"
    const urlQuery = searchParams.get("q") ?? ""

    const [tab, setTab] = React.useState(initialFilters?.status ?? urlStatus)
    const [query, setQuery] = React.useState(initialFilters?.q ?? urlQuery)
    const [items, setItems] = React.useState<Equipment[]>([])
    const [loading, setLoading] = React.useState(true)
    const [error, setError] = React.useState<string | null>(null)
    const [reloadKey, setReloadKey] = React.useState(0)
    const [deleting, setDeleting] = React.useState<Equipment | null>(null)
    const [busyId, setBusyId] = React.useState<string | null>(null)

    // URL is the source of truth; it is debounced so typing stays smooth.
    React.useEffect(() => {
        const next = equipmentParamsFromFilters({
            q: query,
            category: "all",
            rentalType: "all",
            status: tab,
            availability: "all",
            sort: "newest",
        })
        const current = allowedEquipmentParams(
            new URLSearchParams(currentQuery)
        ).toString()
        if (next.toString() === current) return

        const timer = window.setTimeout(() => {
            const suffix = next.toString()
            router.replace(suffix ? `${pathname}?${suffix}` : pathname, {
                scroll: false,
            })
        }, 250)

        return () => window.clearTimeout(timer)
    }, [tab, query, pathname, router, currentQuery])

    const apiParams = React.useMemo(
        () =>
            equipmentParamsFromFilters({
                q: urlQuery,
                category: "all",
                rentalType: "all",
                status: urlStatus,
                availability: "all",
                sort: "newest",
            }),
        [urlQuery, urlStatus]
    )

    React.useEffect(() => {
        const controller = new AbortController()

        // Admin loads the whole collection once; tabs/search filter locally so
        // the summary cards always describe the full database.
        const request = isAdmin
            ? getAdminEquipments(controller.signal)
            : getMyEquipments(controller.signal, apiParams)

        request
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
    }, [isAdmin, reloadKey, apiParams])

    function retry() {
        setError(null)
        setLoading(true)
        setReloadKey((key) => key + 1)
    }

    async function handleDelete(selected: Equipment) {
        const result = await deleteEquipment(selected.id)
        if (result?.acknowledged === false) {
            throw new Error("The server did not accept the delete.")
        }

        setItems((current) =>
            current.filter((item) => item.id !== selected.id)
        )
        if (isAdmin) notifyEquipmentChanged()
        toast.success(`"${selected.name}" deleted.`)
    }

    const approvedCount = items.filter(
        (item) => item.status === "approved"
    ).length
    const pendingCount = items.filter((item) => item.status === "pending").length
    const rejectedCount = items.filter(
        (item) => item.status === "rejected"
    ).length

    const catalogValue = React.useMemo(
        () =>
            items.reduce(
                (sum, item) =>
                    sum + (Number(item.price) || 0) * (Number(item.quantity) || 0),
                0
            ),
        [items]
    )

    const filtered = React.useMemo(
        () =>
            items.filter((item) => {
                const matchesTab = tab === "all" || item.status === tab
                const haystack = `${item.name} ${item.category} ${item.location} ${item.owner}`.toLowerCase()
                return matchesTab && haystack.includes(query.trim().toLowerCase())
            }),
        [items, query, tab]
    )

    async function updateStatus(id: string, status: Equipment["status"]) {
        if (busyId) return
        setBusyId(id)

        try {
            const result = await updateEquipment(id, { status })
            if (result?.acknowledged === false) {
                throw new Error("The server did not accept the update.")
            }

            setItems((current) =>
                current.map((item) =>
                    item.id === id ? { ...item, status } : item
                )
            )
            toast.success(
                status === "approved"
                    ? "Equipment approved"
                    : "Equipment rejected"
            )
        } catch (caught) {
            toast.error(
                caught instanceof Error
                    ? caught.message
                    : "Could not update the listing."
            )
        } finally {
            setBusyId(null)
        }
    }

    const ownerColumns: Column<Equipment>[] = [
        {
            key: "equipment",
            header: "Equipment",
            render: (row) => (
                <div className="flex items-center gap-3">
                    <EquipmentThumb key={row.id} row={row} />
                    <div className="min-w-0">
                        <p className="truncate font-medium">
                            <Link
                                href={`/equipment/${encodeURIComponent(row.id)}`}
                                className="hover:text-primary hover:underline hover:underline-offset-2"
                            >
                                {row.name}
                            </Link>
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {row.category} · {row.id.length > 10 ? row.id.slice(-6) : row.id}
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
            render: () => (
                <span className="text-muted-foreground" title="Rental earnings are not tracked yet">
                    —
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
                    <Link
                        href={`/equipment/${encodeURIComponent(row.id)}`}
                        aria-label={`View ${row.name}`}
                        className={buttonVariants({
                            variant: "ghost",
                            size: "icon-sm",
                        })}
                    >
                        <Eye aria-hidden />
                    </Link>
                    <Link
                        href={`/dashboard/equipment/${encodeURIComponent(row.id)}/edit`}
                        aria-label={`Edit ${row.name}`}
                        className={buttonVariants({
                            variant: "ghost",
                            size: "icon-sm",
                        })}
                    >
                        <Pencil aria-hidden />
                    </Link>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Delete ${row.name}`}
                        onClick={() => setDeleting(row)}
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
                    <EquipmentThumb key={row.id} row={row} />
                    <div className="min-w-0">
                        <p className="truncate font-medium">
                            <Link
                                href={`/equipment/${encodeURIComponent(row.id)}`}
                                className="hover:text-primary hover:underline hover:underline-offset-2"
                            >
                                {row.name}
                            </Link>
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {row.category} · {row.id.length > 10 ? row.id.slice(-6) : row.id}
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
                        disabled={busyId === row.id}
                        onClick={() => void updateStatus(row.id, "approved")}
                    >
                        <Check aria-hidden />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Reject ${row.name}`}
                        disabled={busyId === row.id}
                        onClick={() => void updateStatus(row.id, "rejected")}
                    >
                        <X aria-hidden />
                    </Button>
                    <Link
                        href={`/equipment/${encodeURIComponent(row.id)}`}
                        aria-label={`View ${row.name}`}
                        className={buttonVariants({
                            variant: "ghost",
                            size: "icon-sm",
                        })}
                    >
                        <Eye aria-hidden />
                    </Link>
                    <Link
                        href={`/dashboard/equipment/${encodeURIComponent(row.id)}/edit`}
                        aria-label={`Edit ${row.name}`}
                        className={buttonVariants({
                            variant: "ghost",
                            size: "icon-sm",
                        })}
                    >
                        <Pencil aria-hidden />
                    </Link>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Delete ${row.name}`}
                        onClick={() => setDeleting(row)}
                    >
                        <Trash2 aria-hidden />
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
                            value={String(items.length)}
                            hint="live from database"
                            icon={Boxes}
                            tone="violet"
                        />
                        <StatCard
                            label="Pending review"
                            value={String(pendingCount)}
                            hint={`${rejectedCount} rejected`}
                            icon={ClipboardList}
                            tone="amber"
                        />
                        <StatCard
                            label="Catalog value"
                            value={currency(catalogValue)}
                            hint="estimated inventory"
                            icon={Wallet}
                            tone="teal"
                        />
                    </>
                ) : (
                    <>
                        <StatCard
                            label="Listed equipment"
                            value={String(items.length)}
                            hint={`${pendingCount} awaiting review`}
                            icon={Boxes}
                            tone="amber"
                        />
                        <StatCard
                            label="Approved listings"
                            value={String(approvedCount)}
                            hint="visible to renters"
                            icon={ClipboardList}
                            tone="teal"
                        />
                        <StatCard
                            label="Awaiting review"
                            value={String(pendingCount)}
                            hint={`${rejectedCount} rejected`}
                            icon={Wallet}
                            tone="violet"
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
                                count: approvedCount,
                            },
                            {
                                value: "pending",
                                label: "Pending",
                                count: pendingCount,
                            },
                            {
                                value: "rejected",
                                label: "Rejected",
                                count: rejectedCount,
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
                        emptyLabel={
                            loading
                                ? isAdmin
                                    ? "Loading all equipment..."
                                    : "Loading your equipment..."
                                : error
                                    ? error
                                    : isAdmin
                                        ? "No equipment matches your filters."
                                        : "No equipment yet. Add your first listing."
                        }
                    />
                </div>
                <div className="flex items-center justify-between border-t px-4 py-3 text-xs text-muted-foreground">
                    <span>
                        Showing {filtered.length} of {items.length}{" "}
                        {isAdmin ? "listings" : "your listings"}
                    </span>
                    {error ? (
                        <Button
                            variant="link"
                            size="xs"
                            className="px-0 text-destructive"
                            onClick={retry}
                        >
                            Retry loading
                        </Button>
                    ) : loading ? (
                        <span>Loading listings...</span>
                    ) : (
                        <span className="truncate">Live data · {email}</span>
                    )}
                </div>
            </Card>

            <DeleteEquipmentDialog
                equipment={deleting}
                onClose={() => setDeleting(null)}
                onConfirm={handleDelete}
            />
        </div>
    )
}
