"use client"

import * as React from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { signIn } from "@/lib/auth-client"
import { safeNextPath } from "@/lib/auth-redirect"

type GoogleAuthButtonProps = {
    mode?: "login" | "register"
    next?: string
    disabled?: boolean
}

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
    const destination = safeNextPath(next)

    async function handleClick() {
        setPending(true)

        try {
            const { error } = await signIn.social({
                provider: "google",
                callbackURL: destination,
                newUserCallbackURL: destination,
                errorCallbackURL: mode === "register" ? "/register" : "/login",
            })

            if (error) {
                toast.error(error.message || "Could not continue with Google.")
                setPending(false)
            }
        } catch {
            toast.error("Could not continue with Google. Please try again.")
            setPending(false)
        }
    }

    return (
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
    )
}
