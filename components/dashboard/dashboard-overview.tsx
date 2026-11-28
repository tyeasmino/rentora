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

import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
    currency,
    monthlyActivity,
    recentActivity,
} from "@/lib/dashboard-data"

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
    spark: number[]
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

export function DashboardOverview() {
    const { role, name } = useDashboard()
    const view = content[role]
    const firstName = name.split(" ")[0]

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
                {view.stats.map((stat) => (
                    <StatCard key={stat.label} {...stat} />
                ))}
            </div>

            <div className="grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <CardTitle>Revenue overview</CardTitle>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Monthly performance across the platform
                                </p>
                            </div>
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                                <TrendingUp className="size-3" aria-hidden />
                                +24.8%
                            </span>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-2">
                        <AreaChart
                            data={monthlyActivity}
                            xKey="month"
                            series={[
                                {
                                    key: "revenue",
                                    label: "Revenue",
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
                            A quick look at what needs your attention
                        </p>
                    </CardHeader>
                    <CardContent>
                        <DonutChart
                            segments={view.donut.segments}
                            centerLabel={view.donut.label}
                            centerValue={view.donut.value}
                        />
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <Card>
                    <CardHeader className="pb-4">
                        <CardTitle>Bookings this year</CardTitle>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Confirmed rentals month by month
                        </p>
                    </CardHeader>
                    <CardContent>
                        <BarChart
                            data={monthlyActivity}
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
                            Latest updates across your workspace
                        </p>
                    </CardHeader>
                    <CardContent className="space-y-1">
                        {recentActivity.map((item) => {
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
                        })}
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
