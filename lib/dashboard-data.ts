import type { DashboardRole } from "@/lib/dashboard"

/**
 * Demo-only data. Every screen in the dashboard reads from here until the
 * MongoDB / API layer is wired in.
 */

export type Tone = "violet" | "sky" | "teal" | "amber" | "rose" | "lime"

export type PaymentStatus = "paid" | "pending" | "failed" | "refunded"
export type BookingStatus = "confirmed" | "pending" | "completed" | "cancelled"
export type EquipmentStatus = "approved" | "pending" | "rejected"

export type Rental = {
    id: string
    equipment: string
    category: string
    customer: string
    owner: string
    startDate: string
    endDate: string
    bookedAt: string
    amount: number
    payment: PaymentStatus
    booking: BookingStatus
    tone: Tone
}

export type Favorite = {
    id: string
    name: string
    category: string
    location: string
    price: number
    rentalType: "daily" | "weekly" | "monthly"
    owner: string
    rating: number
    tone: Tone
}

export type Equipment = {
    id: string
    name: string
    category: string
    location: string
    price: number
    rentalType: "daily" | "weekly" | "monthly"
    quantity: number
    status: EquipmentStatus
    owner: string
    earnings: number
    tone: Tone
    image?: string
    description?: string
    condition?: string
    brand?: string
    model?: string
    terms?: string
}

export type PlatformUser = {
    id: string
    name: string
    email: string
    role: DashboardRole
    joined: string
    status: "active" | "suspended"
    tone: Tone
}

export const monthlyActivity = [
    { month: "Jan", bookings: 18, revenue: 4200 },
    { month: "Feb", bookings: 24, revenue: 5600 },
    { month: "Mar", bookings: 21, revenue: 5100 },
    { month: "Apr", bookings: 32, revenue: 7900 },
    { month: "May", bookings: 28, revenue: 6800 },
    { month: "Jun", bookings: 41, revenue: 10400 },
    { month: "Jul", bookings: 37, revenue: 9300 },
    { month: "Aug", bookings: 46, revenue: 11800 },
]

export const recentActivity = [
    {
        id: "act-1",
        kind: "booking" as const,
        title: "New booking confirmed",
        detail: "Excavator XL · 4 days",
        time: "12 min ago",
    },
    {
        id: "act-2",
        kind: "payment" as const,
        title: "Payment received",
        detail: "৳1,240 · Sony FX6 Camera",
        time: "1 hour ago",
    },
    {
        id: "act-3",
        kind: "approval" as const,
        title: "Equipment awaiting review",
        detail: "Mini Excavator · GreenField Rentals",
        time: "3 hours ago",
    },
    {
        id: "act-4",
        kind: "user" as const,
        title: "New owner joined",
        detail: "Skyline Equipment Co.",
        time: "Yesterday",
    },
]

export const rentals: Rental[] = [
    {
        id: "RNT-1048",
        equipment: "Excavator XL 220",
        category: "Construction",
        customer: "Ayesha Rahman",
        owner: "Metro Equipment Co.",
        startDate: "12 Nov 2026",
        endDate: "16 Nov 2026",
        bookedAt: "08 Nov 2026",
        amount: 1480,
        payment: "paid",
        booking: "confirmed",
        tone: "amber",
    },
    {
        id: "RNT-1047",
        equipment: "Sony FX6 Cinema Camera",
        category: "Photography",
        customer: "Tanvir Ahmed",
        owner: "FrameHouse Studio",
        startDate: "10 Nov 2026",
        endDate: "13 Nov 2026",
        bookedAt: "06 Nov 2026",
        amount: 690,
        payment: "paid",
        booking: "completed",
        tone: "violet",
    },
    {
        id: "RNT-1046",
        equipment: "Toyota HiAce Van",
        category: "Vehicles",
        customer: "Nusrat Jahan",
        owner: "City Wheels",
        startDate: "18 Nov 2026",
        endDate: "21 Nov 2026",
        bookedAt: "11 Nov 2026",
        amount: 540,
        payment: "pending",
        booking: "pending",
        tone: "sky",
    },
    {
        id: "RNT-1045",
        equipment: "Canon EOS R5 Kit",
        category: "Photography",
        customer: "Rakibul Hasan",
        owner: "FrameHouse Studio",
        startDate: "02 Nov 2026",
        endDate: "05 Nov 2026",
        bookedAt: "28 Oct 2026",
        amount: 420,
        payment: "paid",
        booking: "completed",
        tone: "teal",
    },
    {
        id: "RNT-1044",
        equipment: "Harvester H-90",
        category: "Agriculture",
        customer: "Farid Uddin",
        owner: "GreenField Rentals",
        startDate: "20 Oct 2026",
        endDate: "24 Oct 2026",
        bookedAt: "15 Oct 2026",
        amount: 960,
        payment: "refunded",
        booking: "cancelled",
        tone: "lime",
    },
    {
        id: "RNT-1043",
        equipment: "LED Stage Light Array",
        category: "Events",
        customer: "Sadia Islam",
        owner: "EventPro Supply",
        startDate: "25 Oct 2026",
        endDate: "27 Oct 2026",
        bookedAt: "20 Oct 2026",
        amount: 310,
        payment: "failed",
        booking: "pending",
        tone: "rose",
    },
]

