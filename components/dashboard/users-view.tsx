"use client"

import * as React from "react"
import {
    Eye,
    ShieldCheck,
    Trash2,
    UserCheck,
    UserRound,
    Users,
} from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

import type { DashboardRole } from "@/lib/dashboard"
import {
    users as seedUsers,
    type PlatformUser,
} from "@/lib/dashboard-data"

import {
    AvatarChip,
    DataTable,
    FilterTabs,
    PageHeader,
    SearchInput,
    StatCard,
    StatusBadge,
    type Column,
} from "./dashboard-ui"

const selectClass =
    "h-8 rounded-lg border border-input bg-transparent px-2 text-xs font-medium outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"

export function UsersView() {
    const [tab, setTab] = React.useState("all")
    const [query, setQuery] = React.useState("")
    const [rows, setRows] = React.useState(seedUsers)

    const filtered = React.useMemo(
        () =>
            rows.filter((row) => {
                const matchesTab = tab === "all" || row.role === tab
                const haystack = `${row.name} ${row.email} ${row.role}`.toLowerCase()
                return matchesTab && haystack.includes(query.trim().toLowerCase())
            }),
        [query, rows, tab]
    )

    function changeRole(id: string, role: DashboardRole) {
        setRows((current) =>
            current.map((row) => (row.id === id ? { ...row, role } : row))
        )
        toast.success(`Role updated to ${role}`)
    }

    function toggleStatus(id: string) {
        setRows((current) =>
            current.map((row) =>
                row.id === id
                    ? {
                          ...row,
                          status:
                              row.status === "active" ? "suspended" : "active",
                      }
                    : row
            )
        )
        toast.success("Account status updated")
    }

    const columns: Column<PlatformUser>[] = [
        {
            key: "user",
            header: "User",
            render: (row) => (
                <AvatarChip
                    name={row.name}
                    tone={row.tone}
                    subtitle={row.id}
                />
            ),
        },
        {
            key: "email",
            header: "Email",
            render: (row) => (
                <span className="text-sm text-muted-foreground">
                    {row.email}
                </span>
            ),
        },
        {
            key: "role",
            header: "Role",
            render: (row) => (
                <select
                    value={row.role}
                    onChange={(event) =>
                        changeRole(row.id, event.target.value as DashboardRole)
                    }
                    className={selectClass}
                    aria-label={`Change role for ${row.name}`}
                >
                    <option value="customer">Customer</option>
                    <option value="owner">Owner</option>
                    <option value="admin">Admin</option>
                </select>
            ),
        },
        {
            key: "joined",
            header: "Registered",
            render: (row) => (
                <span className="whitespace-nowrap text-sm text-muted-foreground">
                    {row.joined}
                </span>
            ),
        },
        {
            key: "status",
            header: "Status",
            render: (row) => (
                <button
                    type="button"
                    onClick={() => toggleStatus(row.id)}
                    title="Toggle account status"
                >
                    <StatusBadge value={row.status} />
                </button>
            ),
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
                        onClick={() => toast.info("User details arrive with the API.")}
                    >
                        <Eye aria-hidden />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Remove ${row.name}`}
                        onClick={() => toast.error("Removal arrives with the API.")}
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
                eyebrow="Admin workspace"
                title="All users"
                description="Manage accounts, assign roles and keep the community healthy."
            />

            <div className="grid gap-4 sm:grid-cols-3">
                <StatCard
                    label="Total users"
                    value="1,284"
                    change={9}
                    hint="128 new this month"
                    icon={Users}
                    tone="violet"
                    spark={[980, 1040, 1090, 1150, 1190, 1240, 1284]}
                />
                <StatCard
                    label="Equipment owners"
                    value="286"
                    change={12}
                    hint="active listings"
                    icon={UserCheck}
                    tone="amber"
                    spark={[180, 198, 214, 230, 248, 268, 286]}
                />
                <StatCard
                    label="Verified accounts"
                    value="98%"
                    hint="12 need review"
                    icon={ShieldCheck}
                    tone="teal"
                    spark={[94, 95, 95, 96, 97, 97, 98]}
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
                                value: "customer",
                                label: "Customers",
                                count: rows.filter(
                                    (row) => row.role === "customer"
                                ).length,
                            },
                            {
                                value: "owner",
                                label: "Owners",
                                count: rows.filter(
                                    (row) => row.role === "owner"
                                ).length,
                            },
                            {
                                value: "admin",
                                label: "Admins",
                                count: rows.filter(
                                    (row) => row.role === "admin"
                                ).length,
                            },
                        ]}
                    />
                    <SearchInput
                        value={query}
                        onChange={setQuery}
                        placeholder="Search users..."
                    />
                </CardContent>
                <div className="border-t">
                    <DataTable
                        columns={columns}
                        data={filtered}
                        rowKey={(row) => row.id}
                        emptyLabel="No users match your filters."
                    />
                </div>
                <div className="flex items-center justify-between border-t px-4 py-3 text-xs text-muted-foreground">
                    <span>
                        Showing {filtered.length} of {rows.length} demo accounts
                    </span>
                    <span className="flex items-center gap-1">
                        <UserRound className="size-3" aria-hidden />
                        Role changes are local until the API is connected
                    </span>
                </div>
            </Card>
        </div>
    )
}
