import Link from "next/link"
import {
    ArrowRight,
    BadgeCheck,
    ChevronRight,
    MapPin,
    Package,
    ShieldCheck,
    Sparkles,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

export type EquipmentHeroStats = {
    listings: number
    units: number
    cities: number
    startingPrice: string
}

function HeroStat({
    icon: Icon,
    label,
    value,
}: {
    icon: LucideIcon
    label: string
    value: string
}) {
    return (
        <div className="flex items-center gap-3 px-4 py-4 sm:px-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/10">
                <Icon className="size-5" aria-hidden />
            </span>
            <div className="min-w-0">
                <p className="text-[10px] font-semibold tracking-[0.14em] text-muted-foreground uppercase sm:text-[11px]">
                    {label}
                </p>
                <p className="mt-0.5 truncate text-lg font-semibold tracking-tight tabular-nums sm:text-xl">
                    {value}
                </p>
            </div>
        </div>
    )
}

/** Bespoke banner for the public catalog: story on the left, showcase on the right. */
export function EquipmentHero({ stats }: { stats: EquipmentHeroStats }) {
    return (
        <>
            <section className="relative isolate overflow-hidden border-b bg-linear-to-br from-primary/10 via-background to-accent/70">
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] opacity-70 [background-size:20px_20px] [mask-image:linear-gradient(to_right,black,transparent_78%)]"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute -top-40 -right-24 size-[28rem] rounded-full bg-primary/15 blur-3xl"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute -bottom-48 left-1/4 size-96 rounded-full bg-primary/5 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl px-4 pt-8 pb-24 sm:px-6 lg:px-8 lg:pt-10 lg:pb-32">
                <nav
                    aria-label="Breadcrumb"
                    className="flex items-center gap-1.5 text-xs text-muted-foreground"
                >
                    <Link
                        href="/"
                        className="rounded-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                        Home
                    </Link>
                    <ChevronRight className="size-3" aria-hidden />
                    <span aria-current="page" className="font-medium text-foreground">
                        Equipment
                    </span>
                </nav>

                <div className="mt-9 grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)] lg:gap-16">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-xs backdrop-blur">
                            <span aria-hidden className="size-1.5 rounded-full bg-primary" />
                            Rentora equipment marketplace
                        </span>

                        <h1 className="mt-6 text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.4rem]">
                            Rent the{" "}
                            <span className="text-primary">right equipment</span>,
                            right when you need it.
                        </h1>

                        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                            One catalog for every project. Compare verified listings
                            from owners across Bangladesh, check availability and
                            book with confidence — all in taka.
                        </p>

                        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
                            <span className="inline-flex items-center gap-2">
                                <BadgeCheck className="size-4 text-primary" aria-hidden />
                                Verified owners
                            </span>
                            <span className="inline-flex items-center gap-2">
                                <ShieldCheck className="size-4 text-primary" aria-hidden />
                                Admin approved
                            </span>
                            <span className="inline-flex items-center gap-2">
                                <MapPin className="size-4 text-primary" aria-hidden />
                                Across Bangladesh
                            </span>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <Link
                                href="#equipment-listings"
                                className={buttonVariants({
                                    size: "lg",
                                    className: "h-10 rounded-xl px-5",
                                })}
                            >
                                Browse equipment
                                <ArrowRight aria-hidden />
                            </Link>
                            <Link
                                href="/how-it-works"
                                className={buttonVariants({
                                    variant: "outline",
                                    size: "lg",
                                    className: "h-10 rounded-xl px-5",
                                })}
                            >
                                How it works
                            </Link>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="relative overflow-hidden rounded-[2rem] border bg-card p-2 shadow-2xl shadow-primary/10 ring-1 ring-primary/10">
                            <div className="relative aspect-4/3 overflow-hidden rounded-[1.5rem] bg-muted">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src="/images/hero-equipment.jpg"
                                    alt="Heavy equipment ready for rent"
                                    className="size-full object-cover"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
                                <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-background/90 px-3 py-1.5 text-[11px] font-semibold shadow-sm backdrop-blur-md">
                                    <span className="size-1.5 rounded-full bg-emerald-500" />
                                    Live catalog
                                </span>
                                <div className="absolute inset-x-5 bottom-5">
                                    <p className="text-xs font-medium tracking-wide text-white/80 uppercase">
                                        Ready to work
                                    </p>
                                    <p className="mt-1 text-xl font-semibold text-white sm:text-2xl">
                                        From excavators to cameras
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute -bottom-6 -left-4 hidden max-w-60 items-center gap-3 rounded-2xl border bg-card/95 p-3 shadow-xl backdrop-blur sm:flex">
                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                                <ShieldCheck className="size-5" aria-hidden />
                            </span>
                            <div className="min-w-0">
                                <p className="text-sm font-semibold">Review before listing</p>
                                <p className="mt-0.5 text-xs text-muted-foreground">
                                    Only approved gear goes live.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </section>

            <div className="relative z-10 mx-auto -mt-16 max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 divide-y divide-border rounded-3xl border bg-card/95 p-2 shadow-xl shadow-primary/5 backdrop-blur md:grid-cols-4 md:divide-x md:divide-y-0">
                    <HeroStat
                        icon={Sparkles}
                        label="Total listings"
                        value={`${stats.listings} equipment`}
                    />
                    <HeroStat
                        icon={Package}
                        label="Ready to rent"
                        value={`${stats.units} units`}
                    />
                    <HeroStat
                        icon={MapPin}
                        label="Cities covered"
                        value={`${stats.cities} locations`}
                    />
                    <HeroStat
                        icon={BadgeCheck}
                        label="Starting from"
                        value={stats.startingPrice}
                    />
                </div>
            </div>
        </>
    )
}
