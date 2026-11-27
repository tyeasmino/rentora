import type { Metadata } from "next"
import Link from "next/link"
import {
    ArrowRight,
    BadgeCheck,
    CalendarCheck2,
    ChevronDown,
    ClipboardCheck,
    CreditCard,
    Headphones,
    Search,
    ShieldCheck,
    Truck,
    UserRound,
} from "lucide-react"

import { PageHero } from "@/components/layout/page-hero"
import { SectionHeading } from "@/components/layout/section-heading"
import { buttonVariants } from "@/components/ui/button"

export const metadata: Metadata = {
    title: "How It Works | Rentora",
    description:
        "Browse verified equipment, choose your dates, pay securely and get to work. See how renting and listing works on Rentora.",
}

const steps = [
    {
        number: "01",
        icon: UserRound,
        title: "Create your free account",
        description:
            "Sign up as a renter or an owner. A few details are all it takes to get started.",
    },
    {
        number: "02",
        icon: Search,
        title: "Find the right equipment",
        description:
            "Filter by category, location and daily taka rate. Compare photos and owner details before you choose.",
    },
    {
        number: "03",
        icon: CreditCard,
        title: "Book and pay securely",
        description:
            "Select your rental dates, confirm availability and complete checkout with Stripe.",
    },
    {
        number: "04",
        icon: Truck,
        title: "Collect, use, return",
        description:
            "Coordinate handover with the owner, use the equipment, then return it on your schedule.",
    },
]

const reassurance = [
    {
        icon: BadgeCheck,
        title: "Listings you can check",
        description:
            "Equipment details, rates and ownership are visible up front, so you can compare with confidence.",
    },
    {
        icon: CalendarCheck2,
        title: "Dates that fit your plan",
        description:
            "Rent by the day, week or month. Availability is confirmed before payment, not after.",
    },
    {
        icon: Headphones,
        title: "Help along the way",
        description:
            "From a question about a listing to a booking issue, support is a message away.",
    },
]

const faqs = [
    {
        question: "Is it free to browse equipment?",
        answer:
            "Yes. You can explore listings, compare taka rates and read equipment details without an account. You only need to sign up when you are ready to book or list your own gear.",
    },
    {
        question: "How are rental prices shown?",
        answer:
            "All prices are displayed in Bangladeshi taka (৳). Listings show the rental period clearly, so you can compare daily, weekly and monthly rates without currency conversion.",
    },
    {
        question: "Can I list my own equipment?",
        answer:
            "Yes. Register as an owner, add photos, a description, your taka rate and availability. Your listing becomes part of the same search renters use.",
    },
    {
        question: "Which payment method is used?",
        answer:
            "Checkout is powered by Stripe. Payment happens only after you have selected your equipment and rental dates.",
    },
    {
        question: "Where does Rentora operate?",
        answer:
            "Rentora is built for Bangladesh-wide use, with listings and renters across major cities and beyond. Availability depends on what owners have listed in your area.",
    },
]

export default function HowItWorksPage() {
    return (
        <div>
            <PageHero
                eyebrow="How it works"
                current="How It Works"
                title="From search to site in four simple steps."
                description="No calling around, no unclear prices. Rentora keeps the whole rental journey in one place — browse in taka, book your dates and get to work."
            >
                <div className="flex flex-wrap gap-3">
                    <Link
                        href="/equipment"
                        className={buttonVariants({
                            size: "lg",
                            className: "h-10 px-4 shadow-sm",
                        })}
                    >
                        Start browsing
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
            </PageHero>

            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                <SectionHeading
                    eyebrow="The rental flow"
                    title="Four steps, start to finish"
                    description="Designed to be quick for renters and straightforward for owners."
                    align="center"
                />

                <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {steps.map(({ number, icon: Icon, title, description }) => (
                        <div
                            key={number}
                            className="group relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                        >
                            <span
                                aria-hidden
                                className="absolute -top-3 -right-1 text-6xl font-semibold tracking-tighter text-primary/8"
                            >
                                {number}
                            </span>
                            <div className="relative">
                                <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                                    <Icon className="size-5" aria-hidden />
                                </span>
                                <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-primary">
                                    Step {number}
                                </p>
                                <h3 className="mt-2 text-base font-semibold tracking-tight">
                                    {title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                    {description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1.5">
                        <ShieldCheck className="size-3.5 text-primary" aria-hidden />
                        Verified listings
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1.5">
                        <CreditCard className="size-3.5 text-primary" aria-hidden />
                        Secure checkout
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1.5">
                        <ClipboardCheck className="size-3.5 text-primary" aria-hidden />
                        Clear rental terms
                    </span>
                </div>
            </section>

            <section className="border-y bg-muted/40">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <SectionHeading
                        eyebrow="Good to know"
                        title="Everything between booking and return"
                        description="A rental is more than a payment. We paid attention to the details that make it work in practice."
                    />
                    <div className="mt-10 grid gap-5 md:grid-cols-3">
                        {reassurance.map(({ icon: Icon, title, description }) => (
                            <div key={title} className="rounded-2xl border bg-card p-6 shadow-sm">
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
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                            Renting equipment?
                        </p>
                        <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                            Get the gear, skip the guesswork.
                        </h2>
                        <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                            {[
                                "Search by category, city and taka rate",
                                "Read clear details before you commit",
                                "Choose daily, weekly or monthly rental",
                                "Pay securely and confirm your dates",
                            ].map((item) => (
                                <li key={item} className="flex items-start gap-2.5">
                                    <BadgeCheck
                                        className="mt-0.5 size-4 shrink-0 text-primary"
                                        aria-hidden
                                    />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <Link
                            href="/equipment"
                            className={buttonVariants({ className: "mt-8" })}
                        >
                            Browse all equipment
                            <ArrowRight aria-hidden />
                        </Link>
                    </div>

                    <div className="rounded-3xl border bg-card p-6 shadow-sm sm:p-8">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                            Have equipment to lend?
                        </p>
                        <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                            Let your idle gear earn its keep.
                        </h2>
                        <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                            {[
                                "Create a listing in a few simple steps",
                                "Set your own taka rate and availability",
                                "Reach renters across Bangladesh",
                                "Track requests from your dashboard",
                            ].map((item) => (
                                <li key={item} className="flex items-start gap-2.5">
                                    <BadgeCheck
                                        className="mt-0.5 size-4 shrink-0 text-primary"
                                        aria-hidden
                                    />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <Link
                            href="/register"
                            className={buttonVariants({ className: "mt-8" })}
                        >
                            Create owner account
                            <ArrowRight aria-hidden />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="border-t bg-muted/40">
                <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <SectionHeading
                        eyebrow="FAQ"
                        title="Common questions"
                        description="Still unsure about something? Our team is happy to help."
                        align="center"
                    />
                    <div className="mt-10 space-y-3">
                        {faqs.map(({ question, answer }) => (
                            <details
                                key={question}
                                className="group rounded-xl border bg-card px-5 py-4 shadow-sm"
                            >
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-foreground [&::-webkit-details-marker]:hidden">
                                    {question}
                                    <ChevronDown
                                        className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                                        aria-hidden
                                    />
                                </summary>
                                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                    {answer}
                                </p>
                            </details>
                        ))}
                    </div>
                    <div className="mt-8 text-center text-sm text-muted-foreground">
                        Need a different answer?{" "}
                        <Link
                            href="/contact"
                            className="font-medium text-primary underline-offset-4 hover:underline"
                        >
                            Contact us
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
