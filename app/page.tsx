import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
    ArrowRight,
    ArrowUpRight,
    BadgeCheck,
    CalendarDays,
    Camera,
    Car,
    CheckCircle2,
    CreditCard,
    Cpu,
    HardHat,
    MapPin,
    PackageCheck,
    PartyPopper,
    Quote,
    Search,
    ShieldCheck,
    Sparkles,
    Star,
    Tractor,
    Truck,
    Wallet,
} from "lucide-react"

import { EquipmentDetailImage } from "@/components/equipment/equipment-detail-image"
import { Reveal } from "@/components/home/reveal"
import { buttonVariants } from "@/components/ui/button"
import { getEquipmentListings } from "@/lib/equipment-api"
import { formatBdt } from "@/lib/format-price"
import { getSessionActor } from "@/lib/session-actor"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
    title: "Rentora | Rent equipment across Bangladesh",
    description:
        "Browse verified equipment, compare taka rates, and book construction gear, cameras, vehicles and more across Bangladesh.",
}

const highlights = [
    { icon: ShieldCheck, label: "Verified owners" },
    { icon: Truck, label: "Island-wide delivery" },
    { icon: BadgeCheck, label: "Secure payments" },
]

const rentalLabels: Record<string, string> = {
    daily: "Daily",
    weekly: "Weekly",
    monthly: "Monthly",
}

const categories = [
    {
        name: "Construction Equipment",
        description: "Excavators, mixers and site tools",
        icon: HardHat,
    },
    {
        name: "Photography Equipment",
        description: "Cameras, lenses and lighting",
        icon: Camera,
    },
    {
        name: "Vehicles & Transportation",
        description: "Vans, pickups and passenger cars",
        icon: Car,
    },
    {
        name: "Agriculture Equipment",
        description: "Tillers, harvesters and pumps",
        icon: Tractor,
    },
    {
        name: "Electronics",
        description: "Laptops, projectors and gadgets",
        icon: Cpu,
    },
    {
        name: "Event Equipment",
        description: "Generators, sound and stage gear",
        icon: PartyPopper,
    },
]

const benefits = [
    {
        icon: Wallet,
        title: "Affordable rental prices",
        description:
            "Compare transparent taka rates and rent for the exact days you need — no inflated ownership costs.",
    },
    {
        icon: BadgeCheck,
        title: "Verified equipment owners",
        description:
            "Every owner and listing is reviewed before it goes live, so you know who you are renting from.",
    },
    {
        icon: CalendarDays,
        title: "Flexible rental periods",
        description:
            "Choose daily, weekly or monthly terms. Availability is checked before you pay, not after.",
    },
    {
        icon: CreditCard,
        title: "Secure payments",
        description:
            "Stripe-powered checkout keeps your payment protected and gives you a clear booking record.",
    },
]

const steps = [
    {
        icon: Search,
        title: "Browse & compare",
        description:
            "Search approved equipment by category, location and taka rate.",
    },
    {
        icon: CalendarDays,
        title: "Pick your dates",
        description:
            "Select a rental window and quantity — availability is confirmed instantly.",
    },
    {
        icon: CreditCard,
        title: "Pay securely",
        description:
            "Complete Stripe checkout and receive a confirmed booking in minutes.",
    },
    {
        icon: PackageCheck,
        title: "Collect & return",
        description:
            "Coordinate handover with the owner, use the gear, and return on schedule.",
    },
]

