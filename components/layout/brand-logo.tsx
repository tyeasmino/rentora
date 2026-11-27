import Link from "next/link"

import { cn } from "@/lib/utils"

import { RentoraMark } from "./rentora-mark"

type BrandLogoProps = {
  className?: string
  compact?: boolean
}

export function BrandLogo({ className, compact = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="Rentora home"
      className={cn(
        "group/logo inline-flex min-w-0 items-center gap-2 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:gap-2.5",
        className
      )}
    >
      <RentoraMark className="drop-shadow-sm transition-transform duration-300 ease-out group-hover/logo:-rotate-6" />
      <span className="flex min-w-0 flex-col leading-none">
        <span className="flex items-center">
          <span className="truncate text-base font-semibold tracking-tight text-foreground sm:text-lg">
            Rentora
          </span>
          <span
            aria-hidden
            className="ml-1 mt-0.5 size-1.5 rounded-full bg-primary transition-transform duration-300 group-hover/logo:scale-150"
          />
        </span>
        {!compact && (
          <span className="mt-1 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground sm:tracking-[0.18em]">
            Equipment rental
          </span>
        )}
      </span>
    </Link>
  )
}
