import Link from "next/link"
import { ArrowRight, Mail, MapPin, ShieldCheck } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { mainNavLinks } from "@/lib/navigation"

import { BrandLogo } from "./brand-logo"

const footerGroups = [
    {
        title: "Explore",
        links: mainNavLinks.slice(1),
    },
    {
        title: "For renters",
        links: [
            { label: "Browse equipment", href: "/equipment" },
            { label: "How booking works", href: "/how-it-works" },
            { label: "My rentals", href: "/dashboard/rentals" },
            { label: "Favorites", href: "/dashboard/favorites" },
        ],
    },
    {
        title: "For owners",
        links: [
            { label: "List your equipment", href: "/register" },
            { label: "Owner dashboard", href: "/dashboard" },
            { label: "Profile settings", href: "/dashboard/profile" },
            { label: "Contact support", href: "/contact" },
        ],
    },
]

export function SiteFooter() {
    return (
        <footer className="border-t bg-muted/30">
            <div className="border-b bg-linear-to-br from-primary/10 via-background to-background">
                <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
                    <div className="max-w-xl">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                            Get started
                        </p>
                        <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                            Need equipment, or have some to spare?
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                            Find verified gear in taka, or put your idle equipment to
                            work. Rentora makes both sides simple.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="/equipment"
                            className={buttonVariants({ className: "h-10 px-4 shadow-sm" })}
                        >
                            Browse equipment
                            <ArrowRight aria-hidden />
                        </Link>
                        <Link
                            href="/register"
                            className={buttonVariants({
                                variant: "outline",
                                className: "h-10 px-4",
                            })}
                        >
                            List your gear
                        </Link>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(3,1fr)] lg:gap-8">
                    <div className="max-w-sm">
                        <BrandLogo />
                        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                            A Bangladesh-first marketplace for equipment rental.
                            Verified owners, transparent taka pricing and a booking
                            flow that just works.
                        </p>
                        <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                            <a
                                href="mailto:support@rentora.bd"
                                className="flex items-center gap-2.5 transition-colors hover:text-foreground"
                            >
                                <Mail className="size-4 shrink-0 text-primary" aria-hidden />
                                support@rentora.bd
                            </a>
                            <p className="flex items-center gap-2.5">
                                <MapPin className="size-4 shrink-0 text-primary" aria-hidden />
                                Dhaka, Bangladesh
                            </p>
                        </div>
                    </div>

                    {footerGroups.map((group) => (
                        <nav key={group.title} aria-label={`${group.title} links`}>
                            <h3 className="text-sm font-semibold text-foreground">
                                {group.title}
                            </h3>
                            <ul className="mt-5 space-y-3">
                                {group.links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-muted-foreground transition-colors hover:text-foreground hover:underline hover:underline-offset-4"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>

                <div className="mt-12 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-muted-foreground">
                        © {new Date().getFullYear()} Rentora. All rights reserved.
                    </p>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                        <span>Made for Bangladesh</span>
                        <span className="inline-flex items-center gap-1.5">
                            <ShieldCheck className="size-3.5 text-primary" aria-hidden />
                            Prices in ৳ BDT
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    )
}
