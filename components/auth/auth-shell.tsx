import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BadgeCheck, MapPin, ShieldCheck } from "lucide-react"

import { BrandLogo } from "@/components/layout/brand-logo"

type AuthShellProps = {
  mode: "login" | "register"
  children: ReactNode
}

const copy = {
  login: {
    eyebrow: "Welcome back",
    title: "Your rentals are one login away.",
    description:
      "Pick up where you left off — manage bookings, saved equipment and your own listings.",
  },
  register: {
    eyebrow: "Join Rentora",
    title: "Rent gear. Put yours to work.",
    description:
      "One account for both sides of Bangladesh's equipment marketplace — free to create.",
  },
}

const highlights = [
  {
    icon: BadgeCheck,
    title: "Verified equipment",
    description: "Know who you are renting from before you book.",
  },
  {
    icon: ShieldCheck,
    title: "Secure checkout",
    description: "Pay with confidence through Stripe.",
  },
  {
    icon: MapPin,
    title: "Built for Bangladesh",
    description: "Local listings, clear taka pricing, nationwide reach.",
  },
]

export function AuthShell({ mode, children }: AuthShellProps) {
  const panel = copy[mode]

  return (
    <div className="min-h-[calc(100svh-4rem)]">
      <div className="mx-auto grid w-full max-w-7xl lg:grid-cols-[1fr_0.95fr]">
        <div className="flex items-center justify-center px-4 py-10 sm:px-6 lg:px-10 lg:py-16">
          <div className="w-full max-w-md">{children}</div>
        </div>

        <aside className="relative hidden overflow-hidden border-l bg-muted/30 lg:flex lg:flex-col lg:justify-between lg:p-12">
          <div aria-hidden className="absolute inset-0">
            <Image
              src="/images/hero-equipment.jpg"
              alt=""
              fill
              sizes="(max-width: 1024px) 0vw, 45vw"
              className="object-cover opacity-15"
            />
            <div className="absolute inset-0 bg-linear-to-br from-background via-background/92 to-primary/12" />
          </div>

          <div className="relative flex items-center gap-3">
            <BrandLogo />
            <span className="ml-auto rounded-full border bg-background/75 px-2.5 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur">
              Bangladesh
            </span>
          </div>

          <div className="relative my-12 max-w-md">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              {panel.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground lg:text-4xl lg:leading-[1.12]">
              {panel.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {panel.description}
            </p>

            <div className="mt-10 grid gap-3">
              {highlights.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="flex items-start gap-3 rounded-2xl border bg-background/80 p-4 shadow-sm backdrop-blur"
                >
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative rounded-2xl border bg-background/85 p-5 shadow-sm backdrop-blur">
            <p className="text-sm font-medium text-foreground">
              One account, both sides of the marketplace.
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Rent gear for a project, or list your own equipment when it sits idle.
            </p>
            <Link
              href="/how-it-works"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-primary underline-offset-4 hover:underline"
            >
              See how it works
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
