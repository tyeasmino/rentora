"use client"

import {
    Boxes,
    CheckCircle2,
    ImagePlus,
    Info,
    MapPin,
    PlusCircle,
    ShieldCheck,
    Sparkles,
} from "lucide-react"
import * as React from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

import {
    createEquipment,
    type EquipmentFormData,
} from "@/lib/actions/equipments"
import {
    categoryOptions,
    conditionOptions,
    initialEquipmentForm,
    rentalTypeOptions,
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
import { EquipmentImageUpload } from "./equipment-image-upload"

const initialForm = initialEquipmentForm

export function AddEquipmentView() {
    const { name, email } = useDashboard()
    const [form, setForm] = React.useState(initialForm)
    const [saving, setSaving] = React.useState(false)
    const [uploadingImage, setUploadingImage] = React.useState(false)

    function update(field: keyof typeof form, value: string) {
        setForm((current) => ({ ...current, [field]: value }))
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()

        if (uploadingImage) {
            toast.error("Please wait for the photo upload to finish.")
            return
        }
        if (!form.name.trim() || !form.location.trim() || !form.price) {
            toast.error("Add a name, location and rental price first.")
            return
        }
        if (!form.image.trim()) {
            toast.error("Upload an equipment photo before submitting.")
            return
        }

        setSaving(true)
        try {
            const equipmentData: EquipmentFormData = {
                ...form,
                name: form.name.trim(),
                location: form.location.trim(),
                image: form.image.trim(),
            }

            const result = await createEquipment(equipmentData)
            if (!result?.insertedId) {
                toast.error("Could not save the listing. Please try again.")
                return
            }

            setForm(initialForm)
            toast.success("Listing saved with Pending status.")
        } catch (caught) {
            const message = caught instanceof Error ? caught.message : ""

            // A dropped response can happen after the API already saved the
            // row (server restart, dev recompile or a slow first request).
            // Warn instead of inviting a duplicate submission.
            if (/fetch failed|failed to fetch|network|econn/i.test(message)) {
                toast.error(
                    "The save response was interrupted. Check My Equipment before submitting again — the listing may already be saved.",
                    { duration: 8000 }
                )
            } else {
                toastActionError(
                    caught,
                    "Could not save the listing. Please try again."
                )
            }
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="space-y-6">
            <PageHeader
                eyebrow="Owner workspace"
                title="Add equipment"
                description="Create a listing for renters. New items stay pending until an admin approves them."
            >
                <StatusBadge value="pending" />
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
                                id="name"
                                label="Equipment name"
                                value={form.name}
                                onChange={(value) => update("name", value)}
                                placeholder="e.g. Excavator XL 220"
                                wide
                            />

                            <EquipmentImageUpload
                                id="image"
                                label="Equipment photo"
                                value={form.image}
                                onChange={(url) => update("image", url)}
                                onUploadingChange={setUploadingImage}
                                disabled={saving}
                                required
                            />

                            <EquipmentTextareaField
                                id="description"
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
                                id="category"
                                label="Category"
                                value={form.category}
                                options={categoryOptions}
                                onChange={(value) => update("category", value)}
                            />
                            <EquipmentSelectField
                                id="condition"
                                label="Condition"
                                value={form.condition}
                                options={conditionOptions}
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
                                id="location"
                                label="Location"
                                value={form.location}
                                onChange={(value) => update("location", value)}
                                placeholder="e.g. Dhaka, Mirpur"
                                wide
                            />
                            <EquipmentTextField
                                id="price"
                                label="Rental price (৳ BDT)"
                                type="number"
                                min="0"
                                value={form.price}
                                onChange={(value) => update("price", value)}
                                placeholder="1200"
                            />
                            <EquipmentSelectField
                                id="rentalType"
                                label="Rental type"
                                value={form.rentalType}
                                options={rentalTypeOptions}
                                onChange={(value) =>
                                    update("rentalType", value)
                                }
                            />
                            <EquipmentTextField
                                id="quantity"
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
                                id="brand"
                                label="Brand"
                                value={form.brand}
                                onChange={(value) => update("brand", value)}
                                placeholder="e.g. Caterpillar"
                            />
                            <EquipmentTextField
                                id="model"
                                label="Model"
                                value={form.model}
                                onChange={(value) => update("model", value)}
                                placeholder="e.g. XL 220"
                            />
                            <EquipmentTextareaField
                                id="terms"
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
                            New listings stay pending until an admin approves
                            them.
                        </p>
                        <div className="flex gap-2">
                            <Button
                                type="submit"
                                disabled={saving || uploadingImage}
                            >
                                <PlusCircle aria-hidden />
                                {uploadingImage
                                    ? "Uploading photo..."
                                    : saving
                                      ? "Saving..."
                                      : "Submit for approval"}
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
                                <span className="text-muted-foreground">
                                    Name
                                </span>
                                <span className="truncate font-medium">
                                    {name}
                                </span>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-muted-foreground">
                                    Email
                                </span>
                                <span className="truncate font-medium">
                                    {email}
                                </span>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-muted-foreground">
                                    Initial status
                                </span>
                                <StatusBadge value="pending" />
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
                        Admin approval keeps the marketplace trustworthy. Your
                        listing stays hidden until it&apos;s approved.
                    </div>
                </div>
            </form>
        </div>
    )
}
