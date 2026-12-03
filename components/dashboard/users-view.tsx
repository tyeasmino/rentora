"use client"

import * as React from "react"
import {
    CalendarDays,
    Eye,
    Mail,
    ShieldCheck,
    Trash2,
    UserCheck,
    UserRound,
    Users,
} from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
    getAdminUsers,
    updateAdminUserRole,
    type AdminUser,
} from "@/lib/api/user"
import { type DashboardRole, normalizeRole } from "@/lib/dashboard"
import type { Tone } from "@/lib/types/equipment"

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
import { UserDetailsSheet, type UserDetails } from "./user-details-sheet"
import { UserRoleToggle } from "./user-role-toggle"

type UserRow = UserDetails & {
    tone: Tone
}

const roleTones: Record<DashboardRole, Tone> = {
    customer: "sky",
    owner: "amber",
    admin: "violet",
}

function formatDate(value: string | Date) {
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return "—"
    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    })
}

function toUserRow(user: AdminUser): UserRow {
    const role = normalizeRole(user.role)
    const name = user.name?.trim() || user.email

    return {
        id: user.id,
        name,
        email: user.email,
        role,
        joined: formatDate(user.createdAt),
        status: user.banned ? "suspended" : "active",
        tone: roleTones[role],
        image: user.image,
        phone: user.phone,
        address: user.address,
        emailVerified: Boolean(user.emailVerified),
    }
}

