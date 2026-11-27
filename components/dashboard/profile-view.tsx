"use client"

import * as React from "react"
import {
    BadgeCheck,
    CheckCircle2,
    LockKeyhole,
    Mail,
    MapPin,
    Phone,
    ShieldCheck,
    UserRound,
} from "lucide-react"
import { toast } from "sonner"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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

export function ProfileView() {
    const { role, name, email, image } = useDashboard()
    const [form, setForm] = React.useState({
        name,
        email,
        phone: "+1 555 0142",
        address: "121 Green Avenue, Suite 4B",
        image: image ?? "",
    })

    function update(field: keyof typeof form, value: string) {
        setForm((current) => ({ ...current, [field]: value }))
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
                                    {form.email}
                                </p>
                            </div>
                            <Button
                                variant="outline"
                                onClick={() =>
                                    toast.info("Photo upload arrives with the API.")
                                }
                            >
                                Change photo
                            </Button>
                        </CardContent>
                    </Card>

                    <Card>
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
                            <div className="space-y-2">
                                <Label htmlFor="profile-name">Full name</Label>
                                <Input
                                    id="profile-name"
                                    value={form.name}
                                    onChange={(event) =>
                                        update("name", event.target.value)
                                    }
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="profile-email">Email</Label>
                                <Input
                                    id="profile-email"
                                    type="email"
                                    value={form.email}
                                    onChange={(event) =>
                                        update("email", event.target.value)
                                    }
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="profile-phone">Phone number</Label>
                                <Input
                                    id="profile-phone"
                                    value={form.phone}
                                    onChange={(event) =>
                                        update("phone", event.target.value)
                                    }
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="profile-address">Address</Label>
                                <Input
                                    id="profile-address"
                                    value={form.address}
                                    onChange={(event) =>
                                        update("address", event.target.value)
                                    }
                                />
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="profile-image">Photo URL</Label>
                                <Input
                                    id="profile-image"
                                    value={form.image}
                                    onChange={(event) =>
                                        update("image", event.target.value)
                                    }
                                    placeholder="https://... or an imgbb link"
                                />
                            </div>
                        </CardContent>
                        <div className="flex justify-end border-t bg-muted/40 px-4 py-3">
                            <Button
                                onClick={() =>
                                    toast.success(
                                        "Demo profile saved. Database sync comes next."
                                    )
                                }
                            >
                                Save changes
                            </Button>
                        </div>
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
                                <span className="min-w-0 truncate">
                                    {form.email}
                                </span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone
                                    className="size-4 text-muted-foreground"
                                    aria-hidden
                                />
                                <span>{form.phone}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <MapPin
                                    className="size-4 text-muted-foreground"
                                    aria-hidden
                                />
                                <span className="min-w-0 truncate">
                                    {form.address}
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
                            <Button
                                variant="outline"
                                className="w-full justify-start"
                                onClick={() =>
                                    toast.info(
                                        "Password change arrives with the API."
                                    )
                                }
                            >
                                <LockKeyhole aria-hidden />
                                Change password
                            </Button>
                            <p className="text-xs leading-relaxed text-muted-foreground">
                                We never store your password in plain text.
                                Session security is handled by Better Auth.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
