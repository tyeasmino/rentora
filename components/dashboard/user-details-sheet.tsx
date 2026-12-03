"use client"

import {
    BadgeCheck,
    CalendarDays,
    Mail,
    MapPin,
    Phone,
    Shield,
    UserRound,
} from "lucide-react"

import { StatusBadge } from "@/components/dashboard/dashboard-ui"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"
import type { DashboardRole } from "@/lib/dashboard"

export type UserDetails = {
    id: string
    name: string
    email: string
    role: DashboardRole
    joined: string
    status: "active" | "suspended"
    image?: string | null
    phone?: string | null
    address?: string | null
    emailVerified?: boolean
}

function initials(name: string) {
    return name
        .split(" ")
        .filter(Boolean)
        .map((p) => p[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
}

function DetailItem({
    icon: Icon,
    label,
    value,
}: {
    icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
    label: string
    value: React.ReactNode
}) {
    return (
        <div className="flex items-start gap-3 rounded-xl border bg-muted/20 p-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-4" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
                <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                    {label}
                </p>
                <div className="mt-0.5 text-sm font-medium break-words">
                    {value || "—"}
                </div>
            </div>
        </div>
    )
}

export function UserDetailsSheet({
    user,
    open,
    onOpenChange,
}: {
    user: UserDetails | null
    open: boolean
    onOpenChange: (open: boolean) => void
}) {
    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent side="right" className="w-full sm:max-w-lg">
                {user ? (
                    <>
                        <SheetHeader className="border-b pr-12">
                            <SheetTitle>User details</SheetTitle>
                            <SheetDescription>
                                Admin view of registered account information.
                            </SheetDescription>
                        </SheetHeader>

                        <div className="flex-1 space-y-4 overflow-y-auto p-4">
                            <div className="flex items-center gap-4 rounded-2xl border bg-card p-4">
                                <Avatar className="size-14 ring-1 ring-border">
                                    {user.image ? (
                                        <AvatarImage src={user.image} alt={user.name} />
                                    ) : null}
                                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                                        {initials(user.name)}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-lg font-semibold">{user.name}</p>
                                    <p className="truncate text-sm text-muted-foreground">{user.email}</p>
                                    <div className="mt-2 flex flex-wrap gap-2">
                                        <StatusBadge value={user.role} />
                                        <StatusBadge value={user.status} />
                                        {user.emailVerified ? (
                                            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                                                <BadgeCheck className="size-3" aria-hidden />
                                                Verified
                                            </span>
                                        ) : null}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <DetailItem icon={UserRound} label="Full name" value={user.name} />
                                <DetailItem icon={Mail} label="Email" value={user.email} />
                                <DetailItem icon={Shield} label="Role" value={<span className="capitalize">{user.role}</span>} />
                                <DetailItem icon={CalendarDays} label="Registration date" value={user.joined} />
                                <DetailItem icon={Phone} label="Phone" value={user.phone || "Not provided"} />
                                <DetailItem icon={MapPin} label="Address" value={user.address || "Not provided"} />
                                <DetailItem icon={BadgeCheck} label="User ID" value={<span className="font-mono text-xs">{user.id}</span>} />
                            </div>
                        </div>
                    </>
                ) : null}
            </SheetContent>
        </Sheet>
    )
}
