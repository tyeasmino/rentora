import type { Metadata } from "next"
import Link from "next/link"
import {
    ArrowRight,
    Clock3,
    Mail,
    MapPin,
    MessageCircle,
    Search,
    ShieldCheck,
    UserRoundPlus,
} from "lucide-react"

import { PageHero } from "@/components/layout/page-hero"
import { SectionHeading } from "@/components/layout/section-heading"
import { Button, buttonVariants } from "@/components/ui/button"

export const metadata: Metadata = {
    title: "Contact Us | Rentora",
    description:
        "Get in touch with the Rentora team for booking help, listing questions or support with your account.",
}

const channels = [
    {
        icon: Mail,
        label: "Email support",
        value: "support@rentora.bd",
        hint: "Bookings, listings and account help",
        href: "mailto:support@rentora.bd",
        external: true,
    },
    {
        icon: MessageCircle,
        label: "Send a message",
        value: "Use the form below",
        hint: "We usually reply within one business day",
        href: "#message",
        external: false,
    },
    {
        icon: MapPin,
        label: "Based in",
        value: "Dhaka, Bangladesh",
        hint: "Connecting renters and owners nationwide",
        href: "/about",
        external: false,
    },
]

const quickLinks = [
    {
        icon: Search,
        title: "Browse equipment",
        description: "Compare verified listings and taka rates.",
        href: "/equipment",
    },
    {
        icon: ShieldCheck,
        title: "See how it works",
        description: "Understand booking, payment and return.",
        href: "/how-it-works",
    },
    {
        icon: UserRoundPlus,
        title: "List your gear",
        description: "Turn idle equipment into extra income.",
        href: "/register",
    },
]

const inputClass =
    "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"

export default function ContactPage() {
    return (
        <div>
            <PageHero
                eyebrow="Contact Rentora"
                current="Contact Us"
                title="Questions? We are here to help."
                description="Whether you are booking equipment for the first time or listing your own gear, reach out and we will point you in the right direction."
            >
                <div className="flex flex-wrap gap-3">
                    <a
                        href="mailto:support@rentora.bd"
                        className={buttonVariants({
                            size: "lg",
                            className: "h-10 px-4 shadow-sm",
                        })}
                    >
                        <Mail aria-hidden />
                        Email our team
                    </a>
                    <Link
                        href="#message"
                        className={buttonVariants({
                            variant: "outline",
                            size: "lg",
                            className: "h-10 px-4",
                        })}
                    >
                        Send a message
                    </Link>
                </div>
            </PageHero>

            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                <SectionHeading
                    eyebrow="Get in touch"
                    title="Choose the way that suits you"
                    description="A few ways to reach us — pick whichever is easiest."
                />
                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    {channels.map(({ icon: Icon, label, value, hint, href, external }) => {
                        const content = (
                            <>
                                <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                                    <Icon className="size-5" aria-hidden />
                                </span>
                                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                    {label}
                                </p>
                                <p className="mt-2 text-base font-semibold tracking-tight">
                                    {value}
                                </p>
                                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                                    {hint}
                                </p>
                                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                                    Get in touch
                                    <ArrowRight
                                        className="size-3.5 transition-transform group-hover/card:translate-x-0.5"
                                        aria-hidden
                                    />
                                </span>
                            </>
                        )

                        return external ? (
                            <a
                                key={label}
                                href={href}
                                className="group/card rounded-2xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                            >
                                {content}
                            </a>
                        ) : (
                            <Link
                                key={label}
                                href={href}
                                className="group/card rounded-2xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                            >
                                {content}
                            </Link>
                        )
                    })}
                </div>
            </section>

            <section id="message" className="scroll-mt-24 border-y bg-muted/40">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16 lg:px-8 lg:py-24">
                    <div>
                        <SectionHeading
                            eyebrow="Send a message"
                            title="Tell us what you need"
                            description="Fill in the details below and we will get back to you as soon as we can."
                        />
                        <div className="mt-8 rounded-2xl border bg-card p-6 shadow-sm">
                            <div className="flex items-center gap-3">
                                <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                                    <Clock3 className="size-5" aria-hidden />
                                </span>
                                <div>
                                    <p className="text-sm font-semibold">Response time</p>
                                    <p className="text-xs text-muted-foreground">
                                        Usually within one business day
                                    </p>
                                </div>
                            </div>
                            <div className="mt-6 space-y-3 border-t pt-6 text-sm text-muted-foreground">
                                <p>
                                    For a faster answer, include the equipment name or
                                    your booking date in the message.
                                </p>
                                <p>
                                    Already have an account? Mention the email you used
                                    to register so we can find your details quickly.
                                </p>
                            </div>
                        </div>
                    </div>

                    <form
                        action="mailto:support@rentora.bd"
                        method="post"
                        encType="text/plain"
                        className="rounded-3xl border bg-card p-6 shadow-sm sm:p-8"
                    >
                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Your name
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    required
                                    placeholder="e.g. Rahim Ahmed"
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Email address
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    placeholder="you@example.com"
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div className="mt-5">
                            <label
                                htmlFor="subject"
                                className="mb-2 block text-sm font-medium"
                            >
                                What is this about?
                            </label>
                            <select
                                id="subject"
                                name="subject"
                                defaultValue=""
                                required
                                className={inputClass}
                            >
                                <option value="" disabled>
                                    Choose a topic
                                </option>
                                <option value="Booking help">Booking help</option>
                                <option value="Listing equipment">Listing equipment</option>
                                <option value="Account question">Account question</option>
                                <option value="Partnership">Partnership</option>
                                <option value="Other">Something else</option>
                            </select>
                        </div>

                        <div className="mt-5">
                            <label
                                htmlFor="message"
                                className="mb-2 block text-sm font-medium"
                            >
                                Your message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                required
                                rows={6}
                                placeholder="Tell us a little about what you need..."
                                className={`${inputClass} h-auto min-h-36 resize-y py-3`}
                            />
                        </div>

                        <div className="mt-7 flex flex-wrap items-center gap-4">
                            <Button type="submit" size="lg" className="h-10 px-4 shadow-sm">
                                Open email draft
                                <ArrowRight aria-hidden />
                            </Button>
                            <p className="text-xs leading-relaxed text-muted-foreground">
                                This opens your email app with the message ready to send.
                            </p>
                        </div>
                    </form>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                <SectionHeading
                    eyebrow="Quick links"
                    title="Maybe this answers it already"
                    description="These pages cover the questions we hear most often."
                />
                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    {quickLinks.map(({ icon: Icon, title, description, href }) => (
                        <Link
                            key={title}
                            href={href}
                            className="group/card rounded-2xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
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
                            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                                Open page
                                <ArrowRight
                                    className="size-3.5 transition-transform group-hover/card:translate-x-0.5"
                                    aria-hidden
                                />
                            </span>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    )
}
