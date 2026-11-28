import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

type PageHeroProps = {
  eyebrow: string
  title: string
  description: string
  current: string
  className?: string
  compact?: boolean
  children?: React.ReactNode
}

/** Shared, consistent hero for the static marketing pages. */
export function PageHero({
  eyebrow,
  title,
  description,
  current,
  className,
  compact = false,
  children,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b bg-linear-to-b from-muted/60 via-background to-background",
        className
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-24 size-96 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-24 size-80 rounded-full bg-primary/5 blur-3xl"
      />

      <div
        className={cn(
          "relative mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 lg:px-8 lg:pt-12 lg:pb-20",
          compact && "pt-5 pb-9 lg:pt-6 lg:pb-10"
        )}
      >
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
            {current}
          </span>
        </nav>

        <div className={cn("mt-10 max-w-3xl", compact && "mt-6")}>
          <span className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-primary" />
            {eyebrow}
          </span>
          <h1
            className={cn(
              "mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]",
              compact && "mt-3 text-3xl sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]"
            )}
          >
            {title}
          </h1>
          <p
            className={cn(
              "mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg",
              compact && "mt-3 text-sm sm:text-base"
            )}
          >
            {description}
          </p>
          {children ? (
            <div className={cn("mt-8", compact && "mt-5")}>{children}</div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
