"use client"

import Link from "next/link"
import * as React from "react"
import { ShieldCheck } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { roleLabels, type DashboardRole } from "@/lib/dashboard"

type DashboardContextValue = {
    role: DashboardRole
    name: string
    email: string
    image?: string | null
    phone?: string | null
    address?: string | null
}

const DashboardContext = React.createContext<DashboardContextValue | null>(null)

export function DashboardProvider({
    value,
    children,
}: {
    value: DashboardContextValue
    children: React.ReactNode
}) {
    return (
        <DashboardContext.Provider value={value}>
            {children}
        </DashboardContext.Provider>
    )
}

export function useDashboard() {
    const context = React.useContext(DashboardContext)
    if (!context) {
        throw new Error("useDashboard must be used inside a DashboardProvider")
    }
    return context
}

function AccessDenied() {
    return (
        <div className="mx-auto flex min-h-[60vh] max-w-lg items-center px-4">
            <Card className="w-full text-center">
                <CardContent className="flex flex-col items-center gap-3 py-10">
                    <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                        <ShieldCheck className="size-6" aria-hidden />
                    </span>
                    <h1 className="text-xl font-semibold tracking-tight">
                        This area is restricted
                    </h1>
                    <p className="max-w-sm text-sm text-muted-foreground">
                        Your current role doesn&apos;t have access to this section.
                        Switch to the right account or head back to your overview.
                    </p>
                    <Link
                        href="/dashboard"
                        className={buttonVariants({ className: "mt-2" })}
                    >
                        Back to dashboard
                    </Link>
                </CardContent>
            </Card>
        </div>
    )
}

export function RoleGate({
    allow,
    children,
}: {
    allow: DashboardRole[]
    children: React.ReactNode
}) {
    const { role } = useDashboard()
    if (!allow.includes(role)) return <AccessDenied />
    return <>{children}</>
}

export { roleLabels }
