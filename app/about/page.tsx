import type { Metadata } from "next"
import Link from "next/link"
import {
    ArrowRight,
    BadgeCheck,
    CreditCard,
    Handshake,
    HeartHandshake,
    ShieldCheck,
    Sparkles,
    Truck,
    UsersRound,
} from "lucide-react"

import { PageHero } from "@/components/layout/page-hero"
import { SectionHeading } from "@/components/layout/section-heading"
import { buttonVariants } from "@/components/ui/button"

export const metadata: Metadata = {
    title: "About Us | Rentora",
    description:
        "Learn why Rentora was built: a Bangladesh-first equipment rental marketplace with verified owners, taka pricing and simple booking.",
}

const stats = [
    { value: "64", label: "districts across Bangladesh" },
    { value: "৳", label: "taka-first, local pricing" },
    { value: "24/7", label: "browse and book online" },
    { value: "3", label: "steps from search to booking" },
]

const values = [
    {
        icon: ShieldCheck,
        title: "Trust by default",
        description:
            "Listings are reviewed, owners are identifiable, and every detail is up front — so you know exactly what you are booking.",
    },
    {
        icon: BadgeCheck,
        title: "Honest pricing",
        description:
            "Rates are shown in Bangladeshi taka with clear rental periods. No surprise charges, no confusing conversions.",
    },
    {
        icon: Truck,
        title: "Made for real work",
        description:
            "From construction sites and farms to shoots and events, we focus on gear people actually use every day.",
    },
    {
        icon: HeartHandshake,
        title: "Local, human support",
        description:
            "Questions happen before and after a booking. Our team understands the local context and helps both sides move forward.",
    },
    {
        icon: CreditCard,
        title: "Secure by design",
        description:
            "Stripe-powered checkout keeps payments protected and gives renters and owners a reliable record of every booking.",
    },
    {
        icon: UsersRound,
        title: "Owners grow with us",
        description:
            "Idle equipment becomes income. Rentora gives owners a simple way to get discovered beyond their immediate network.",
    },
]

export default function AboutPage() {
    return (
        <div>
            <PageHero
                eyebrow="About Rentora"
                current="About Us"
                title="Renting equipment should feel simple, local and fair."
                description="Rentora is a Bangladesh-first marketplace that connects people who need equipment with verified owners who already have it — priced in taka, booked in minutes."
            >
                <div className="flex flex-wrap gap-3">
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
                        href="/contact"
                        className={buttonVariants({
                            variant: "outline",
                            size: "lg",
                            className: "h-10 px-4",
                        })}
                    >
                        Talk to us
                    </Link>
                </div>
            </PageHero>

            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
                    <div>
                        <SectionHeading
                            eyebrow="Our story"
                            title="One marketplace for equipment that should not sit idle."
                        />
                        <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                            <p>
                                Rentora started with a problem we saw on every project:
                                good equipment sat unused while the people who needed
                                it wasted days scrolling through scattered posts,
                                unclear prices and unreliable contacts.
                            </p>
                            <p>
                                So we built one clear place for both sides. Owners can
                                list what they already own, and renters can compare
                                verified options by category, location and daily rate
                                — all in Bangladeshi taka.
                            </p>
                            <p>
                                We are designing for Bangladesh from day one: local
                                needs, local payment expectations, and a rental flow
                                that works whether the gear is needed for a single
                                day or an entire season.
                            </p>
                        </div>
                    </div>

                    <div className="rounded-3xl border bg-card p-6 shadow-sm sm:p-8">
                        <div className="flex items-center gap-3">
                            <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                                <Sparkles className="size-5" aria-hidden />
                            </span>
                            <div>
                                <p className="text-sm font-semibold">Rentora at a glance</p>
                                <p className="text-xs text-muted-foreground">
                                    Built for the way Bangladesh rents
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8">
                            {stats.map((stat) => (
                                <div key={stat.label}>
                                    <p className="text-3xl font-semibold tracking-tight text-primary">
                                        {stat.value}
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 flex items-center gap-2 border-t pt-6 text-xs text-muted-foreground">
                            <ShieldCheck className="size-4 text-primary" aria-hidden />
                            Verified listings · transparent booking
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-y bg-muted/40">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <SectionHeading
                        eyebrow="What we stand for"
                        title="Principles behind every listing"
                        description="A marketplace only works when both sides feel safe. These are the decisions that guide what we build."
                        align="center"
                    />
                    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {values.map(({ icon: Icon, title, description }) => (
                            <div
                                key={title}
                                className="rounded-2xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
                            >
                                <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                                    <Icon className="size-5" aria-hidden />
                                </span>
                                <h3 className="mt-5 text-base font-semibold tracking-tight">
                                    {title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                <div className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-3xl border bg-card p-6 shadow-sm sm:p-8">
                        <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                            <BadgeCheck className="size-5" aria-hidden />
                        </span>
                        <h3 className="mt-5 text-xl font-semibold tracking-tight">
                            For renters
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            Get the right gear without the back-and-forth.
                        </p>
                        <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                            {[
                                "Compare verified equipment in one place",
                                "See clear daily, weekly and monthly taka rates",
                                "Book secure dates with Stripe checkout",
                                "Coordinate collection and return with confidence",
                            ].map((item) => (
                                <li key={item} className="flex items-start gap-2.5">
                                    <span
                                        aria-hidden
                                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                                    />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <Link
                            href="/equipment"
                            className={buttonVariants({ variant: "outline", className: "mt-8" })}
                        >
                            Browse equipment
                            <ArrowRight aria-hidden />
                        </Link>
                    </div>

                    <div className="rounded-3xl border bg-card p-6 shadow-sm sm:p-8">
                        <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                            <Handshake className="size-5" aria-hidden />
                        </span>
                        <h3 className="mt-5 text-xl font-semibold tracking-tight">
                            For owners
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            Turn spare equipment into steady extra income.
                        </p>
                        <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                            {[
                                "List equipment with photos, rates and availability",
                                "Reach renters beyond your local network",
                                "Manage booking requests from one dashboard",
                                "Build trust through verified, reviewed rentals",
                            ].map((item) => (
                                <li key={item} className="flex items-start gap-2.5">
                                    <span
                                        aria-hidden
                                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                                    />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <Link
                            href="/register"
                            className={buttonVariants({ variant: "outline", className: "mt-8" })}
                        >
                            List your equipment
                            <ArrowRight aria-hidden />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
                <div className="relative overflow-hidden rounded-3xl border bg-linear-to-br from-primary/10 via-background to-background p-8 sm:p-12">
                    <div
                        aria-hidden
                        className="pointer-events-none absolute -right-16 -bottom-20 size-64 rounded-full bg-primary/10 blur-3xl"
                    />
                    <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                        <div className="max-w-xl">
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                                Get started
                            </p>
                            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                                Your next project needs the right tools.
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                                Explore verified equipment across Bangladesh, or put
                                your own gear to work.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/equipment"
                                className={buttonVariants({
                                    size: "lg",
                                    className: "h-10 px-4 shadow-sm",
                                })}
                            >
                                Find equipment
                                <ArrowRight aria-hidden />
                            </Link>
                            <Link
                                href="/how-it-works"
                                className={buttonVariants({
                                    variant: "outline",
                                    size: "lg",
                                    className: "h-10 px-4",
                                })}
                            >
                                How it works
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
