"use client"

import {
    ArrowLeft,
    Boxes,
    CheckCircle2,
    ImagePlus,
    Info,
    MapPin,
    Save,
    ShieldCheck,
    Sparkles,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import * as React from "react"
import { toast } from "sonner"

import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

import { updateEquipment } from "@/lib/actions/equipments"
import type { EquipmentListing } from "@/lib/equipment-api"
import {
    categoryOptions,
    conditionOptions,
    equipmentFieldClass,
    equipmentSelectClass,
    optionsWithCurrent,
    rentalTypeOptions,
    toEquipmentForm,
    type EquipmentFormValues,
} from "@/lib/equipment-form"

import { useDashboard } from "./dashboard-context"
import { PageHeader, StatusBadge, ToneTile } from "./dashboard-ui"

type EditEquipmentViewProps = {
    equipment: EquipmentListing
}

export function EditEquipmentView({ equipment }: EditEquipmentViewProps) {
    const router = useRouter()
    const { name, email } = useDashboard()
    const [form, setForm] = React.useState<EquipmentFormValues>(() =>
        toEquipmentForm(equipment)
    )
    const [saving, setSaving] = React.useState(false)

    const categoryItems = React.useMemo(
        () => optionsWithCurrent(categoryOptions, form.category),
        [form.category]
    )
    const conditionItems = React.useMemo(
        () => optionsWithCurrent(conditionOptions, form.condition),
        [form.condition]
    )

    function update(field: keyof EquipmentFormValues, value: string) {
        setForm((current) => ({ ...current, [field]: value }))
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!form.name.trim() || !form.location.trim() || !form.price) {
            toast.error("Add a name, location and rental price first.")
            return
        }

        setSaving(true)
        try {
            const result = await updateEquipment(equipment.id, {
                name: form.name.trim(),
                description: form.description,
                category: form.category,
                location: form.location.trim(),
                price: form.price,
                rentalType: form.rentalType,
                quantity: form.quantity,
                condition: form.condition,
                brand: form.brand,
                model: form.model,
                image: form.image.trim(),
                terms: form.terms,
            })

            if (result?.acknowledged === false) {
                throw new Error("The server did not accept the update.")
            }

            toast.success("Equipment updated. Changes are live.")
            router.push("/dashboard/equipment")
        } catch (caught) {
            toast.error(
                caught instanceof Error
                    ? caught.message
                    : "Could not update the listing. Please try again."
            )
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="space-y-6">
            <PageHeader
                eyebrow="Owner workspace"
                title="Edit equipment"
                description="Update your listing details. Moderation status stays unchanged after an edit."
            >
                <div className="flex flex-wrap items-center gap-2">
                    <Link
                        href="/dashboard/equipment"
                        className={buttonVariants({ variant: "outline" })}
                    >
                        <ArrowLeft aria-hidden />
                        Back to equipment
                    </Link>
                    <StatusBadge value={equipment.status} />
                </div>
            </PageHeader>

            <form
                onSubmit={handleSubmit}
                className="grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"
            >
                <div className="space-y-4">
                    <Card>
                        <CardHeader className="border-b pb-4">
                            <div className="flex items-center gap-3">
                                <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
                                    <Boxes className="size-4" aria-hidden />
                                </span>
                                <div>
                                    <CardTitle>Basic information</CardTitle>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Help renters understand what they&apos;re
                                        booking.
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="grid gap-4 pt-5 sm:grid-cols-2">
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="edit-name">Equipment name</Label>
                                <Input
                                    id="edit-name"
                                    value={form.name}
                                    onChange={(event) =>
                                        update("name", event.target.value)
                                    }
                                    placeholder="e.g. Excavator XL 220"
                                />
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="edit-image">
                                    Equipment photo URL
                                </Label>
                                <div className="flex items-start gap-3">
                                    <Input
                                        id="edit-image"
                                        value={form.image}
                                        onChange={(event) =>
                                            update("image", event.target.value)
                                        }
                                        placeholder="Paste an imgbb or direct image link"
                                        className="flex-1"
                                    />
                                    {form.image ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img
                                            src={form.image}
                                            alt="Selected equipment"
                                            className="size-9 shrink-0 rounded-lg border object-cover"
                                            onError={(event) => {
                                                event.currentTarget.src =
                                                    "/images/hero-equipment.jpg"
                                            }}
                                        />
                                    ) : (
                                        <ToneTile
                                            tone="amber"
                                            icon={Boxes}
                                            className="size-9 shrink-0 rounded-lg"
                                        />
                                    )}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    The preview beside this form updates as you
                                    type.
                                </p>
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="edit-description">Description</Label>
                                <Textarea
                                    id="edit-description"
                                    value={form.description}
                                    onChange={(event) =>
                                        update("description", event.target.value)
                                    }
                                    rows={4}
                                    placeholder="Describe the equipment, its condition and what's included..."
                                    className={`${equipmentFieldClass} h-auto resize-y`}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-category">Category</Label>
                                <Select
                                    modal={false}
                                    items={categoryItems}
                                    value={form.category}
                                    onValueChange={(value) =>
                                        update("category", value ?? "")
                                    }
                                >
                                    <SelectTrigger
                                        id="edit-category"
                                        className={equipmentSelectClass}
                                    >
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent alignItemWithTrigger={false}>
                                        <SelectGroup>
                                            {categoryItems.map((option) => (
                                                <SelectItem
                                                    key={option.value}
                                                    value={option.value}
                                                >
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-condition">Condition</Label>
                                <Select
                                    modal={false}
                                    items={conditionItems}
                                    value={form.condition}
                                    onValueChange={(value) =>
                                        update("condition", value ?? "")
                                    }
                                >
                                    <SelectTrigger
                                        id="edit-condition"
                                        className={equipmentSelectClass}
                                    >
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent alignItemWithTrigger={false}>
                                        <SelectGroup>
                                            {conditionItems.map((option) => (
                                                <SelectItem
                                                    key={option.value}
                                                    value={option.value}
                                                >
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="border-b pb-4">
                            <div className="flex items-center gap-3">
                                <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
                                    <MapPin className="size-4" aria-hidden />
                                </span>
                                <div>
                                    <CardTitle>Location &amp; pricing</CardTitle>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Set where the item is available and how
                                        it&apos;s priced.
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="grid gap-4 pt-5 sm:grid-cols-2">
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="edit-location">Location</Label>
                                <Input
                                    id="edit-location"
                                    value={form.location}
                                    onChange={(event) =>
                                        update("location", event.target.value)
                                    }
                                    placeholder="e.g. Dhaka, Mirpur"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-price">
                                    Rental price (৳ BDT)
                                </Label>
                                <Input
                                    id="edit-price"
                                    type="number"
                                    min="0"
                                    value={form.price}
                                    onChange={(event) =>
                                        update("price", event.target.value)
                                    }
                                    placeholder="1200"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-rental-type">Rental type</Label>
                                <Select
                                    modal={false}
                                    items={rentalTypeOptions}
                                    value={form.rentalType}
                                    onValueChange={(value) =>
                                        update("rentalType", value ?? "")
                                    }
                                >
                                    <SelectTrigger
                                        id="edit-rental-type"
                                        className={equipmentSelectClass}
                                    >
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent alignItemWithTrigger={false}>
                                        <SelectGroup>
                                            {rentalTypeOptions.map((option) => (
                                                <SelectItem
                                                    key={option.value}
                                                    value={option.value}
                                                >
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-quantity">
                                    Available quantity
                                </Label>
                                <Input
                                    id="edit-quantity"
                                    type="number"
                                    min="1"
                                    value={form.quantity}
                                    onChange={(event) =>
                                        update("quantity", event.target.value)
                                    }
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="border-b pb-4">
                            <div className="flex items-center gap-3">
                                <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
                                    <ImagePlus className="size-4" aria-hidden />
                                </span>
                                <div>
                                    <CardTitle>Details &amp; terms</CardTitle>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Add brand, model and rental rules.
                                    </p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="grid gap-4 pt-5 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="edit-brand">Brand</Label>
                                <Input
                                    id="edit-brand"
                                    value={form.brand}
                                    onChange={(event) =>
                                        update("brand", event.target.value)
                                    }
                                    placeholder="e.g. Caterpillar"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-model">Model</Label>
                                <Input
                                    id="edit-model"
                                    value={form.model}
                                    onChange={(event) =>
                                        update("model", event.target.value)
                                    }
                                    placeholder="e.g. XL 220"
                                />
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="edit-terms">
                                    Rental terms &amp; conditions
                                </Label>
                                <Textarea
                                    id="edit-terms"
                                    value={form.terms}
                                    onChange={(event) =>
                                        update("terms", event.target.value)
                                    }
                                    rows={3}
                                    className={`${equipmentFieldClass} h-auto resize-y`}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4">
                        <p className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Info className="size-4" aria-hidden />
                            Changes save immediately. Status stays{" "}
                            <StatusBadge value={equipment.status} /> until an admin
                            reviews it.
                        </p>
                        <div className="flex gap-2">
                            <Link
                                href="/dashboard/equipment"
                                className={buttonVariants({ variant: "outline" })}
                            >
                                Cancel
                            </Link>
                            <Button type="submit" disabled={saving}>
                                <Save aria-hidden />
                                {saving ? "Saving..." : "Save changes"}
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="space-y-4 self-start xl:sticky xl:top-20">
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle>Listing preview</CardTitle>
                            <p className="mt-1 text-sm text-muted-foreground">
                                How renters will see your item.
                            </p>
                        </CardHeader>
                        <CardContent>
                            {form.image ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={form.image}
                                    alt={form.name || "Equipment preview"}
                                    className="h-40 w-full rounded-xl object-cover"
                                    onError={(event) => {
                                        event.currentTarget.src =
                                            "/images/hero-equipment.jpg"
                                    }}
                                />
                            ) : (
                                <ToneTile
                                    tone="amber"
                                    icon={Boxes}
                                    label={form.category.split(" ")[0]}
                                    className="h-40 rounded-xl"
                                />
                            )}
                            <div className="mt-4 space-y-1">
                                <p className="font-semibold">
                                    {form.name || "Untitled equipment"}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {form.location || "Location not set"} ·{" "}
                                    {form.quantity || "0"} available
                                </p>
                                <p className="pt-2 text-lg font-semibold">
                                    ৳{form.price || "0"}
                                    <span className="text-xs font-normal text-muted-foreground">
                                        {" "}
                                        / {form.rentalType}
                                    </span>
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle>Owner information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-muted-foreground">Name</span>
                                <span className="truncate font-medium">{name}</span>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-muted-foreground">Email</span>
                                <span className="truncate font-medium">{email}</span>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-muted-foreground">
                                    Current status
                                </span>
                                <StatusBadge value={equipment.status} />
                            </div>
                        </CardContent>
                    </Card>

                    <div className="rounded-xl border bg-linear-to-br from-primary/10 to-transparent p-4">
                        <div className="flex items-center gap-2 text-sm font-semibold">
                            <Sparkles className="size-4 text-primary" aria-hidden />
                            Listing tips
                        </div>
                        <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                            <li className="flex gap-2">
                                <CheckCircle2
                                    className="size-3.5 shrink-0 text-primary"
                                    aria-hidden
                                />
                                Use a clear photo and an honest condition.
                            </li>
                            <li className="flex gap-2">
                                <CheckCircle2
                                    className="size-3.5 shrink-0 text-primary"
                                    aria-hidden
                                />
                                Add the exact location for pickup or delivery.
                            </li>
                            <li className="flex gap-2">
                                <CheckCircle2
                                    className="size-3.5 shrink-0 text-primary"
                                    aria-hidden
                                />
                                Write terms that protect both sides.
                            </li>
                        </ul>
                    </div>

                    <div className="flex items-start gap-2 rounded-xl border bg-muted/40 p-4 text-xs text-muted-foreground">
                        <ShieldCheck
                            className="mt-0.5 size-4 shrink-0 text-primary"
                            aria-hidden
                        />
                        Editing never changes moderation status. Your listing
                        stays visible to renters only while approved.
                    </div>
                </div>
            </form>
        </div>
    )
}
