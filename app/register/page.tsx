import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { AuthShell } from "@/components/auth/auth-shell"
import { RegisterForm } from "@/components/auth/register-form"
import { safeNextPath } from "@/lib/auth-redirect"
import { getSessionActor } from "@/lib/session-actor"

export const metadata: Metadata = {
    title: "Create account | Rentora",
    description:
        "Create a free Rentora account to rent verified equipment in taka or list your own gear.",
}

export default async function RegisterPage({
    searchParams,
}: {
    searchParams: Promise<{
        next?: string | string[]
        redirectTo?: string | string[]
        redirect_to?: string | string[]
    }>
}) {
    const params = await searchParams
    const next = safeNextPath(
        params.next ?? params.redirectTo ?? params.redirect_to
    )
    if (await getSessionActor()) redirect(next)

    return (
        <AuthShell mode="register">
            <RegisterForm next={next} />
        </AuthShell>
    )
}
