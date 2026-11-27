import type { Metadata } from "next"

import { AuthShell } from "@/components/auth/auth-shell"
import { LoginForm } from "@/components/auth/login-form"

export const metadata: Metadata = {
    title: "Log in | Rentora",
    description:
        "Log in to Rentora to manage equipment rentals, saved listings and your own listings.",
}

export default function LoginPage() {
    return (
        <AuthShell mode="login">
            <LoginForm />
        </AuthShell>
    )
}
