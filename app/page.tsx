import Image from "next/image"
import Link from "next/link"
import {
    ArrowRight,
    BadgeCheck,
    CalendarDays,
    CreditCard,
    Search,
    ShieldCheck,
    Truck,
} from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

const highlights = [
    { icon: ShieldCheck, label: "Verified owners" },
    { icon: Truck, label: "Island-wide delivery" },
    { icon: BadgeCheck, label: "Secure payments" },
]

const steps = [
    {
        icon: Search,
        title: "Browse & compare",
        description: "Find approved equipment near you, in taka.",
    },
    {
        icon: CalendarDays,
        title: "Pick your dates",
        description: "Daily, weekly or monthly — your call.",
    },
    {
        icon: CreditCard,
        title: "Pay securely",
        description: "Checkout with Stripe and book instantly.",
    },
]

export default function Page() {
    return (
        <div>
            <section className="relative overflow-hidden border-b bg-linear-to-b from-muted/50 to-background">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-18 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
                    <div>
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
                    </div>

                    <div className="relative hidden lg:block">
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
                                        ৳2,400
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
                    </div>
                </div>

                <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
                    <div className="grid gap-6 border-t pt-8 sm:grid-cols-3">
                        {steps.map(({ icon: Icon, title, description }) => (
                            <div key={title} className="flex items-start gap-3">
                                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                                    <Icon className="size-4" aria-hidden />
                                </span>
                                <div>
                                    <p className="text-sm font-semibold">{title}</p>
                                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                                        {description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <h2 className="text-2xl font-semibold tracking-tight">
                    Home sections are next
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    Featured equipment, categories, reviews and trust signals will be
                    built here. The navigation and hero above are ready to use.
                </p>
            </section>
        </div>
    )
}
