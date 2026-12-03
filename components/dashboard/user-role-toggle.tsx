"use client"

import * as React from "react"
import { Shield, Store, UserRound } from "lucide-react"

import type { DashboardRole } from "@/lib/dashboard"
import { cn } from "@/lib/utils"

type RoleOption = {
    value: DashboardRole
    label: string
    icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
}

const roleOptions: RoleOption[] = [
    { value: "customer", label: "Customer", icon: UserRound },
    { value: "owner", label: "Owner", icon: Store },
    { value: "admin", label: "Admin", icon: Shield },
]

const roleStyles: Record<DashboardRole, string> = {
    customer:
        "data-[active=true]:border-sky-500/30 data-[active=true]:bg-sky-500/10 data-[active=true]:text-sky-700 dark:data-[active=true]:text-sky-300",
    owner:
        "data-[active=true]:border-amber-500/30 data-[active=true]:bg-amber-500/10 data-[active=true]:text-amber-700 dark:data-[active=true]:text-amber-300",
    admin:
        "data-[active=true]:border-violet-500/30 data-[active=true]:bg-violet-500/10 data-[active=true]:text-violet-700 dark:data-[active=true]:text-violet-300",
}

export function UserRoleToggle({
    value,
    onRoleChange,
    disabled = false,
    ariaLabel,
}: {
    value: DashboardRole
    onRoleChange?: (role: DashboardRole) => void
    disabled?: boolean
    ariaLabel: string
}) {
    return (
        <div
            role="radiogroup"
            aria-label={ariaLabel}
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border bg-muted/30 p-1"
        >
            {roleOptions.map((option) => {
                const active = option.value === value
                const Icon = option.icon

                return (
                    <button
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        data-active={active}
                        disabled={disabled}
                        onClick={() => onRoleChange?.(option.value)}
                        className={cn(
                            "inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-all",
                            "hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                            "disabled:pointer-events-none disabled:opacity-50",
                            active && "bg-background shadow-xs",
                            roleStyles[option.value]
                        )}
                    >
                        <Icon className="size-3.5" aria-hidden />
                        <span>{option.label}</span>
                    </button>
                )
            })}
        </div>
    )
}
