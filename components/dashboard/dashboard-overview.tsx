"use client"

import {
    ArrowRight,
    Boxes,
    CalendarCheck,
    CalendarPlus,
    CheckCircle2,
    ClipboardList,
    Clock,
    CreditCard,
    Heart,
    PlusCircle,
    Sparkles,
    Star,
    TrendingUp,
    UserPlus,
    Users,
    Wallet,
    Wrench,
    type LucideIcon,
} from "lucide-react"
import Link from "next/link"
import * as React from "react"

import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
    currency,
    monthlyActivity,
    recentActivity,
} from "@/lib/dashboard-data"
import { getBookings } from "@/lib/booking-api"
import { getFavoriteIds } from "@/lib/favorites-api"
import type { Booking } from "@/lib/types/booking"

import { AreaChart, BarChart, DonutChart } from "./charts"
import { useDashboard } from "./dashboard-context"
import {
    PageHeader,
    SectionHeader,
    StatCard,
    StatusBadge,
    ToneTile,
} from "./dashboard-ui"

type Stat = {
    label: string
    value: string
    change?: number
    hint?: string
    icon: LucideIcon
    tone: "violet" | "sky" | "teal" | "amber" | "rose" | "lime"
    spark?: number[]
}

type Action = {
    title: string
    description: string
    href: string
    icon: LucideIcon
    tone: "violet" | "sky" | "teal" | "amber" | "rose" | "lime"
}

const content: Record<
    "customer" | "owner" | "admin",
    {
        eyebrow: string
        title: string
        description: string
        stats: Stat[]
        actions: Action[]
        donut: {
            label: string
            value: string
            segments: { label: string; value: number; color: string }[]
        }
    }
