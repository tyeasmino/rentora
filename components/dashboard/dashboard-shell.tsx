"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import * as React from "react"
import { ChevronRight, LogOut, ShieldCheck, Sparkles } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInset,
    SidebarMenu,
    SidebarMenuBadge,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarTrigger,
    useSidebar,
} from "@/components/ui/sidebar"
import {
    EQUIPMENT_CHANGED_EVENT,
    getAdminEquipmentCount,
} from "@/lib/admin-equipments-api"
import { authClient } from "@/lib/auth-client"
import {
    getDashboardNav,
    normalizeRole,
    roleLabels,
    type DashboardRole,
} from "@/lib/dashboard"

import { DashboardProvider } from "./dashboard-context"
import { ProPlanCard } from "./pro-plan-card"

function ShellSkeleton() {
    return (
        <div className="min-h-[calc(100svh-4rem)] bg-muted/20 p-4 sm:p-8">
            <div className="mx-auto max-w-7xl space-y-4">
                <div className="h-8 w-56 animate-pulse rounded-lg bg-muted" />
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <div
                            key={index}
                            className="h-28 animate-pulse rounded-xl bg-muted"
                        />
                    ))}
                </div>
                <div className="h-64 animate-pulse rounded-xl bg-muted" />
            </div>
        </div>
    )
}

function SignInPrompt({ pathname }: { pathname: string }) {
    return (
        <div className="flex min-h-[calc(100svh-4rem)] items-center justify-center bg-muted/20 px-4">
            <div className="w-full max-w-sm rounded-2xl border bg-card p-8 text-center shadow-sm">
                <span className="mx-auto grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                    <ShieldCheck className="size-5" aria-hidden />
                </span>
                <h1 className="mt-4 text-xl font-semibold tracking-tight">
                    Your dashboard is waiting
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    Log in to see your role-specific workspace, rentals and
                    analytics.
                </p>
                <Link
                    href={`/login?next=${encodeURIComponent(pathname)}`}
                    className={buttonVariants({ className: "mt-6 w-full" })}
                >
                    Log in to continue
                </Link>
            </div>
        </div>
    )
}

