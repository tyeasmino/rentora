"use client"

import {
    AlertCircle,
    ArrowLeft,
    ArrowRight,
    Check,
    Circle,
    Eye,
    EyeOff,
    ImagePlus,
    LockKeyhole,
    Mail,
    ShieldCheck,
    Store,
    UserRound,
    type LucideIcon,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import * as React from "react"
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { signUp } from "@/lib/auth-client"
import { safeNextPath } from "@/lib/auth-redirect"
import { cn } from "@/lib/utils"

type UserRole = "customer" | "owner" | "admin"

const visuallyHiddenRadioStyle: React.CSSProperties = {
    position: "absolute",
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    border: 0,
}

const roleOptions: {
    value: UserRole
    title: string
    description: string
    icon: LucideIcon
}[] = [
        {
            value: "customer",
            title: "Customer",
            description: "Rent equipment",
            icon: UserRound,
        },
        {
            value: "owner",
            title: "Owner",
            description: "List your equipment",
            icon: Store,
        },
        {
            value: "admin",
            title: "Admin",
            description: "Manage the platform",
            icon: ShieldCheck,
        },
    ]

export function RegisterForm({ next }: { next?: string }) {
    const router = useRouter()
    const destination = safeNextPath(next)
    const [name, setName] = React.useState("")
    const [email, setEmail] = React.useState("")
    const [password, setPassword] = React.useState("")
    const [role, setRole] = React.useState<UserRole>("customer")
    const [imageUrl, setImageUrl] = React.useState("")
    const [showPassword, setShowPassword] = React.useState(false)
    const [pending, setPending] = React.useState(false)
    const [error, setError] = React.useState<string | null>(null)

    const passwordRules = [
        { label: "Min. 6 characters", met: password.length >= 6 },
        { label: "One uppercase", met: /[A-Z]/.test(password) },
        { label: "One lowercase", met: /[a-z]/.test(password) },
    ]
    const metCount = passwordRules.filter((rule) => rule.met).length
    const passwordValid = metCount === passwordRules.length

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError(null)

        const fail = (message: string) => {
            setError(message)
            toast.error(message)
        }

        if (!name.trim() || !email.trim() || !password) {
            fail("Please complete all required fields.")
            return
        }

        if (!role) {
            fail("Please choose an account type.")
            return
        }

        if (!passwordValid) {
            fail(
                "Password must be at least 6 characters and include one uppercase and one lowercase letter."
            )
            return
        }

        const trimmedImage = imageUrl.trim()
        if (trimmedImage) {
            try {
                const url = new URL(trimmedImage)
                if (url.protocol !== "http:" && url.protocol !== "https:") {
                    throw new Error("Invalid protocol")
                }
            } catch {
                fail("Profile photo URL must be a valid http(s) link.")
                return
            }
        }

        setPending(true)
        try {
            const { error: authError } = await signUp.email({
                name: name.trim(),
                email: email.trim(),
                password,
                role,
                ...(trimmedImage ? { image: trimmedImage } : {}),
            })

            if (authError) {
                fail(authError.message || "Could not create your account.")
                return
            }

            toast.success("Account created. Welcome to Rentora!")
            router.push(destination)
            router.refresh()
        } catch {
            fail("Could not create your account right now. Please try again.")
        } finally {
            setPending(false)
        }
    }

    return (
        <div>
            <Card className="shadow-sm">
                <CardHeader className="gap-1.5">
                    <span className="mb-3 w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        Free to join
                    </span>
                    <CardTitle className="text-2xl font-semibold tracking-tight">
                        Create your account
                    </CardTitle>
                    <CardDescription>
                        Rent equipment or list your own — start in under a minute.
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
                            <Label htmlFor="name">Full name</Label>
                            <div className="relative">
                                <UserRound
                                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                                    aria-hidden
                                />
                                <Input
                                    id="name"
                                    type="text"
                                    autoComplete="name"
                                    placeholder="e.g. Rahim Ahmed"
                                    value={name}
                                    onChange={(event) => setName(event.target.value)}
                                    className="h-11 pl-9"
                                    required
                                />
                            </div>
                        </div>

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
                            <Label id="account-type-label">Account type</Label>
                            <RadioGroup
                                value={role}
                                onValueChange={(value) => setRole(value as UserRole)}
                                aria-labelledby="account-type-label"
                                className="grid grid-cols-1 gap-2 sm:grid-cols-3"
                            >
                                {roleOptions.map((option) => {
                                    const Icon = option.icon
                                    const selected = role === option.value

                                    return (
                                        <Label
                                            key={option.value}
                                            htmlFor={`role-${option.value}`}
                                            className={cn(
                                                "flex cursor-pointer items-center gap-2.5 rounded-md border p-2.5 font-normal transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                                                selected &&
                                                "border-primary/50 bg-primary/5 ring-1 ring-primary/30"
                                            )}
                                        >
                                            <RadioGroupItem
                                                value={option.value}
                                                id={`role-${option.value}`}
                                                style={visuallyHiddenRadioStyle}
                                            />
                                            <span
                                                className={cn(
                                                    "grid size-8 shrink-0 place-items-center rounded-md border bg-background text-muted-foreground transition-colors",
                                                    selected &&
                                                    "border-primary/30 bg-primary/10 text-primary"
                                                )}
                                            >
                                                <Icon className="size-4" aria-hidden />
                                            </span>

                                            <span className="text-sm font-medium text-foreground">
                                                {option.title}
                                            </span>

                                        </Label>
                                    )
                                })}
                            </RadioGroup>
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
                                    autoComplete="new-password"
                                    placeholder="e.g. Rahim@2026"
                                    minLength={6}
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    aria-describedby="password-rules"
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
                            <div
                                id="password-rules"
                                aria-label="Password requirements"
                                className="grid grid-cols-1 gap-2 sm:grid-cols-3"
                            >
                                {passwordRules.map((rule) => (
                                    <Card
                                        key={rule.label}
                                        size="sm"
                                        className={cn(
                                            "gap-0 rounded-md px-2 py-2 shadow-none transition-colors",
                                            rule.met && "bg-emerald-500/5 ring-emerald-500/40"
                                        )}
                                    >
                                        <div className="flex items-center gap-1">
                                            <span
                                                className={cn(
                                                    "grid size-3.5 shrink-0 place-items-center rounded-full border text-muted-foreground",
                                                    rule.met &&
                                                    "border-emerald-600 bg-emerald-600 text-white"
                                                )}
                                            >
                                                {rule.met ? (
                                                    <Check className="size-2.5" aria-hidden />
                                                ) : (
                                                    <Circle
                                                        className="size-1.5 fill-current"
                                                        aria-hidden
                                                    />
                                                )}
                                            </span>
                                            <span
                                                className={cn(
                                                    "whitespace-nowrap text-[11px] font-medium text-muted-foreground",
                                                    rule.met &&
                                                    "text-emerald-700 dark:text-emerald-400"
                                                )}
                                            >
                                                {rule.label}
                                            </span>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="image">Profile photo URL</Label>
                            <div className="relative">
                                <ImagePlus
                                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                                    aria-hidden
                                />
                                <Input
                                    id="image"
                                    name="image"
                                    type="url"
                                    inputMode="url"
                                    autoComplete="url"
                                    placeholder="https://example.com/photo.jpg"
                                    value={imageUrl}
                                    onChange={(event) => setImageUrl(event.target.value)}
                                    className="h-11 pl-9"
                                />
                            </div>
                            <p className="text-xs leading-relaxed text-muted-foreground">
                                Optional — leave blank to use the default avatar.
                            </p>
                        </div>

                        <Button
                            type="submit"
                            size="lg"
                            className="h-11 w-full shadow-sm"
                            disabled={pending}
                        >
                            {pending ? "Creating account..." : "Create account"}
                            {!pending && <ArrowRight aria-hidden />}
                        </Button>

                        <AuthDivider />
                        <GoogleAuthButton
                            mode="register"
                            next={destination}
                            disabled={pending}
                        />
                    </form>
                </CardContent>

                <CardFooter className="justify-center gap-1.5 text-sm text-muted-foreground">
                    Already have an account?
                    <Link
                        href={`/login?next=${encodeURIComponent(destination)}`}
                        className="font-medium text-primary underline-offset-4 hover:underline"
                    >
                        Log in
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
