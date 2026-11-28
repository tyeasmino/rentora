import { cn } from "cn"

export const equipmentFieldClass =
    "h-9 w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"

export const equipmentSelectClass = cn(
    equipmentFieldClass,
    "data-[size=default]:h-9"
)

export type SelectOption = { value: string; label: string }

export const equipmentCategories = [
    "Construction Equipment",
    "Photography Equipment",
    "Vehicles & Transportation",
    "Agriculture Equipment",
    "Electronics",
    "Event Equipment",
]

export const categoryOptions: SelectOption[] = equipmentCategories.map(
    (value) => ({ value, label: value })
)

export const conditionOptions: SelectOption[] = ["Excellent", "Good", "Fair"].map(
    (value) => ({ value, label: value })
)

export const rentalTypeOptions: SelectOption[] = [
    { value: "daily", label: "Daily" },
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" },
]

export type EquipmentFormValues = {
    name: string
    description: string
    category: string
    location: string
    price: string
    rentalType: string
    quantity: string
    condition: string
    brand: string
    model: string
    image: string
    terms: string
}

export const initialEquipmentForm: EquipmentFormValues = {
    name: "",
    description: "",
    category: equipmentCategories[0],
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

type FormSource = Partial<
    Record<keyof EquipmentFormValues, string | number | null | undefined>
>

function text(value: string | number | null | undefined, fallback = "") {
    return value === null || value === undefined ? fallback : String(value)
}

export function toEquipmentForm(row: FormSource): EquipmentFormValues {
    const rentalType = String(row.rentalType ?? "daily").toLowerCase()

    return {
        name: text(row.name),
        description: text(row.description),
        category: text(row.category, equipmentCategories[0]),
        location: text(row.location),
        price: text(row.price),
        rentalType: ["daily", "weekly", "monthly"].includes(rentalType)
            ? rentalType
            : "daily",
        quantity: text(row.quantity, "1"),
        condition: text(row.condition, "Excellent"),
        brand: text(row.brand),
        model: text(row.model),
        image: text(row.image),
        terms: text(row.terms, initialEquipmentForm.terms),
    }
}

/** Keep an existing value selectable even when it is outside the standard list. */
export function optionsWithCurrent(
    options: SelectOption[],
    value: string
): SelectOption[] {
    if (!value || options.some((option) => option.value === value)) return options
    return [{ value, label: value }, ...options]
}