const reviews = [
    {
        name: "Nusrat Jahan",
        role: "Event planner · Dhaka",
        initials: "NJ",
        rating: 5,
        comment:
            "We booked a generator and stage lights the night before an event. The owner was verified, the price was clear in taka, and checkout took two minutes.",
    },
    {
        name: "Tanvir Ahmed",
        role: "Film producer · Chattogram",
        initials: "TA",
        rating: 5,
        comment:
            "Renting a cinema camera used to mean a dozen phone calls. On Rentora I compared three owners, checked availability and paid online without leaving the studio.",
    },
    {
        name: "Farid Uddin",
        role: "Farm owner · Bogura",
        initials: "FU",
        rating: 4,
        comment:
            "The mini tiller was delivered on the morning we agreed. Weekly pricing made more sense for our harvest than buying another machine.",
    },
    {
        name: "Sadia Islam",
        role: "Interior designer · Sylhet",
        initials: "SI",
        rating: 5,
        comment:
            "I found a hydraulic excavator for a site in Savar and the listing had the terms, location and owner details up front. No surprises at handover.",
    },
]

const trustedOwners = [
    {
        name: "Metro Equipment Co.",
        location: "Dhaka, Savar",
        focus: "Construction equipment",
        initials: "ME",
    },
    {
        name: "FrameHouse Studio",
        location: "Dhaka, Mirpur",
        focus: "Photography & video",
        initials: "FH",
    },
    {
        name: "City Wheels",
        location: "Chattogram, Agrabad",
        focus: "Vehicles & transport",
        initials: "CW",
    },
]

