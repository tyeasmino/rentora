"use client"

import * as React from "react"
import {
    AlertCircle,
    BadgeCheck,
    CheckCircle2,
    LockKeyhole,
    Mail,
    MapPin,
    Phone,
    ShieldCheck,
    UserRound,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { authClient } from "@/lib/auth-client"
import { roleLabels, rolePermissions } from "@/lib/dashboard"

import { PageHeader, StatusBadge } from "./dashboard-ui"
import { useDashboard } from "./dashboard-context"

function initialsFor(name: string) {
    return name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
}

function validImageUrl(value: string) {
    try {
        const url = new URL(value)
        return url.protocol === "http:" || url.protocol === "https:"
    } catch {
        return false
    }
}

export function ProfileView() {
    const { role, name, email, image, phone, address } = useDashboard()
    const router = useRouter()
    const { refetch: refetchSession } = authClient.useSession()
    const photoInputRef = React.useRef<HTMLInputElement>(null)

    const [form, setForm] = React.useState({
        name,
        phone: phone ?? "",
        address: address ?? "",
        image: image ?? "",
    })
    const [saving, setSaving] = React.useState(false)
    const [error, setError] = React.useState<string | null>(null)

    function update(field: keyof typeof form, value: string) {
        setForm((current) => ({ ...current, [field]: value }))
    }

    function focusPhotoInput() {
        photoInputRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center",
        })
        photoInputRef.current?.focus({ preventScroll: true })
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError(null)

        const cleanName = form.name.trim()
        const cleanImage = form.image.trim()
        const cleanPhone = form.phone.trim()
        const cleanAddress = form.address.trim()

        const fail = (message: string) => {
            setError(message)
            toast.error(message)
        }

        if (!cleanName) {
            fail("Full name is required.")
            return
        }
        if (cleanName.length > 80) {
            fail("Full name must be 80 characters or fewer.")
            return
        }
        if (cleanImage && !validImageUrl(cleanImage)) {
            fail("Profile photo URL must be a valid http(s) link.")
            return
        }
        if (cleanPhone.length > 30) {
            fail("Phone number must be 30 characters or fewer.")
            return
        }
        if (cleanAddress.length > 180) {
            fail("Address must be 180 characters or fewer.")
            return
        }

        setSaving(true)
        try {
            const { error: authError } = await authClient.updateUser({
                name: cleanName,
                image: cleanImage || null,
                phone: cleanPhone,
                address: cleanAddress,
            })

            if (authError) {
                fail(authError.message || "Could not update your profile.")
                return
            }

            await refetchSession()
            toast.success("Profile updated.")
            router.refresh()
        } catch {
            fail("Could not update your profile right now. Please try again.")
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="space-y-6">
            <PageHeader
                eyebrow={`${roleLabels[role]} workspace`}
                title="My profile"
                description="Keep your contact details up to date so renters and owners can reach you."
            />

            <div className="grid gap-4 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
                <div className="space-y-4">
                    <Card>
                        <CardContent className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center">
                            <Avatar className="size-16">
                                {form.image && (
                                    <AvatarImage src={form.image} alt={form.name} />
                                )}
                                <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">
                                    {initialsFor(form.name || "Rentora User")}
                                </AvatarFallback>
                            </Avatar>
                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <h2 className="text-lg font-semibold tracking-tight">
                                        {form.name || "Rentora user"}
                                    </h2>
                                    <StatusBadge value={role} />
                                </div>
                                <p className="mt-1 truncate text-sm text-muted-foreground">
                                    {email}
                                </p>
                            </div>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={focusPhotoInput}
                            >
                                Change photo
                            </Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <form onSubmit={handleSubmit}>
                            <CardHeader className="border-b pb-4">
                                <div className="flex items-center gap-3">
                                    <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
                                        <UserRound className="size-4" aria-hidden />
                                    </span>
                                    <div>
                                        <CardTitle>Personal information</CardTitle>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            These details appear on your bookings.
                                        </p>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="grid gap-4 pt-5 sm:grid-cols-2">
                                {error ? (
                                    <Alert
                                        variant="destructive"
                                        className="sm:col-span-2"
                                    >
                                        <AlertCircle aria-hidden />
                                        <AlertDescription>{error}</AlertDescription>
                                    </Alert>
                                ) : null}

                                <div className="space-y-2">
                                    <Label htmlFor="profile-name">Full name</Label>
                                    <Input
                                        id="profile-name"
                                        autoComplete="name"
                                        value={form.name}
                                        onChange={(event) =>
                                            update("name", event.target.value)
                                        }
                                        maxLength={80}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="profile-email">Email</Label>
                                    <Input
                                        id="profile-email"
                                        type="email"
                                        autoComplete="email"
                                        value={email}
                                        readOnly
                                        aria-describedby="profile-email-help"
                                        className="bg-muted/40"
                                    />
                                    <p
                                        id="profile-email-help"
                                        className="text-xs text-muted-foreground"
                                    >
                                        Email is used to sign in and can&apos;t be
                                        edited here.
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="profile-phone">
                                        Phone number
                                    </Label>
                                    <Input
                                        id="profile-phone"
                                        type="tel"
                                        autoComplete="tel"
                                        value={form.phone}
                                        onChange={(event) =>
                                            update("phone", event.target.value)
                                        }
                                        placeholder="+880 1XXX XXXXXX"
                                        maxLength={30}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="profile-address">Address</Label>
                                    <Input
                                        id="profile-address"
                                        autoComplete="street-address"
                                        value={form.address}
                                        onChange={(event) =>
                                            update("address", event.target.value)
                                        }
                                        placeholder="House, street, city"
                                        maxLength={180}
                                    />
                                </div>
                                <div className="space-y-2 sm:col-span-2">
                                    <Label htmlFor="profile-image">Photo URL</Label>
                                    <Input
                                        id="profile-image"
                                        ref={photoInputRef}
                                        type="url"
                                        inputMode="url"
                                        autoComplete="url"
                                        value={form.image}
                                        onChange={(event) =>
                                            update("image", event.target.value)
                                        }
                                        placeholder="https://... or an imgbb link"
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        Leave blank to use the default avatar.
                                    </p>
                                </div>
                            </CardContent>
                            <div className="flex justify-end border-t bg-muted/40 px-4 py-3">
                                <Button type="submit" disabled={saving}>
                                    {saving ? "Saving..." : "Save changes"}
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>

                <div className="space-y-4">
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle>Account overview</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <div className="flex items-center gap-3">
                                <Mail
                                    className="size-4 text-muted-foreground"
                                    aria-hidden
                                />
                                <span className="min-w-0 truncate">{email}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone
                                    className="size-4 text-muted-foreground"
                                    aria-hidden
                                />
                                <span>
                                    {form.phone || "No phone number added"}
                                </span>
                            </div>
                            <div className="flex items-center gap-3">
                                <MapPin
                                    className="size-4 text-muted-foreground"
                                    aria-hidden
                                />
                                <span className="min-w-0 truncate">
                                    {form.address || "No address added"}
                                </span>
                            </div>
                            <div className="flex items-center gap-3">
                                <BadgeCheck
                                    className="size-4 text-emerald-500"
                                    aria-hidden
                                />
                                <span>Identity verified</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-3">
                            <div className="flex items-center gap-2">
                                <ShieldCheck
                                    className="size-4 text-primary"
                                    aria-hidden
                                />
                                <CardTitle>
                                    {roleLabels[role]} permissions
                                </CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2.5">
                                {rolePermissions[role].map((permission) => (
                                    <li
                                        key={permission}
                                        className="flex items-start gap-2 text-sm text-muted-foreground"
                                    >
                                        <CheckCircle2
                                            className="mt-0.5 size-4 shrink-0 text-primary"
                                            aria-hidden
                                        />
                                        {permission}
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle>Security</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex items-start gap-3">
                                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                                    <LockKeyhole className="size-4" aria-hidden />
                                </span>
                                <p className="text-xs leading-relaxed text-muted-foreground">
                                    Your password is hashed and managed securely
                                    by Better Auth. Sign out from the dashboard
                                    sidebar when using a shared device.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
