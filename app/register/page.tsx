import type { Metadata } from "next"

import { AuthShell } from "@/components/auth/auth-shell"
import { RegisterForm } from "@/components/auth/register-form"

export const metadata: Metadata = {
    title: "Create account | Rentora",
    description:
        "Create a free Rentora account to rent verified equipment in taka or list your own gear.",
}

export default function RegisterPage() {
    return (
        <AuthShell mode="register">
            <RegisterForm />
        </AuthShell>
    )
}
