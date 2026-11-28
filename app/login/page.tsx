import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { AuthShell } from "@/components/auth/auth-shell"
import { LoginForm } from "@/components/auth/login-form"
import { safeNextPath } from "@/lib/auth-redirect"
import { getSessionActor } from "@/lib/session-actor"

export const metadata: Metadata = {
    title: "Log in | Rentora",
    description:
        "Log in to Rentora to manage equipment rentals, saved listings and your own listings.",
}

export default async function LoginPage({
    searchParams,
}: {
    searchParams: Promise<{ next?: string | string[] }>
}) {
    const next = safeNextPath((await searchParams).next)
    if (await getSessionActor()) redirect(next)

    return (
        <AuthShell mode="login">
            <LoginForm next={next} />
        </AuthShell>
    )
}
