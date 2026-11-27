import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

type PagePlaceholderProps = {
    title: string
    description: string
}

export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
    return (
        <div className="mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-3xl items-center px-4 py-20 sm:px-6 lg:px-8">
            <div className="w-full rounded-2xl border bg-card p-8 text-center shadow-sm sm:p-12">
                <span className="mx-auto grid size-12 place-items-center rounded-xl bg-primary/10 text-lg font-semibold text-primary">
                    R
                </span>
                <h1 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">
                    {title}
                </h1>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {description}
                </p>
                <Link
                    href="/"
                    className={buttonVariants({ variant: "outline", className: "mt-8" })}
                >
                    <ArrowLeft aria-hidden />
                    Back to home
                </Link>
            </div>
        </div>
    )
}
