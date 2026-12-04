"use client"

import * as React from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { signIn } from "@/lib/auth-client"
import { safeNextPath } from "@/lib/auth-redirect"
import { cn } from "@/lib/utils"

type GoogleAuthButtonProps = {
    mode?: "login" | "register"
    next?: string
    disabled?: boolean
}

const roleOptions: {
    value: "customer" | "owner"
    title: string
    description: string
}[] = [
    {
        value: "customer",
        title: "Customer",
        description: "Rent equipment",
    },
    {
        value: "owner",
        title: "Owner",
        description: "List your equipment",
    },
]

function GoogleIcon() {
    return (
        <svg aria-hidden viewBox="0 0 24 24" className="size-4">
            <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z"
            />
            <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.65l-3.57-2.77a6.75 6.75 0 0 1-3.71 1.06 6.49 6.49 0 0 1-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
            />
            <path
                fill="#FBBC05"
                d="M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84Z"
            />
            <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.9 10.9 0 0 0 12 1C7.7 1 3.99 3.47 2.18 7.05l3.66 2.84A6.49 6.49 0 0 1 12 5.38Z"
            />
        </svg>
    )
}

export function AuthDivider() {
    return (
        <div className="flex items-center gap-3 text-[11px] font-medium text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            or
            <span className="h-px flex-1 bg-border" />
        </div>
    )
}

export function GoogleAuthButton({
    mode = "login",
    next,
    disabled = false,
}: GoogleAuthButtonProps) {
    const [pending, setPending] = React.useState(false)
    const [role, setRole] = React.useState<"customer" | "owner">("customer")
    const destination = safeNextPath(next)

    async function updateUserRole(selectedRole: "customer" | "owner") {
        try {
            const res = await fetch("/api/user/role", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ role: selectedRole }),
            })
            if (!res.ok) {
                const err = await res.json().catch(() => ({}))
                toast.error(err.error || "Could not set account type.")
            }
        } catch {
            toast.error("Could not set account type. Please update it in profile settings.")
        }
    }

    React.useEffect(() => {
        const pendingRole = sessionStorage.getItem("pending_google_role")
        if (pendingRole && (pendingRole === "customer" || pendingRole === "owner")) {
            sessionStorage.removeItem("pending_google_role")
            updateUserRole(pendingRole as "customer" | "owner")
        }
    }, [])

    async function handleClick() {
        setPending(true)

        if (mode === "register") {
            sessionStorage.setItem("pending_google_role", role)
        }

        try {
            const { error } = await signIn.social({
                provider: "google",
                callbackURL: destination,
                newUserCallbackURL: destination,
                errorCallbackURL: mode === "register" ? "/register" : "/login",
            })

            if (error) {
                sessionStorage.removeItem("pending_google_role")
                toast.error(error.message || "Could not continue with Google.")
                setPending(false)
            }
        } catch {
            sessionStorage.removeItem("pending_google_role")
            toast.error("Could not continue with Google. Please try again.")
            setPending(false)
        }
    }

    const isRegister = mode === "register"

    return (
        <div className="w-full">
            {isRegister ? (
                <div className="grid gap-2 mb-3">
                    <label className="text-sm font-medium text-foreground">
                        Account type
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                        {roleOptions.map((option) => (
                            <Button
                                key={option.value}
                                type="button"
                                variant={role === option.value ? "default" : "outline"}
                                size="sm"
                                onClick={() => setRole(option.value)}
                                className={cn(
                                    "text-sm",
                                    role === option.value
                                        ? "bg-primary text-primary-foreground"
                                        : "hover:bg-accent"
                                )}
                            >
                                {option.title}
                            </Button>
                        ))}
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                        You can change this later in profile settings.
                    </p>
                </div>
            ) : null}

            <Button
                type="button"
                variant="outline"
                size="lg"
                className="h-11 w-full gap-2.5 shadow-none"
                onClick={handleClick}
                disabled={disabled || pending}
            >
                <GoogleIcon />
                {pending
                    ? "Connecting..."
                    : mode === "register"
                      ? "Sign up with Google"
                      : "Continue with Google"}
            </Button>
        </div>
    )
}
