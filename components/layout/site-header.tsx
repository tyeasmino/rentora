"use client"

import {
    ArrowRight,
    LayoutDashboard,
    LogOut,
    Menu,
    UserRound,
} from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import * as React from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button, buttonVariants } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { authClient } from "@/lib/auth-client"
import { getDashboardNav, normalizeRole } from "@/lib/dashboard"
import { isActiveLink, mainNavLinks } from "@/lib/navigation"
import { cn } from "@/lib/utils"

import { BrandLogo } from "./brand-logo"
import { ThemeToggle } from "./theme-toggle"

const roleLabels: Record<string, string> = {
    customer: "Customer",
    owner: "Owner",
    admin: "Admin",
}

export function SiteHeader() {
    const pathname = usePathname()
    const router = useRouter()
    const { data: session, isPending } = authClient.useSession()
    const user = session?.user
    const role = (user as { role?: string } | null | undefined)?.role
    const roleLabel = role
        ? (roleLabels[role] ?? role.charAt(0).toUpperCase() + role.slice(1))
        : "Customer"
    const [mobileOpen, setMobileOpen] = React.useState(false)
    const [scrolled, setScrolled] = React.useState(false)

    React.useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8)
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    const initials = (user?.name ?? user?.email ?? "R")
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()

    async function handleSignOut() {
        await authClient.signOut()
        setMobileOpen(false)
        router.push("/")
        router.refresh()
    }

    return (
        <header
            className={cn(
                "sticky top-0 z-40 w-full border-b bg-background/85 backdrop-blur-xl transition-[box-shadow,border-color] duration-200",
                scrolled ? "border-border shadow-sm" : "border-transparent"
            )}
        >
            <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
                <BrandLogo />

                <nav
                    aria-label="Main navigation"
                    className="hidden items-center gap-0.5 lg:flex"
                >
                    {mainNavLinks.map((link) => {
                        const active = isActiveLink(pathname, link.href)
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                    "relative rounded-md px-3 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                    active
                                        ? "text-primary"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                )}
                            >
                                {link.label}
                                {active && (
                                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary" />
                                )}
                            </Link>
                        )
                    })}
                </nav>

                <div className="flex items-center gap-1.5 sm:gap-2">
                    <div className="hidden items-center gap-1.5 sm:flex">
                        <ThemeToggle />

                    {isPending ? (
                        <div
                            className="h-8 w-24 animate-pulse rounded-md bg-muted"
                            aria-hidden
                        />
                    ) : user ? (
                        <>
                            <Link
                                href="/dashboard"
                                className={buttonVariants({
                                    variant: "ghost",
                                    size: "sm",
                                    className: "hidden md:inline-flex",
                                })}
                            >
                                <LayoutDashboard aria-hidden />
                                Dashboard
                            </Link>

                            <DropdownMenu>
                                <DropdownMenuTrigger
                                    render={
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="rounded-full"
                                            aria-label="Open account menu"
                                        />
                                    }
                                >
                                    <Avatar size="sm">
                                        {user.image && (
                                            <AvatarImage
                                                src={user.image}
                                                alt={user.name ?? "Profile"}
                                            />
                                        )}
                                        <AvatarFallback className="bg-primary/10 text-[11px] font-semibold text-primary">
                                            {initials}
                                        </AvatarFallback>
                                    </Avatar>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-64">
                                    <div className="flex items-center gap-2.5 px-2 py-2">
                                        <Avatar size="sm">
                                            {user.image && (
                                                <AvatarImage
                                                    src={user.image}
                                                    alt={user.name ?? "Profile"}
                                                />
                                            )}
                                            <AvatarFallback className="bg-primary/10 text-[11px] font-semibold text-primary">
                                                {initials}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-medium">
                                                {user.name ?? "Rentora user"}
                                            </p>
                                            <p className="truncate text-xs text-muted-foreground">
                                                {user.email}
                                            </p>
                                            <span className="mt-1 inline-flex w-fit rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
                                                {roleLabel}
                                            </span>
                                        </div>
                                    </div>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuGroup>
                                        <DropdownMenuLabel>Account</DropdownMenuLabel>
                                        <DropdownMenuItem render={<Link href="/dashboard" />}>
                                            <LayoutDashboard aria-hidden />
                                            Dashboard
                                        </DropdownMenuItem>
                                        <DropdownMenuItem
                                            render={<Link href="/dashboard/profile" />}
                                        >
                                            <UserRound aria-hidden />
                                            My profile
                                        </DropdownMenuItem>
                                        {getDashboardNav(normalizeRole(role))
                                            .filter(
                                                (item) =>
                                                    item.href !== "/dashboard" &&
                                                    item.href !==
                                                        "/dashboard/profile"
                                            )
                                            .map((item) => {
                                                const Icon = item.icon
                                                return (
                                                    <DropdownMenuItem
                                                        key={item.href}
                                                        render={
                                                            <Link
                                                                href={item.href}
                                                            />
                                                        }
                                                    >
                                                        <Icon aria-hidden />
                                                        {item.label}
                                                    </DropdownMenuItem>
                                                )
                                            })}
                                    </DropdownMenuGroup>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem
                                        variant="destructive"
                                        onClick={handleSignOut}
                                    >
                                        <LogOut aria-hidden />
                                        Log out
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                className={buttonVariants({
                                    variant: "ghost",
                                    size: "sm",
                                })}
                            >
                                Log in
                            </Link>
                            <Link
                                href="/register"
                                className={buttonVariants({
                                    size: "sm",
                                    className: "rounded-md px-3 shadow-sm",
                                })}
                            >
                                Get started
                                <ArrowRight aria-hidden />
                            </Link>
                        </>
                    )}
                    </div>

                    <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                        <SheetTrigger
                            render={
                                <Button
                                    variant="ghost"
                                    size="icon-lg"
                                    className="lg:hidden"
                                    aria-label="Open navigation menu"
                                />
                            }
                        >
                            <Menu className="size-5" aria-hidden />
                        </SheetTrigger>
                        <SheetContent
                            side="right"
                            className="flex w-[min(88vw,22rem)] gap-0 p-0"
                        >
                            <SheetHeader className="border-b p-5 pr-12">
                                <SheetTitle className="sr-only">
                                    Navigation menu
                                </SheetTitle>
                                <BrandLogo />
                            </SheetHeader>

                            <nav
                                aria-label="Mobile navigation"
                                className="flex flex-1 flex-col gap-1 overflow-y-auto p-4"
                            >
                                {mainNavLinks.map((link) => {
                                    const active = isActiveLink(pathname, link.href)
                                    return (
                                        <SheetClose
                                            key={link.href}
                                            render={
                                                <Link
                                                    href={link.href}
                                                    aria-current={
                                                        active ? "page" : undefined
                                                    }
                                                    className={cn(
                                                        "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                                                        active
                                                            ? "bg-primary/10 text-primary"
                                                            : "text-foreground hover:bg-muted"
                                                    )}
                                                />
                                            }
                                        >
                                            {link.label}
                                            {active && (
                                                <span
                                                    className="size-1.5 rounded-full bg-primary"
                                                    aria-hidden
                                                />
                                            )}
                                        </SheetClose>
                                    )
                                })}
                            </nav>

                            <div className="border-t p-4">
                                {isPending ? (
                                    <div className="h-10 animate-pulse rounded-md bg-muted" />
                                ) : user ? (
                                    <div className="flex flex-col gap-2">
                                        <div className="mb-1 flex items-center justify-between gap-2 rounded-lg bg-muted/60 px-3 py-2">
                                            <span className="truncate text-xs text-muted-foreground">
                                                {user.name ?? user.email}
                                            </span>
                                            <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
                                                {roleLabel}
                                            </span>
                                        </div>
                                        <SheetClose
                                            render={
                                                <Link
                                                    href="/dashboard"
                                                    className={buttonVariants({
                                                        variant: "outline",
                                                        className: "w-full justify-start",
                                                    })}
                                                />
                                            }
                                        >
                                            <LayoutDashboard aria-hidden />
                                            Dashboard
                                        </SheetClose>
                                        <Button
                                            variant="ghost"
                                            className="w-full justify-start text-destructive hover:text-destructive"
                                            onClick={handleSignOut}
                                        >
                                            <LogOut aria-hidden />
                                            Log out
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="flex flex-col gap-2">
                                        <SheetClose
                                            render={
                                                <Link
                                                    href="/login"
                                                    className={buttonVariants({
                                                        variant: "outline",
                                                        className: "w-full",
                                                    })}
                                                />
                                            }
                                        >
                                            Log in
                                        </SheetClose>
                                        <SheetClose
                                            render={
                                                <Link
                                                    href="/register"
                                                    className={buttonVariants({
                                                        className: "w-full",
                                                    })}
                                                />
                                            }
                                        >
                                            Get started
                                            <ArrowRight aria-hidden />
                                        </SheetClose>
                                    </div>
                                )}
                                <div className="mt-3 flex items-center justify-between rounded-lg bg-muted/60 px-3 py-2">
                                    <span className="text-xs text-muted-foreground">
                                        Appearance
                                    </span>
                                    <ThemeToggle size="sm" />
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    )
}