function SidebarNav({
    role,
    pathname,
    equipmentCount,
}: {
    role: DashboardRole
    pathname: string
    equipmentCount: number | null
}) {
    const nav = getDashboardNav(role)
    const { setOpenMobile } = useSidebar()

    return (
        <SidebarGroup className="px-1">
            <SidebarGroupLabel className="px-2 text-[10px] tracking-[0.16em] uppercase">
                Workspace
            </SidebarGroupLabel>
            <SidebarGroupContent>
                <SidebarMenu>
                    {nav.map((item) => {
                        const active =
                            pathname === item.href ||
                            (item.href !== "/dashboard" &&
                                pathname.startsWith(`${item.href}/`))
                        const Icon = item.icon
                        const badge =
                            item.badge ??
                            (item.href === "/dashboard/equipment" &&
                            role === "admin"
                                ? equipmentCount
                                : undefined)

                        return (
                            <SidebarMenuItem key={item.href}>
                                <SidebarMenuButton
                                    render={
                                        <Link
                                            href={item.href}
                                            onClick={() => setOpenMobile(false)}
                                        />
                                    }
                                    isActive={active}
                                    tooltip={item.label}
                                >
                                    <Icon aria-hidden />
                                    <span className="flex-1 truncate">
                                        {item.label}
                                    </span>
                                </SidebarMenuButton>
                                {badge !== undefined && badge !== null && (
                                    <SidebarMenuBadge>{badge}</SidebarMenuBadge>
                                )}
                            </SidebarMenuItem>
                        )
                    })}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    )
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const router = useRouter()
    const { data: session, isPending } = authClient.useSession()

    const user = session?.user
    const role = normalizeRole((user as { role?: string } | null)?.role)
    const nav = getDashboardNav(role)
    const current = nav.find((item) => item.href === pathname) ?? nav[0]
    const [equipmentCount, setEquipmentCount] = React.useState<number | null>(
        null
    )

    React.useEffect(() => {
        if (role !== "admin") return

        const controller = new AbortController()

        const load = () => {
            getAdminEquipmentCount(controller.signal)
                .then((count) => setEquipmentCount(count))
                .catch(() => {
                    if (!controller.signal.aborted) setEquipmentCount(null)
                })
        }

        load()
        window.addEventListener(EQUIPMENT_CHANGED_EVENT, load)

        return () => {
            controller.abort()
            window.removeEventListener(EQUIPMENT_CHANGED_EVENT, load)
        }
    }, [role, pathname])

    async function handleSignOut() {
        await authClient.signOut()
        router.push("/")
        router.refresh()
    }

    if (isPending) return <ShellSkeleton />
    if (!user) return <SignInPrompt pathname={pathname} />

    return (
        <DashboardProvider
            value={{
                role,
                name: user.name ?? user.email ?? "Rentora user",
                email: user.email ?? "",
                image: user.image,
                phone: user.phone,
                address: user.address,
            }}
        >
            <SidebarProvider
                className="min-h-[calc(100svh-4rem)]!"
                style={{ "--sidebar-width": "15rem" } as React.CSSProperties}
            >
                <Sidebar className="top-16! bottom-auto! h-[calc(100svh-4rem)]! border-r">
                    <SidebarHeader className="gap-0 p-3">
                        <div className="flex items-center gap-3 rounded-xl border bg-background p-3 shadow-xs">
                            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
                                <Sparkles className="size-4" aria-hidden />
                            </span>
                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold">
                                    Rentora workspace
                                </p>
                                <p className="text-[11px] text-muted-foreground">
                                    {roleLabels[role]} account
                                </p>
                            </div>
                        </div>
                    </SidebarHeader>

                    <SidebarContent className="py-2">
                        <SidebarNav
                            role={role}
                            pathname={pathname}
                            equipmentCount={equipmentCount}
                        />
                    </SidebarContent>

                    <SidebarFooter className="gap-3 p-3">
                        <ProPlanCard />
                        <div className="rounded-xl border bg-linear-to-br from-primary/10 to-transparent p-3">
                            <p className="text-xs font-semibold">Need a hand?</p>
                            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                                Explore the help center for rental guides and
                                platform tips.
                            </p>
                            <Link
                                href="/how-it-works"
                                className={buttonVariants({
                                    variant: "link",
                                    size: "xs",
                                    className: "mt-1 px-0",
                                })}
                            >
                                View guide
                                <ChevronRight aria-hidden />
                            </Link>
                        </div>
                        <Button
                            variant="ghost"
                            onClick={handleSignOut}
                            className="w-full justify-start text-muted-foreground hover:text-destructive"
                        >
                            <LogOut aria-hidden />
                            Sign out
                        </Button>
                    </SidebarFooter>
                </Sidebar>

                <SidebarInset className="min-h-[calc(100svh-4rem)] bg-muted/20">
                    <div className="sticky top-16 z-30 flex h-12 items-center gap-2 border-b bg-background/85 px-4 backdrop-blur-xl lg:hidden">
                        <SidebarTrigger className="-ml-1" />
                        <span className="truncate text-sm font-medium">
                            {current.label}
                        </span>
                    </div>

                    <div className="flex-1 p-4 sm:p-6 lg:p-8">
                        {/* Align the content's right edge with the centered header
                            container (80rem minus its horizontal padding), while the
                            sidebar stays flush left. */}
                        <div className="mx-auto w-full max-w-7xl lg:!ml-auto lg:!mr-[calc((100vw_-_min(100vw,80rem))_/_2)] lg:max-w-[76rem]">
                            {children}
                        </div>
                    </div>
                </SidebarInset>
            </SidebarProvider>
        </DashboardProvider>
    )
}
