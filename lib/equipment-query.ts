/**
 * Single source of truth for equipment URL search params.
 * Used by both server pages and client components; safe to import anywhere.
 */

export const EQUIPMENT_FILTER_KEYS = [
    "q",
    "category",
    "rentalType",
    "status",
    "location",
    "minPrice",
    "maxPrice",
    "availability",
    "limit",
    "sort",
] as const

export type EquipmentFilters = {
    q: string
    category: string
    rentalType: string
    status: string
    availability: string
    sort: string
}

export const defaultEquipmentFilters: EquipmentFilters = {
    q: "",
    category: "all",
    rentalType: "all",
    status: "all",
    availability: "all",
    sort: "newest",
}

type NextSearchParams = Record<string, string | string[] | undefined>

/** Accepts a query string, URLSearchParams, or Next.js `searchParams` prop. */
export function toEquipmentSearchParams(
    source?: string | URLSearchParams | NextSearchParams
): URLSearchParams {
    if (source instanceof URLSearchParams) return new URLSearchParams(source)

    if (typeof source === "string") return new URLSearchParams(source)

    const params = new URLSearchParams()
    if (!source) return params

    for (const [key, value] of Object.entries(source)) {
        if (typeof value === "string") params.set(key, value)
        else if (Array.isArray(value) && value.length > 0) {
            params.set(key, value[value.length - 1])
        }
    }
    return params
}

export function equipmentFiltersFrom(
    params: URLSearchParams
): EquipmentFilters {
    return {
        q: params.get("q") ?? "",
        category: params.get("category") ?? "all",
        rentalType: params.get("rentalType") ?? "all",
        status: params.get("status") ?? "all",
        availability: params.get("availability") ?? "all",
        sort: params.get("sort") ?? "newest",
    }
}

/** Drop defaults so the browser URL stays clean (like `?category=...&isRemote=true`). */
export function equipmentParamsFromFilters(
    filters: EquipmentFilters
): URLSearchParams {
    const params = new URLSearchParams()

    if (filters.q.trim()) params.set("q", filters.q.trim())
    if (filters.category !== "all") params.set("category", filters.category)
    if (filters.rentalType !== "all") {
        params.set("rentalType", filters.rentalType)
    }
    if (filters.status !== "all") params.set("status", filters.status)
    if (filters.availability !== "all") {
        params.set("availability", filters.availability)
    }
    if (filters.sort !== "newest") params.set("sort", filters.sort)

    return params
}

/** Whitelist what may be forwarded to the equipment API (never ownerEmail). */
export function allowedEquipmentParams(
    params: URLSearchParams
): URLSearchParams {
    const allowed = new URLSearchParams()

    for (const key of EQUIPMENT_FILTER_KEYS) {
        const value = params.get(key)
        if (
            value !== null &&
            value.trim() !== "" &&
            value !== "all" &&
            !(key === "sort" && value === "newest")
        ) {
            allowed.set(key, value)
        }
    }

    return allowed
}
