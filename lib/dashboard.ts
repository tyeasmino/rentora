import {
    Boxes,
    CalendarCheck,
    CalendarPlus,
    ClipboardList,
    Heart,
    LayoutDashboard,
    PlusCircle,
    UserRound,
    Users,
    Wrench,
    type LucideIcon,
} from "lucide-react"

export type DashboardRole = "customer" | "owner" | "admin"

export type DashboardNavItem = {
    label: string
    href: string
    icon: LucideIcon
    badge?: string
}

export const roleLabels: Record<DashboardRole, string> = {
    customer: "Customer",
    owner: "Owner",
    admin: "Admin",
}

/** Old accounts created before the role field was added fall back to customer. */
export function normalizeRole(value?: string | null): DashboardRole {
    if (value === "owner" || value === "admin") return value
    return "customer"
}

export function getDashboardNav(role: DashboardRole): DashboardNavItem[] {
    const overview: DashboardNavItem = {
        label: "Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
    }
    const profile: DashboardNavItem = {
        label: "My Profile",
        href: "/dashboard/profile",
        icon: UserRound,
    }

    if (role === "customer") {
        return [
            overview,
            {
                label: "Take a Rental",
                href: "/dashboard/rent",
                icon: CalendarPlus,
            },
            {
                label: "My Rentals",
                href: "/dashboard/rentals",
                icon: ClipboardList,
            },
            { label: "Favorites", href: "/dashboard/favorites", icon: Heart },
            profile,
        ]
    }

    if (role === "owner") {
        return [
            overview,
            {
                label: "Add Equipment",
                href: "/dashboard/add-equipment",
                icon: PlusCircle,
            },
            { label: "My Equipment", href: "/dashboard/equipment", icon: Wrench },
            {
                label: "Rental Requests",
                href: "/dashboard/equipment-rentals",
                icon: CalendarCheck,
                badge: "3",
            },
            profile,
        ]
    }

    return [
        overview,
        { label: "All Users", href: "/dashboard/users", icon: Users },
        {
            label: "All Equipment",
            href: "/dashboard/equipment",
            icon: Boxes,
            badge: "4",
        },
        { label: "All Rentals", href: "/dashboard/rentals", icon: ClipboardList },
        profile,
    ]
}

export const rolePermissions: Record<DashboardRole, string[]> = {
    customer: [
        "Browse and favorite equipment",
        "Book equipment and pay securely",
        "Track your rental history",
        "Manage your profile",
    ],
    owner: [
        "List and manage your equipment",
        "Review incoming rental requests",
        "Track your earnings",
        "Manage your profile",
    ],
    admin: [
        "Manage users and their roles",
        "Approve or reject equipment",
        "Monitor every rental activity",
        "Track platform revenue",
    ],
}