> = {
    customer: {
        eyebrow: "Customer workspace",
        title: "Your rentals, all in one place",
        description:
            "Track active bookings, revisit saved equipment and jump back into your next rental.",
        stats: [
            {
                label: "Total rentals",
                value: "12",
                change: 18,
                hint: "vs last month",
                icon: ClipboardList,
                tone: "violet",
                spark: [8, 11, 9, 14, 12, 17, 19],
            },
            {
                label: "Active now",
                value: "3",
                hint: "2 starting this week",
                icon: CalendarCheck,
                tone: "sky",
                spark: [1, 2, 2, 3, 2, 4, 3],
            },
            {
                label: "Saved favorites",
                value: "6",
                change: 12,
                hint: "items shortlisted",
                icon: Heart,
                tone: "rose",
                spark: [2, 3, 3, 4, 4, 5, 6],
            },
            {
                label: "Total spent",
                value: currency(2470),
                change: 8,
                hint: "lifetime rentals",
                icon: Wallet,
                tone: "teal",
                spark: [320, 460, 410, 620, 580, 740, 810],
            },
        ],
        actions: [
            {
                title: "Take a rental",
                description: "Pick gear, set dates and send a request.",
                href: "/dashboard/rent",
                icon: CalendarPlus,
                tone: "violet",
            },
            {
                title: "My rentals",
                description: "Review dates, payments and statuses.",
                href: "/dashboard/rentals",
                icon: ClipboardList,
                tone: "sky",
            },
            {
                title: "Favorites",
                description: "Pick up where you left off.",
                href: "/dashboard/favorites",
                icon: Heart,
                tone: "rose",
            },
        ],
        donut: {
            label: "Rentals",
            value: "12",
            segments: [
                { label: "Completed", value: 8, color: "var(--chart-3)" },
                { label: "Confirmed", value: 3, color: "var(--chart-1)" },
                { label: "Needs attention", value: 1, color: "var(--chart-5)" },
            ],
        },
    },
    owner: {
        eyebrow: "Owner workspace",
        title: "Grow your rental business",
        description:
            "See how your equipment is performing, review new requests and keep your listings fresh.",
        stats: [
            {
                label: "Listed equipment",
                value: "6",
                change: 20,
                hint: "2 awaiting review",
                icon: Wrench,
                tone: "amber",
                spark: [2, 3, 3, 4, 5, 5, 6],
            },
            {
                label: "Active rentals",
                value: "9",
                change: 14,
                hint: "3 new requests",
                icon: CalendarCheck,
                tone: "sky",
                spark: [3, 4, 4, 6, 5, 8, 9],
            },
            {
                label: "Earnings this month",
                value: currency(3180),
                change: 22,
                hint: "vs last month",
                icon: Wallet,
                tone: "teal",
                spark: [1400, 1680, 1520, 2100, 2350, 2800, 3180],
            },
            {
                label: "Average rating",
                value: "4.9",
                hint: "from 128 reviews",
                icon: Star,
                tone: "violet",
                spark: [4.6, 4.7, 4.7, 4.8, 4.8, 4.9, 4.9],
            },
        ],
        actions: [
            {
                title: "Add equipment",
                description: "List a new item for rent.",
                href: "/dashboard/add-equipment",
                icon: PlusCircle,
                tone: "violet",
            },
            {
                title: "My equipment",
                description: "Update price and availability.",
                href: "/dashboard/equipment",
                icon: Wrench,
                tone: "amber",
            },
            {
                title: "Rental requests",
                description: "Confirm or decline bookings.",
                href: "/dashboard/equipment-rentals",
                icon: CalendarCheck,
                tone: "sky",
            },
        ],
        donut: {
            label: "Equipment",
            value: "6",
            segments: [
                { label: "Approved", value: 4, color: "var(--chart-3)" },
                { label: "Pending", value: 2, color: "var(--chart-4)" },
                { label: "Rejected", value: 1, color: "var(--chart-5)" },
            ],
        },
    },
    admin: {
        eyebrow: "Admin workspace",
        title: "Platform at a glance",
        description:
            "Monitor growth, clear the approval queue and keep every rental running smoothly.",
        stats: [
            {
                label: "Total users",
                value: "1,284",
                change: 9,
                hint: "128 new this month",
                icon: Users,
                tone: "violet",
                spark: [980, 1040, 1090, 1150, 1190, 1240, 1284],
            },
            {
                label: "Equipment listed",
                value: "348",
                change: 15,
                hint: "4 need approval",
                icon: Boxes,
                tone: "sky",
                spark: [210, 235, 252, 278, 301, 326, 348],
            },
            {
                label: "Total revenue",
                value: currency(48920),
                change: 24,
                hint: "all-time bookings",
                icon: Wallet,
                tone: "teal",
                spark: [21000, 26000, 31000, 35500, 40200, 45000, 48920],
            },
            {
                label: "Completed rentals",
                value: "2,406",
                change: 11,
                hint: "92% success rate",
                icon: CheckCircle2,
                tone: "lime",
                spark: [1200, 1450, 1620, 1850, 2050, 2250, 2406],
            },
        ],
        actions: [
            {
                title: "All users",
                description: "Manage accounts and roles.",
                href: "/dashboard/users",
                icon: UserPlus,
                tone: "violet",
            },
            {
                title: "All equipment",
                description: "Approve pending listings.",
                href: "/dashboard/equipment",
                icon: Boxes,
                tone: "sky",
            },
            {
                title: "All rentals",
                description: "Monitor every booking.",
                href: "/dashboard/rentals",
                icon: ClipboardList,
                tone: "teal",
            },
        ],
        donut: {
            label: "Equipment",
            value: "348",
            segments: [
                { label: "Approved", value: 312, color: "var(--chart-3)" },
                { label: "Pending", value: 4, color: "var(--chart-4)" },
                { label: "Rejected", value: 32, color: "var(--chart-5)" },
            ],
        },
    },
}

const activityIcons: Record<string, LucideIcon> = {
    booking: CalendarCheck,
    payment: CreditCard,
    approval: Clock,
    user: UserPlus,
}

