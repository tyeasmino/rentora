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

import { cn } from "cn"

import { Button } from "@/components/ui/button"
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

import {
    createEquipment,
    type EquipmentFormData,
} from "@/lib/actions/equipments"
import { useDashboard } from "./dashboard-context"
import { PageHeader, StatusBadge, ToneTile } from "./dashboard-ui"

const fieldClass =
    "h-9 w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"

const selectClass = cn(fieldClass, "data-[size=default]:h-9")

const categories = [
    "Construction Equipment",
    "Photography Equipment",
    "Vehicles & Transportation",
    "Agriculture Equipment",
    "Electronics",
    "Event Equipment",
]

const categoryOptions = categories.map((value) => ({ value, label: value }))

const conditionOptions = ["Excellent", "Good", "Fair"].map((value) => ({
    value,
    label: value,
}))

const rentalTypeOptions = [
    { value: "daily", label: "Daily" },
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" },
]

const initialForm = {
    name: "",
    description: "",
    category: categories[0],
    location: "",
    price: "",
    rentalType: "daily",
    quantity: "1",
    condition: "Excellent",
    brand: "",
    model: "",
    image: "",
    terms: "Available for verified renters. Handle with care.",
}

export function AddEquipmentView() {
    const { name, email } = useDashboard()
    const [form, setForm] = React.useState(initialForm)

    function update(field: keyof typeof form, value: string) {
        setForm((current) => ({ ...current, [field]: value }))
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!form.name.trim() || !form.location.trim() || !form.price) {
            toast.error("Add a name, location and rental price first.")
            return
        }

        const equipmentData: EquipmentFormData = {
            ...form,
            status: "pending",
            ownerName: name,
            ownerEmail: email,
        }

        try {
            const result = await createEquipment(equipmentData)
            if (!result?.insertedId) {
                toast.error("Could not save the listing. Please try again.")
                return
            }
            setForm(initialForm)
            toast.success("Listing saved with Pending status.")
        } catch {
            toast.error("Could not save the listing. Please try again.")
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
                                <Label htmlFor="name">Equipment name</Label>
                                <Input
                                    id="name"
                                    value={form.name}
                                    onChange={(event) =>
                                        update("name", event.target.value)
                                    }
                                    placeholder="e.g. Excavator XL 220"
                                />
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="image">Equipment photo URL</Label>
                                <div className="flex items-start gap-3">
                                    <Input
                                        id="image"
                                        value={form.image}
                                        onChange={(event) =>
                                            update("image", event.target.value)
                                        }
                                        placeholder="Paste an imgbb or direct image link"
                                        className="flex-1"
                                    />
                                    {form.image && (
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
                                    )}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    The preview beside this form updates as you
                                    type.
                                </p>
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    value={form.description}
                                    onChange={(event) =>
                                        update("description", event.target.value)
                                    }
                                    rows={4}
                                    placeholder="Describe the equipment, its condition and what's included..."
                                    className={`${fieldClass} h-auto resize-y`}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="category">Category</Label>
                                <Select
                                    modal={false}
                                    items={categoryOptions}
                                    value={form.category}
                                    onValueChange={(value) =>
                                        update("category", value ?? "")
                                    }
                                >
                                    <SelectTrigger
                                        id="category"
                                        className={selectClass}
                                    >
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent alignItemWithTrigger={false}>
                                        <SelectGroup>
                                            {categoryOptions.map((option) => (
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
                                <Label htmlFor="condition">Condition</Label>
                                <Select
                                    modal={false}
                                    items={conditionOptions}
                                    value={form.condition}
                                    onValueChange={(value) =>
                                        update("condition", value ?? "")
                                    }
                                >
                                    <SelectTrigger
                                        id="condition"
                                        className={selectClass}
                                    >
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent alignItemWithTrigger={false}>
                                        <SelectGroup>
                                            {conditionOptions.map((option) => (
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
                                <Label htmlFor="location">Location</Label>
                                <Input
                                    id="location"
                                    value={form.location}
                                    onChange={(event) =>
                                        update("location", event.target.value)
                                    }
                                    placeholder="e.g. Dhaka, Mirpur"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="price">
                                    Rental price (৳ BDT)
                                </Label>
                                <Input
                                    id="price"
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
                                <Label htmlFor="rentalType">Rental type</Label>
                                <Select
                                    modal={false}
                                    items={rentalTypeOptions}
                                    value={form.rentalType}
                                    onValueChange={(value) =>
                                        update("rentalType", value ?? "")
                                    }
                                >
                                    <SelectTrigger
                                        id="rentalType"
                                        className={selectClass}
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
                                <Label htmlFor="quantity">
                                    Available quantity
                                </Label>
                                <Input
                                    id="quantity"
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
                                <Label htmlFor="brand">Brand</Label>
                                <Input
                                    id="brand"
                                    value={form.brand}
                                    onChange={(event) =>
                                        update("brand", event.target.value)
                                    }
                                    placeholder="e.g. Caterpillar"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="model">Model</Label>
                                <Input
                                    id="model"
                                    value={form.model}
                                    onChange={(event) =>
                                        update("model", event.target.value)
                                    }
                                    placeholder="e.g. XL 220"
                                />
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="terms">
                                    Rental terms &amp; conditions
                                </Label>
                                <Textarea
                                    id="terms"
                                    value={form.terms}
                                    onChange={(event) =>
                                        update("terms", event.target.value)
                                    }
                                    rows={3}
                                    className={`${fieldClass} h-auto resize-y`}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4">
                        <p className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Info className="size-4" aria-hidden />
                            New listings stay pending until an admin approves them.
                        </p>
                        <div className="flex gap-2">
                            <Button type="submit">
                                <PlusCircle aria-hidden />
                                Submit for approval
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
