"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
    AlertCircle,
    ArrowLeft,
    ArrowRight,
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
} from "lucide-react"
import { toast } from "sonner"

import { AuthDivider, GoogleAuthButton } from "@/components/auth/google-auth-button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { signIn } from "@/lib/auth-client"

export function LoginForm() {
    const router = useRouter()
    const [email, setEmail] = React.useState("")
    const [password, setPassword] = React.useState("")
    const [showPassword, setShowPassword] = React.useState(false)
    const [pending, setPending] = React.useState(false)
    const [error, setError] = React.useState<string | null>(null)

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError(null)

        if (!email.trim() || !password) {
            const message = "Please enter both your email and password."
            setError(message)
            toast.error(message)
            return
        }

        setPending(true)
        try {
            const { error: authError } = await signIn.email({
                email: email.trim(),
                password,
                rememberMe: true,
            })

            if (authError) {
                const message = authError.message || "Email or password is incorrect."
                setError(message)
                toast.error(message)
                return
            }

            toast.success("Welcome back to Rentora!")
            router.push("/dashboard")
            router.refresh()
        } catch {
            const message = "Could not sign in right now. Please try again."
            setError(message)
            toast.error(message)
        } finally {
            setPending(false)
        }
    }

    return (
        <div>
            <Card className="shadow-sm">
                <CardHeader className="gap-1.5">
                    <span className="mb-3 w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        Rentora account
                    </span>
                    <CardTitle className="text-2xl font-semibold tracking-tight">
                        Welcome back
                    </CardTitle>
                    <CardDescription>
                        Log in to manage rentals, favorites and your listings.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleSubmit} className="grid gap-5">
                        {error ? (
                            <Alert variant="destructive">
                                <AlertCircle aria-hidden />
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        ) : null}

                        <div className="grid gap-2">
                            <Label htmlFor="email">Email address</Label>
                            <div className="relative">
                                <Mail
                                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                                    aria-hidden
                                />
                                <Input
                                    id="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    className="h-11 pl-9"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="password">Password</Label>
                            <div className="relative">
                                <LockKeyhole
                                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                                    aria-hidden
                                />
                                <Input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    autoComplete="current-password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    className="h-11 pr-11 pl-9"
                                    required
                                />
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon-sm"
                                    className="absolute top-1/2 right-1.5 -translate-y-1/2 text-muted-foreground"
                                    onClick={() => setShowPassword((visible) => !visible)}
                                    aria-label={
                                        showPassword ? "Hide password" : "Show password"
                                    }
                                >
                                    {showPassword ? (
                                        <EyeOff aria-hidden />
                                    ) : (
                                        <Eye aria-hidden />
                                    )}
                                </Button>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            size="lg"
                            className="h-11 w-full shadow-sm"
                            disabled={pending}
                        >
                            {pending ? "Signing in..." : "Log in"}
                            {!pending && <ArrowRight aria-hidden />}
                        </Button>

                        <AuthDivider />
                        <GoogleAuthButton mode="login" disabled={pending} />
                    </form>
                </CardContent>

                <CardFooter className="justify-center gap-1.5 text-sm text-muted-foreground">
                    New to Rentora?
                    <Link
                        href="/register"
                        className="font-medium text-primary underline-offset-4 hover:underline"
                    >
                        Create an account
                    </Link>
                </CardFooter>
            </Card>

            <p className="mt-6 text-center">
                <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                    <ArrowLeft className="size-3.5" aria-hidden />
                    Back to home
                </Link>
            </p>
        </div>
    )
}