export default async function Page() {
    const [{ items: featured, error: featuredError }, actor] =
        await Promise.all([
            getEquipmentListings(
                new URLSearchParams({ limit: "6", sort: "newest" })
            ),
            getSessionActor(),
        ])

    const cheapest = featured.length
        ? Math.min(...featured.map((item) => Number(item.price) || 0))
        : 0

    const detailHref = (id: string) => {
        const path = `/equipment/${encodeURIComponent(id)}`
        return actor ? path : `/login?next=${encodeURIComponent(path)}`
    }

    return (
        <div>
            <section className="relative overflow-hidden border-b bg-linear-to-b from-muted/50 to-background">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-18 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
                    <Reveal>
                        <span className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground">
                            <BadgeCheck className="size-3.5 text-primary" aria-hidden />
                            Verified owners across Bangladesh
                        </span>
                        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                            Rent the right gear.{" "}
                            <span className="text-primary">
                                Only as long as you need it.
                            </span>
                        </h1>
                        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                            From Dhaka to Chattogram, Rentora connects you with trusted
                            equipment owners — from construction tools to cameras and
                            vehicles. Browse in taka, book your dates and pay securely
                            in a few clicks.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                href="/equipment"
                                className={buttonVariants({
                                    size: "lg",
                                    className: "h-10 px-4 shadow-sm",
                                })}
                            >
                                Browse equipment
                                <ArrowRight aria-hidden />
                            </Link>
                            <Link
                                href="/register"
                                className={buttonVariants({
                                    variant: "outline",
                                    size: "lg",
                                    className: "h-10 px-4",
                                })}
                            >
                                List your equipment
                            </Link>
                        </div>
                        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
                            {highlights.map(({ icon: Icon, label }) => (
                                <span key={label} className="inline-flex items-center gap-2">
                                    <Icon className="size-4 text-primary" aria-hidden />
                                    {label}
                                </span>
                            ))}
                        </div>
                    </Reveal>

                    <Reveal delay={0.12} className="relative hidden lg:block">
                        <div className="relative aspect-4/3 overflow-hidden rounded-3xl border bg-muted shadow-xl shadow-primary/10">
                            <Image
                                src="/images/hero-equipment.jpg"
                                alt="Construction and photography equipment ready for rent"
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/5 to-transparent" />
                            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
                                <div className="rounded-xl border border-white/20 bg-background/90 px-4 py-3 shadow-lg backdrop-blur-md">
                                    <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                                        Daily from
                                    </p>
                                    <p className="text-2xl font-semibold tracking-tight">
                                        {formatBdt(cheapest > 0 ? cheapest : 2400)}
                                    </p>
                                    <p className="text-[11px] text-muted-foreground">
                                        BDT · flexible rental
                                    </p>
                                </div>
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-lg">
                                    <BadgeCheck className="size-3.5" aria-hidden />
                                    Verified gear
                                </span>
                            </div>
                        </div>
                        <div className="absolute -top-4 -right-4 hidden items-center gap-2 rounded-xl border bg-background px-3 py-2 text-xs font-medium shadow-lg sm:flex">
                            <ShieldCheck className="size-4 text-primary" aria-hidden />
                            Secure checkout
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="border-b bg-muted/30">
                <div className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
                    {[
                        { value: "64", label: "districts covered" },
                        { value: "৳", label: "taka-first pricing" },
                        { value: "6", label: "equipment categories" },
                        { value: "24/7", label: "browse and book" },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="flex items-baseline gap-2 rounded-xl border bg-card px-4 py-3"
                        >
                            <span className="text-xl font-semibold tracking-tight text-primary">
                                {stat.value}
                            </span>
                            <span className="text-xs text-muted-foreground">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            <section
                id="featured"
                className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
            >
                <Reveal className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                            Featured equipment
                        </p>
                        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                            Fresh listings from verified owners
                        </h2>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                            Six approved items, recently added and ready to book.
                            Every listing is reviewed before it appears here.
                        </p>
                    </div>
                    <Link
                        href="/equipment"
                        className={buttonVariants({
                            variant: "outline",
                            size: "sm",
                            className: "h-9",
                        })}
                    >
                        View all equipment
                        <ArrowRight aria-hidden />
                    </Link>
                </Reveal>

                {featuredError ? (
                    <div className="mt-8 rounded-2xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                        {featuredError} Please try again shortly.
                    </div>
                ) : featured.length === 0 ? (
                    <div className="mt-8 rounded-3xl border border-dashed bg-muted/20 py-14 text-center">
                        <p className="text-sm text-muted-foreground">
                            Approved listings will appear here as owners publish
                            equipment.
                        </p>
                    </div>
                ) : (
                    <Reveal className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        {featured.map((item) => {
                            const rentalLabel =
                                rentalLabels[item.rentalType] ??
                                item.rentalType ??
                                "Daily"

                            return (
                                <article
                                    key={item.id || item.name}
                                    className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
                                >
                                    <div className="relative aspect-4/3 overflow-hidden bg-muted">
                                        <EquipmentDetailImage
                                            src={item.image}
                                            alt={item.name}
                                        />
                                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/5 to-transparent" />
                                        <span className="absolute top-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-full border border-white/20 bg-background/90 px-2.5 py-1 text-[11px] font-medium shadow-sm backdrop-blur-md">
                                            {item.category}
                                        </span>
                                        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3">
                                            <span className="inline-flex min-w-0 items-center gap-1.5 text-[11px] font-medium text-white drop-shadow">
                                                <MapPin
                                                    className="size-3.5 shrink-0"
                                                    aria-hidden
                                                />
                                                <span className="truncate">
                                                    {item.location || "Location not set"}
                                                </span>
                                            </span>
                                            <span className="shrink-0 rounded-lg border border-white/20 bg-background/90 px-2 py-1 text-[10px] font-semibold tracking-wide uppercase backdrop-blur-md">
                                                {rentalLabel}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex flex-1 flex-col p-5">
                                        <h3 className="truncate text-base font-semibold tracking-tight transition-colors group-hover:text-primary">
                                            {item.name}
                                        </h3>
                                        <p className="mt-1 truncate text-xs text-muted-foreground">
                                            {item.brand || "Unbranded"}
                                            {item.model ? ` · ${item.model}` : ""}
                                        </p>
                                        <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
                                            {item.description ||
                                                "No description provided."}
                                        </p>

                                        <div className="mt-auto pt-4">
                                            <div className="flex items-end justify-between gap-3 rounded-xl border bg-muted/30 p-3.5 transition-colors group-hover:bg-muted/50">
                                                <div className="min-w-0">
                                                    <p className="text-[10px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                                                        From
                                                    </p>
                                                    <p className="mt-0.5 truncate text-xl font-bold tracking-tight tabular-nums">
                                                        {formatBdt(item.price)}
                                                    </p>
                                                    <p className="text-[11px] text-muted-foreground">
                                                        per {rentalLabel.toLowerCase()}
                                                    </p>
                                                </div>
                                                <Link
                                                    href={detailHref(item.id)}
                                                    className={buttonVariants({
                                                        size: "sm",
                                                        className:
                                                            "h-9 shrink-0 px-3 shadow-sm",
                                                    })}
                                                >
                                                    View details
                                                    <ArrowUpRight aria-hidden />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            )
                        })}
                    </Reveal>
                )}
            </section>

            <section className="border-y bg-muted/30">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <Reveal>
                        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                            Browse by category
                        </p>
                        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                            Popular categories
                        </h2>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                            Six categories cover most site, studio and event
                            needs. Pick one to jump straight into filtered
                            results.
                        </p>
                    </Reveal>

                    <Reveal
                        delay={0.08}
                        className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
                    >
                        {categories.map(({ name, description, icon: Icon }) => (
                            <Link
                                key={name}
                                href={`/equipment?category=${encodeURIComponent(name)}`}
                                className="group flex flex-col rounded-2xl border bg-card p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
                            >
                                <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                    <Icon className="size-5" aria-hidden />
                                </span>
                                <h3 className="mt-4 text-sm font-semibold tracking-tight">
                                    {name}
                                </h3>
                                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                    {description}
                                </p>
                                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-primary">
                                    Explore
                                    <ArrowRight className="size-3.5" aria-hidden />
                                </span>
                            </Link>
                        ))}
                    </Reveal>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
                    <Reveal>
                        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                            Why choose us
                        </p>
                        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                            Built for practical, local rentals
                        </h2>
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                            Rentora focuses on the details that make a rental
                            work in real life — clear prices, verified owners,
                            flexible dates and protected payments.
                        </p>
                        <div className="mt-6 inline-flex items-center gap-2 rounded-xl border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
                            <Sparkles className="size-4 text-primary" aria-hidden />
                            Every listing is admin-approved before it goes live.
                        </div>
                    </Reveal>

                    <Reveal delay={0.08} className="grid gap-4 sm:grid-cols-2">
                        {benefits.map(({ icon: Icon, title, description }) => (
                            <div
                                key={title}
                                className="rounded-2xl border bg-card p-5 shadow-xs"
                            >
                                <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                                    <Icon className="size-5" aria-hidden />
                                </span>
                                <h3 className="mt-4 text-sm font-semibold tracking-tight">
                                    {title}
                                </h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </Reveal>
                </div>
            </section>

            <section className="border-y bg-muted/30">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <Reveal className="text-center">
                        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                            How it works
                        </p>
                        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                            Four steps from search to site
                        </h2>
                        <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                            No calling around and no unclear rates. Keep the
                            whole rental journey in one place.
                        </p>
                    </Reveal>

                    <Reveal
                        delay={0.08}
                        className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                    >
                        {steps.map(({ icon: Icon, title, description }, index) => (
                            <div
                                key={title}
                                className="relative overflow-hidden rounded-2xl border bg-card p-6 shadow-xs"
                            >
                                <span
                                    aria-hidden
                                    className="absolute -top-3 -right-1 text-6xl font-semibold tracking-tighter text-primary/8"
                                >
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <span className="relative grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                                    <Icon className="size-5" aria-hidden />
                                </span>
                                <h3 className="relative mt-5 text-sm font-semibold tracking-tight">
                                    {title}
                                </h3>
                                <p className="relative mt-1.5 text-xs leading-relaxed text-muted-foreground">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </Reveal>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                <Reveal>
                    <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                        Customer reviews
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                        Renters who found what they needed
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                        Real-world rentals, from last-minute event gear to
                        long-running site equipment.
                    </p>
                </Reveal>

                <Reveal
                    delay={0.08}
                    className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
                >
                    {reviews.map((review) => (
                        <figure
                            key={review.name}
                            className="flex flex-col rounded-2xl border bg-card p-5 shadow-xs"
                        >
                            <div className="flex items-center gap-1">
                                {Array.from({ length: 5 }).map((_, index) => (
                                    <Star
                                        key={index}
                                        className={
                                            index < review.rating
                                                ? "size-3.5 fill-amber-400 text-amber-400"
                                                : "size-3.5 text-muted-foreground/40"
                                        }
                                        aria-hidden
                                    />
                                ))}
                                <span className="ml-auto text-xs font-medium text-muted-foreground">
                                    {review.rating}.0
                                </span>
                            </div>
                            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground">
                                <Quote
                                    className="mb-1 size-4 text-primary/50"
                                    aria-hidden
                                />
                                {review.comment}
                            </blockquote>
                            <figcaption className="mt-5 flex items-center gap-3 border-t pt-4">
                                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-[11px] font-semibold text-primary">
                                    {review.initials}
                                </span>
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium">
                                        {review.name}
                                    </p>
                                    <p className="truncate text-xs text-muted-foreground">
                                        {review.role}
                                    </p>
                                </div>
                                <BadgeCheck
                                    className="ml-auto size-4 shrink-0 text-primary"
                                    aria-hidden
                                />
                            </figcaption>
                        </figure>
                    ))}
                </Reveal>
            </section>

            <section className="border-y bg-muted/30">
                <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:px-8 lg:py-24">
                    <Reveal>
                        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                            Trusted owners
                        </p>
                        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                            Local businesses, real equipment
                        </h2>
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                            Owners keep their listings, rates and availability
                            up to date. You get clear terms before you book and
                            a direct record of every rental.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <span className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1.5 text-xs text-muted-foreground">
                                <CheckCircle2 className="size-3.5 text-primary" aria-hidden />
                                ID-checked owners
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1.5 text-xs text-muted-foreground">
                                <CheckCircle2 className="size-3.5 text-primary" aria-hidden />
                                Admin-approved listings
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1.5 text-xs text-muted-foreground">
                                <CheckCircle2 className="size-3.5 text-primary" aria-hidden />
                                Booking history
                            </span>
                        </div>
                    </Reveal>

                    <Reveal delay={0.08} className="space-y-3">
                        {trustedOwners.map((owner) => (
                            <div
                                key={owner.name}
                                className="flex items-center gap-4 rounded-2xl border bg-card p-4 shadow-xs"
                            >
                                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-xs font-bold text-primary">
                                    {owner.initials}
                                </span>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-semibold">
                                        {owner.name}
                                    </p>
                                    <p className="truncate text-xs text-muted-foreground">
                                        {owner.focus} · {owner.location}
                                    </p>
                                </div>
                                <BadgeCheck
                                    className="size-4 shrink-0 text-primary"
                                    aria-hidden
                                />
                            </div>
                        ))}
                    </Reveal>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                <Reveal className="relative overflow-hidden rounded-3xl border bg-linear-to-br from-primary/12 via-primary/5 to-transparent p-6 sm:p-10">
                    <span className="absolute -top-20 -right-12 size-64 rounded-full bg-primary/10 blur-3xl" />
                    <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
                        <div>
                            <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                                Get started
                            </p>
                            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                                Ready when your next project is
                            </h2>
                            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                                Browse the catalog to book equipment, or create
                                an owner account to turn idle gear into income.
                            </p>
                        </div>
                        <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                            <Link
                                href="/equipment"
                                className={buttonVariants({
                                    size: "lg",
                                    className: "h-10 px-4 shadow-sm",
                                })}
                            >
                                Browse equipment
                                <ArrowRight aria-hidden />
                            </Link>
                            <Link
                                href="/register"
                                className={buttonVariants({
                                    variant: "outline",
                                    size: "lg",
                                    className: "h-10 px-4",
                                })}
                            >
                                List your equipment
                            </Link>
                        </div>
                    </div>
                </Reveal>
            </section>
        </div>
    )
}