export function UsersView() {
    const [tab, setTab] = React.useState<"all" | DashboardRole>("all")
    const [query, setQuery] = React.useState("")
    const [rows, setRows] = React.useState<UserRow[]>([])
    const [loading, setLoading] = React.useState(true)
    const [error, setError] = React.useState<string | null>(null)
    const [busyUserId, setBusyUserId] = React.useState<string | null>(null)
    const [selected, setSelected] = React.useState<UserRow | null>(null)

    const loadUsers = React.useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            const result = await getAdminUsers()
            setRows(result.users.map(toUserRow))
        } catch (err) {
            const message =
                err instanceof Error ? err.message : "Could not load users."
            setError(message)
            setRows([])
        } finally {
            setLoading(false)
        }
    }, [])

    React.useEffect(() => {
        const run = async () => { await loadUsers() }
        void run()
    }, [loadUsers])

    const filtered = React.useMemo(() => {
        const needle = query.trim().toLowerCase()
        return rows.filter((row) => {
            const matchesTab = tab === "all" || row.role === tab
            const haystack =
                `${row.name} ${row.email} ${row.role} ${row.id} ${row.joined}`.toLowerCase()
            return matchesTab && (!needle || haystack.includes(needle))
        })
    }, [query, rows, tab])

    const stats = React.useMemo(() => {
        const total = rows.length
        const owners = rows.filter((row) => row.role === "owner").length
        const customers = rows.filter((row) => row.role === "customer").length
        const admins = rows.filter((row) => row.role === "admin").length
        const active = rows.filter((row) => row.status === "active").length
        return { total, owners, customers, admins, active }
    }, [rows])

    async function handleRoleChange(user: UserRow, nextRole: DashboardRole) {
        if (user.role === nextRole || busyUserId) return

        const previousRole = user.role
        setBusyUserId(user.id)
        setRows((current) =>
            current.map((row) =>
                row.id === user.id
                    ? { ...row, role: nextRole, tone: roleTones[nextRole] }
                    : row
            )
        )
        setSelected((current) =>
            current?.id === user.id ? { ...current, role: nextRole } : current
        )

        try {
            await updateAdminUserRole(user.id, nextRole)
            toast.success(`Role updated to ${nextRole}`)
        } catch (err) {
            setRows((current) =>
                current.map((row) =>
                    row.id === user.id
                        ? { ...row, role: previousRole, tone: roleTones[previousRole] }
                        : row
                )
            )
            setSelected((current) =>
                current?.id === user.id
                    ? { ...current, role: previousRole }
                    : current
            )
            toast.error(
                err instanceof Error ? err.message : "Could not update role."
            )
        } finally {
            setBusyUserId(null)
        }
    }

    const columns: Column<UserRow>[] = [
        {
            key: "user",
            header: "User",
            render: (row) => (
                <AvatarChip
                    name={row.name}
                    tone={row.tone}
                    subtitle={row.id}
                    src={row.image ?? undefined}
                />
            ),
        },
        {
            key: "contact",
            header: "Contact",
            render: (row) => (
                <div className="min-w-48 space-y-1">
                    <p className="flex items-center gap-1.5 text-sm text-foreground">
                        <Mail className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
                        <span className="truncate">{row.email}</span>
                    </p>
                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <CalendarDays className="size-3.5 shrink-0" aria-hidden />
                        <span>Registered {row.joined}</span>
                    </p>
                </div>
            ),
        },
        {
            key: "role",
            header: "Role",
            className: "min-w-[280px]",
            render: (row) => (
                <div className="space-y-2">
                    <UserRoleToggle
                        value={row.role}
                        ariaLabel={`Change role for ${row.name}`}
                        disabled={busyUserId === row.id}
                        onRoleChange={(nextRole) =>
                            void handleRoleChange(row, nextRole)
                        }
                    />
                    <p className="text-[11px] text-muted-foreground">
                        Changes are saved to the database.
                    </p>
                </div>
            ),
        },
        {
            key: "status",
            header: "Account",
            render: (row) => (
                <div className="space-y-1.5">
                    <StatusBadge value={row.status} />
                    <p className="text-xs text-muted-foreground capitalize">
                        {row.role} account
                    </p>
                </div>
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
                        onClick={() => setSelected(row)}
                    >
                        <Eye aria-hidden />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Manage ${row.name}`}
                        onClick={() =>
                            toast.info("Use the role toggle to change user role.")
                        }
                    >
                        <UserRound aria-hidden />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Remove ${row.name}`}
                        onClick={() =>
                            toast.error("User removal is not implemented yet.")
                        }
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

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    label="Total users"
                    value={String(stats.total)}
                    hint="Registered platform accounts"
                    icon={Users}
                    tone="violet"
                />
                <StatCard
                    label="Customers"
                    value={String(stats.customers)}
                    hint="Can browse and rent equipment"
                    icon={UserRound}
                    tone="sky"
                />
                <StatCard
                    label="Owners"
                    value={String(stats.owners)}
                    hint="Can list and manage equipment"
                    icon={UserCheck}
                    tone="amber"
                />
                <StatCard
                    label="Active accounts"
                    value={String(stats.active)}
                    hint={`${stats.admins} admin account(s)`}
                    icon={ShieldCheck}
                    tone="teal"
                />
            </div>

            <Card className="overflow-hidden">
                <CardContent className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <FilterTabs
                        value={tab}
                        onChange={setTab}
                        tabs={[
                            { value: "all", label: "All", count: rows.length },
                            { value: "customer", label: "Customers", count: stats.customers },
                            { value: "owner", label: "Owners", count: stats.owners },
                            { value: "admin", label: "Admins", count: stats.admins },
                        ]}
                    />
                    <div className="flex items-center gap-2">
                        <SearchInput
                            value={query}
                            onChange={setQuery}
                            placeholder="Search by name, email, or role..."
                        />
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => void loadUsers()}
                            disabled={loading}
                        >
                            Refresh
                        </Button>
                    </div>
                </CardContent>

                {error ? (
                    <div className="border-t px-4 py-8 text-center">
                        <p className="text-sm font-medium text-destructive">{error}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Make sure you are signed in as admin and Better Auth admin plugin is configured.
                        </p>
                        <Button
                            variant="outline"
                            size="sm"
                            className="mt-4"
                            onClick={() => void loadUsers()}
                        >
                            Try again
                        </Button>
                    </div>
                ) : (
                    <div className="border-t">
                        <DataTable
                            columns={columns}
                            data={filtered}
                            rowKey={(row) => row.id}
                            emptyLabel={
                                loading
                                    ? "Loading users..."
                                    : "No users match your filters."
                            }
                        />
                    </div>
                )}

                <div className="flex flex-col gap-2 border-t px-4 py-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                    <span>
                        {loading
                            ? "Loading users from Better Auth..."
                            : `Showing ${filtered.length} of ${rows.length} user${rows.length === 1 ? "" : "s"}`}
                    </span>
                    <span className="flex items-center gap-1.5">
                        <ShieldCheck className="size-3.5" aria-hidden />
                        Role changes sync to database. Account status is read-only.
                    </span>
                </div>
            </Card>

            <UserDetailsSheet
                user={selected}
                open={Boolean(selected)}
                onOpenChange={(open) => {
                    if (!open) setSelected(null)
                }}
            />
        </div>
    )
}
