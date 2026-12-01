import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, Compass, Search } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

export const metadata: Metadata = {
    title: "Page not found | Rentora",
    description: "The page you were looking for does not exist.",
}

export default function NotFound() {
    return (
        <div className="mx-auto flex min-h-[70svh] max-w-lg flex-col justify-center px-4 py-16">
            <div className="rounded-3xl border bg-card p-6 text-center shadow-xs sm:p-8">
                <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                    <Compass className="size-5" aria-hidden />
                </span>
                <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                    404
                </p>
                <h1 className="mt-2 text-2xl font-semibold tracking-tight">
                    This page is off the map
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    The page you were looking for may have moved, or the link
                    might be out of date. Try browsing the equipment catalog
                    instead.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                        href="/equipment"
                        className={buttonVariants({ className: "flex-1" })}
                    >
                        <Search aria-hidden />
                        Browse equipment
                    </Link>
                    <Link
                        href="/"
                        className={buttonVariants({
                            variant: "outline",
                            className: "flex-1",
                        })}
                    >
                        <ArrowLeft aria-hidden />
                        Go home
                    </Link>
                </div>
            </div>
        </div>
    )
}
