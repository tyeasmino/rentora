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

import { updateEquipment } from "@/lib/actions/equipments"
import type { EquipmentListing } from "@/lib/equipment-api"
import {
    categoryOptions,
    conditionOptions,
    optionsWithCurrent,
    rentalTypeOptions,
    toEquipmentForm,
    type EquipmentFormValues,
} from "@/lib/equipment-form"
import { toastActionError } from "@/lib/toast"

import { useDashboard } from "./dashboard-context"
import {
    EquipmentSelectField,
    EquipmentTextareaField,
    EquipmentTextField,
    FormSectionHeader,
    PageHeader,
    StatusBadge,
    ToneTile,
} from "./dashboard-ui"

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
            toastActionError(
                caught,
                "Could not update the listing. Please try again."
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
                        <FormSectionHeader
                            icon={Boxes}
                            title="Basic information"
                            description="Help renters understand what they're booking."
                        />
                        <CardContent className="grid gap-4 pt-5 sm:grid-cols-2">
                            <EquipmentTextField
                                id="edit-name"
                                label="Equipment name"
                                value={form.name}
                                onChange={(value) => update("name", value)}
                                placeholder="e.g. Excavator XL 220"
                                wide
                            />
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
                            <EquipmentTextareaField
                                id="edit-description"
                                label="Description"
                                value={form.description}
                                onChange={(value) =>
                                    update("description", value)
                                }
                                rows={4}
                                placeholder="Describe the equipment, its condition and what's included..."
                                wide
                            />
                            <EquipmentSelectField
                                id="edit-category"
                                label="Category"
                                value={form.category}
                                options={categoryItems}
                                onChange={(value) => update("category", value)}
                            />
                            <EquipmentSelectField
                                id="edit-condition"
                                label="Condition"
                                value={form.condition}
                                options={conditionItems}
                                onChange={(value) => update("condition", value)}
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <FormSectionHeader
                            icon={MapPin}
                            title="Location & pricing"
                            description="Set where the item is available and how it's priced."
                        />
                        <CardContent className="grid gap-4 pt-5 sm:grid-cols-2">
                            <EquipmentTextField
                                id="edit-location"
                                label="Location"
                                value={form.location}
                                onChange={(value) => update("location", value)}
                                placeholder="e.g. Dhaka, Mirpur"
                                wide
                            />
                            <EquipmentTextField
                                id="edit-price"
                                label="Rental price (৳ BDT)"
                                type="number"
                                min="0"
                                value={form.price}
                                onChange={(value) => update("price", value)}
                                placeholder="1200"
                            />
                            <EquipmentSelectField
                                id="edit-rental-type"
                                label="Rental type"
                                value={form.rentalType}
                                options={rentalTypeOptions}
                                onChange={(value) => update("rentalType", value)}
                            />
                            <EquipmentTextField
                                id="edit-quantity"
                                label="Available quantity"
                                type="number"
                                min="1"
                                value={form.quantity}
                                onChange={(value) => update("quantity", value)}
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <FormSectionHeader
                            icon={ImagePlus}
                            title="Details & terms"
                            description="Add brand, model and rental rules."
                        />
                        <CardContent className="grid gap-4 pt-5 sm:grid-cols-2">
                            <EquipmentTextField
                                id="edit-brand"
                                label="Brand"
                                value={form.brand}
                                onChange={(value) => update("brand", value)}
                                placeholder="e.g. Caterpillar"
                            />
                            <EquipmentTextField
                                id="edit-model"
                                label="Model"
                                value={form.model}
                                onChange={(value) => update("model", value)}
                                placeholder="e.g. XL 220"
                            />
                            <EquipmentTextareaField
                                id="edit-terms"
                                label="Rental terms & conditions"
                                value={form.terms}
                                onChange={(value) => update("terms", value)}
                                rows={3}
                                wide
                            />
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