export const favorites: Favorite[] = [
    {
        id: "FAV-01",
        name: "Sony FX6 Cinema Camera",
        category: "Photography",
        location: "Dhaka, Mirpur",
        price: 165,
        rentalType: "daily",
        owner: "FrameHouse Studio",
        rating: 4.9,
        tone: "violet",
    },
    {
        id: "FAV-02",
        name: "Toyota HiAce Van",
        category: "Vehicles",
        location: "Dhaka, Gulshan",
        price: 120,
        rentalType: "daily",
        owner: "City Wheels",
        rating: 4.8,
        tone: "sky",
    },
    {
        id: "FAV-03",
        name: "Canon EOS R5 Kit",
        category: "Photography",
        location: "Chattogram",
        price: 95,
        rentalType: "daily",
        owner: "FrameHouse Studio",
        rating: 4.7,
        tone: "teal",
    },
    {
        id: "FAV-04",
        name: "JBL Line Array Speaker",
        category: "Events",
        location: "Dhaka, Banani",
        price: 75,
        rentalType: "daily",
        owner: "EventPro Supply",
        rating: 4.6,
        tone: "rose",
    },
    {
        id: "FAV-05",
        name: "Mini Excavator 80",
        category: "Construction",
        location: "Sylhet",
        price: 320,
        rentalType: "daily",
        owner: "Metro Equipment Co.",
        rating: 4.9,
        tone: "amber",
    },
    {
        id: "FAV-06",
        name: "DJI Ronin 4D",
        category: "Photography",
        location: "Dhaka, Dhanmondi",
        price: 180,
        rentalType: "daily",
        owner: "FrameHouse Studio",
        rating: 4.8,
        tone: "lime",
    },
]

export const equipment: Equipment[] = [
    {
        id: "EQP-201",
        name: "Excavator XL 220",
        category: "Construction",
        location: "Dhaka, Savar",
        price: 380,
        rentalType: "daily",
        quantity: 4,
        status: "approved",
        owner: "Metro Equipment Co.",
        earnings: 6240,
        tone: "amber",
    },
    {
        id: "EQP-202",
        name: "Sony FX6 Cinema Camera",
        category: "Photography",
        location: "Dhaka, Mirpur",
        price: 165,
        rentalType: "daily",
        quantity: 6,
        status: "approved",
        owner: "FrameHouse Studio",
        earnings: 3980,
        tone: "violet",
    },
    {
        id: "EQP-203",
        name: "Mini Excavator 80",
        category: "Construction",
        location: "Sylhet",
        price: 320,
        rentalType: "daily",
        quantity: 2,
        status: "pending",
        owner: "Metro Equipment Co.",
        earnings: 0,
        tone: "teal",
    },
    {
        id: "EQP-204",
        name: "Toyota HiAce Van",
        category: "Vehicles",
        location: "Dhaka, Gulshan",
        price: 120,
        rentalType: "daily",
        quantity: 8,
        status: "approved",
        owner: "City Wheels",
        earnings: 2860,
        tone: "sky",
    },
    {
        id: "EQP-205",
        name: "Harvester H-90",
        category: "Agriculture",
        location: "Rajshahi",
        price: 240,
        rentalType: "daily",
        quantity: 3,
        status: "rejected",
        owner: "GreenField Rentals",
        earnings: 0,
        tone: "lime",
    },
    {
        id: "EQP-206",
        name: "LED Stage Light Array",
        category: "Events",
        location: "Dhaka, Banani",
        price: 75,
        rentalType: "daily",
        quantity: 12,
        status: "pending",
        owner: "EventPro Supply",
        earnings: 0,
        tone: "rose",
    },
]

export const users: PlatformUser[] = [
    {
        id: "USR-01",
        name: "Ayesha Rahman",
        email: "ayesha@example.com",
        role: "customer",
        joined: "04 Nov 2026",
        status: "active",
        tone: "violet",
    },
    {
        id: "USR-02",
        name: "Metro Equipment Co.",
        email: "hello@metroequip.example",
        role: "owner",
        joined: "28 Oct 2026",
        status: "active",
        tone: "amber",
    },
    {
        id: "USR-03",
        name: "Tanvir Ahmed",
        email: "tanvir@example.com",
        role: "customer",
        joined: "22 Oct 2026",
        status: "active",
        tone: "sky",
    },
    {
        id: "USR-04",
        name: "FrameHouse Studio",
        email: "bookings@framehouse.example",
        role: "owner",
        joined: "17 Oct 2026",
        status: "active",
        tone: "teal",
    },
    {
        id: "USR-05",
        name: "Nusrat Jahan",
        email: "nusrat@example.com",
        role: "customer",
        joined: "10 Oct 2026",
        status: "suspended",
        tone: "rose",
    },
    {
        id: "USR-06",
        name: "Rakibul Hasan",
        email: "rakibul@example.com",
        role: "admin",
        joined: "02 Oct 2026",
        status: "active",
        tone: "lime",
    },
]

export const currency = (value: number) =>
    new Intl.NumberFormat("en-BD", {
        style: "currency",
        currency: "BDT",
        currencyDisplay: "narrowSymbol",
        maximumFractionDigits: 0,
    }).format(value)