function bookingDate(booking: Booking) {
    const raw = booking.createdAt || booking.startDate
    const date = new Date(raw)
    return Number.isNaN(date.getTime()) ? null : date
}

function timeAgo(value?: string) {
    if (!value) return "Recently"
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return "Recently"

    const diff = Math.max(0, Date.now() - date.getTime())
    const minutes = Math.floor(diff / 60_000)
    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes} min ago`

    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`

    const days = Math.floor(hours / 24)
    if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`

    return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short" })
}

function monthlyFromBookings(bookings: Booking[], months = 6) {
    const now = new Date()

    return Array.from({ length: months }, (_, index) => {
        const month = new Date(
            now.getFullYear(),
            now.getMonth() - (months - 1 - index),
            1
        )
        const inMonth = bookings.filter((booking) => {
            const date = bookingDate(booking)
            return (
                date !== null &&
                date.getFullYear() === month.getFullYear() &&
                date.getMonth() === month.getMonth()
            )
        })

        return {
            month: month.toLocaleDateString("en-US", { month: "short" }),
            bookings: inMonth.length,
            revenue: inMonth
                .filter((booking) => booking.paymentStatus === "paid")
                .reduce(
                    (total, booking) =>
                        total + (Number(booking.totalAmount) || 0),
                    0
                ),
        }
    })
}

export function DashboardOverview() {
    const { role, name } = useDashboard()
    const view = content[role]
    const isCustomer = role === "customer"
    const firstName = name.split(" ")[0]
    const [favoriteCount, setFavoriteCount] = React.useState<number | null>(null)
    const [bookings, setBookings] = React.useState<Booking[]>([])
    const [bookingsLoading, setBookingsLoading] = React.useState(isCustomer)
    const [bookingsError, setBookingsError] = React.useState<string | null>(null)

    React.useEffect(() => {
        if (role !== "customer") return

        let active = true
        const controller = new AbortController()

        getBookings("mine")
            .then((result) => {
                if (!active) return
                setBookings(result.items)
                setBookingsError(result.error)
            })
            .finally(() => {
                if (active) setBookingsLoading(false)
            })

        getFavoriteIds(controller.signal)
            .then((ids) => {
                if (active) setFavoriteCount(ids.length)
            })
            .catch(() => {
                if (active) setFavoriteCount(null)
            })

        return () => {
            active = false
            controller.abort()
        }
    }, [role])

    const summary = React.useMemo(() => {
        const today = new Date()
        today.setHours(0, 0, 0, 0)

        const completed = bookings.filter(
            (booking) => booking.bookingStatus === "completed"
        ).length
        const confirmed = bookings.filter(
            (booking) => booking.bookingStatus === "confirmed"
        ).length
        const pending = bookings.filter(
            (booking) => booking.bookingStatus === "pending"
        ).length
        const cancelled = bookings.filter(
            (booking) => booking.bookingStatus === "cancelled"
        ).length

        const active = bookings.filter((booking) => {
            if (booking.bookingStatus !== "confirmed") return false
            const end = new Date(booking.endDate)
            return !Number.isNaN(end.getTime()) && end >= today
        }).length

        const paid = bookings.filter(
            (booking) => booking.paymentStatus === "paid"
        )

        const activity = [...bookings]
            .sort(
                (a, b) =>
                    (bookingDate(b)?.getTime() ?? 0) -
                    (bookingDate(a)?.getTime() ?? 0)
            )
            .slice(0, 4)
            .map((booking) => {
                const paidNow = booking.paymentStatus === "paid"
                const cancelledNow = booking.bookingStatus === "cancelled"
                const days = booking.days || 1

                return {
                    id: booking.id,
                    kind: paidNow ? ("payment" as const) : ("booking" as const),
                    title: cancelledNow
                        ? "Rental cancelled"
                        : paidNow
                          ? "Payment received"
                          : "Booking placed",
                    detail: `${booking.equipmentName} · ${days} day${
                        days === 1 ? "" : "s"
                    }`,
                    time: timeAgo(booking.createdAt || booking.startDate),
                }
            })

        return {
            total: bookings.length,
            completed,
            confirmed,
            pending,
            cancelled,
            active,
            paidCount: paid.length,
            totalSpent: paid.reduce(
                (total, booking) =>
                    total + (Number(booking.totalAmount) || 0),
                0
            ),
            monthly: monthlyFromBookings(bookings),
            activity,
        }
    }, [bookings])

    const customerStats: Stat[] = [
        {
            label: "Total rentals",
            value: bookingsLoading ? "—" : String(summary.total),
            hint: bookingsLoading
                ? "loading rentals"
                : `${summary.completed} completed`,
            icon: ClipboardList,
            tone: "violet",
            spark: bookingsLoading
                ? undefined
                : summary.monthly.map((item) => item.bookings),
        },
        {
            label: "Active now",
            value: bookingsLoading ? "—" : String(summary.active),
            hint: bookingsLoading
                ? "loading rentals"
                : `${summary.pending} pending request${
                      summary.pending === 1 ? "" : "s"
                  }`,
            icon: CalendarCheck,
            tone: "sky",
        },
        {
            label: "Saved favorites",
            value: favoriteCount === null ? "—" : String(favoriteCount),
            hint:
                favoriteCount === null
                    ? "loading favorites"
                    : favoriteCount === 1
                      ? "item shortlisted"
                      : "items shortlisted",
            icon: Heart,
            tone: "rose",
        },
        {
            label: "Total spent",
            value: bookingsLoading ? "—" : currency(summary.totalSpent),
            hint: bookingsLoading
                ? "loading payments"
                : `${summary.paidCount} paid rental${
                      summary.paidCount === 1 ? "" : "s"
                  }`,
            icon: Wallet,
            tone: "teal",
            spark: bookingsLoading
                ? undefined
                : summary.monthly.map((item) => item.revenue),
        },
    ]

    const stats = isCustomer ? customerStats : view.stats

    const donut = isCustomer
        ? {
              label: "Rentals",
              value: bookingsLoading ? "—" : String(summary.total),
              segments: [
                  {
                      label: "Completed",
                      value: summary.completed,
                      color: "var(--chart-3)",
                  },
                  {
                      label: "Confirmed",
                      value: summary.confirmed,
                      color: "var(--chart-1)",
                  },
                  {
                      label: "Pending",
                      value: summary.pending,
                      color: "var(--chart-4)",
                  },
                  {
                      label: "Cancelled",
                      value: summary.cancelled,
                      color: "var(--chart-5)",
                  },
              ],
          }
        : view.donut

    const chartData = isCustomer ? summary.monthly : monthlyActivity
    const activity = isCustomer ? summary.activity : recentActivity

    return (
        <div className="space-y-6">
            <PageHeader
                eyebrow={view.eyebrow}
                title={`Welcome back, ${firstName}`}
                description={view.description}
            >
                <Link
                    href={view.actions[0].href}
                    className={buttonVariants({})}
                >
                    {view.actions[0].title}
                    <ArrowRight aria-hidden />
                </Link>
            </PageHeader>

            <div className="relative overflow-hidden rounded-2xl border bg-linear-to-br from-primary/12 via-primary/5 to-transparent p-5 sm:p-6">
                <span className="absolute -top-16 -right-10 size-56 rounded-full bg-primary/10 blur-3xl" />
                <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-4">
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                            <Sparkles className="size-5" aria-hidden />
                        </span>
                        <div>
                            <p className="text-sm font-semibold">
                                {view.title}
                            </p>
                            <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                                Here&apos;s what&apos;s happening in your Rentora
                                workspace today.
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <StatusBadge value={role} />
                        <span className="text-xs text-muted-foreground">
                            Live overview
                        </span>
                    </div>
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                    <StatCard key={stat.label} {...stat} />
                ))}
            </div>

            <div className="grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <CardTitle>
                                    {isCustomer
                                        ? "Spending overview"
                                        : "Revenue overview"}
                                </CardTitle>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    {isCustomer
                                        ? "Your rental spend, month by month"
                                        : "Monthly performance across the platform"}
                                </p>
                            </div>
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                                <TrendingUp className="size-3" aria-hidden />
                                {isCustomer ? "Live" : "+24.8%"}
                            </span>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-2">
                        <AreaChart
                            data={chartData}
                            xKey="month"
                            series={[
                                {
                                    key: "revenue",
                                    label: isCustomer ? "Spend" : "Revenue",
                                    color: "var(--chart-1)",
                                },
                            ]}
                        />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-4">
                        <CardTitle>Status breakdown</CardTitle>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {isCustomer
                                ? "Your bookings by status"
                                : "A quick look at what needs your attention"}
                        </p>
                    </CardHeader>
                    <CardContent>
                        <DonutChart
                            segments={donut.segments}
                            centerLabel={donut.label}
                            centerValue={donut.value}
                        />
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <Card>
                    <CardHeader className="pb-4">
                        <CardTitle>
                            {isCustomer ? "Rentals this year" : "Bookings this year"}
                        </CardTitle>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {isCustomer
                                ? "Your bookings month by month"
                                : "Confirmed rentals month by month"}
                        </p>
                    </CardHeader>
                    <CardContent>
                        <BarChart
                            data={chartData}
                            xKey="month"
                            valueKey="bookings"
                            color="var(--chart-2)"
                        />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle>Recent activity</CardTitle>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {isCustomer
                                ? "Your latest rental updates"
                                : "Latest updates across your workspace"}
                        </p>
                    </CardHeader>
                    <CardContent className="space-y-1">
                        {isCustomer &&
                        !bookingsLoading &&
                        activity.length === 0 ? (
                            <div className="rounded-lg border border-dashed bg-muted/20 px-4 py-8 text-center">
                                <p className="text-sm text-muted-foreground">
                                    {bookingsError ??
                                        "No rentals yet. Browse equipment to make your first booking."}
                                </p>
                                <Link
                                    href="/equipment"
                                    className={buttonVariants({
                                        variant: "outline",
                                        size: "sm",
                                        className: "mt-3",
                                    })}
                                >
                                    Browse equipment
                                </Link>
                            </div>
                        ) : (
                            activity.map((item) => {
                                const Icon = activityIcons[item.kind]
                                return (
                                    <div
                                        key={item.id}
                                        className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-muted/50"
                                    >
                                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                                            <Icon className="size-4" aria-hidden />
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-medium">
                                                {item.title}
                                            </p>
                                            <p className="truncate text-xs text-muted-foreground">
                                                {item.detail}
                                            </p>
                                        </div>
                                        <span className="shrink-0 text-[11px] text-muted-foreground">
                                            {item.time}
                                        </span>
                                    </div>
                                )
                            })
                        )}
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-4">
                <SectionHeader
                    title="Quick actions"
                    description="The most useful next steps for your role."
                />
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {view.actions.map((action) => {
                        const Icon = action.icon
                        return (
                            <Link
                                key={action.title}
                                href={action.href}
                                className="group rounded-xl border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                            >
                                <ToneTile
                                    tone={action.tone}
                                    icon={Icon}
                                    className="mb-3 h-24 rounded-lg"
                                />
                                <div className="flex items-start justify-between gap-2">
                                    <div>
                                        <p className="font-medium">
                                            {action.title}
                                        </p>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {action.description}
                                        </p>
                                    </div>
                                    <ArrowRight
                                        className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                                        aria-hidden
                                    />
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
