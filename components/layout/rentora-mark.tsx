"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Bespoke Rentora mark - a mini excavator illustration, drawn from scratch.
 * No letter, no gear, no settings/refresh icon.
 */
export function RentoraMark({ className }: { className?: string }) {
    const id = React.useId().replace(/:/g, "")
    const bodyGradient = `rentora-body-${id}`
    const glowId = `rentora-glow-${id}`

    return (
        <svg
            viewBox="0 0 48 48"
            role="img"
            aria-label="Rentora equipment"
            className={cn(
                "size-8 transition-transform duration-300 ease-out group-hover/logo:scale-105 sm:size-9",
                className
            )}
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <linearGradient id={bodyGradient} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" style={{ stopColor: "var(--primary)" }} />
                    <stop offset="100%" style={{ stopColor: "var(--primary-light)" }} />
                </linearGradient>
                <radialGradient id={glowId}>
                    <stop
                        offset="0%"
                        style={{ stopColor: "var(--primary-light)" }}
                        stopOpacity="0.6"
                    />
                    <stop
                        offset="100%"
                        style={{ stopColor: "var(--primary-light)" }}
                        stopOpacity="0"
                    />
                </radialGradient>
            </defs>

            <circle
                cx="24"
                cy="25"
                r="19"
                fill={`url(#${glowId})`}
                className="opacity-0 transition-opacity duration-300 group-hover/logo:opacity-100"
            />

            {/* tracks */}
            <rect x="5" y="37" width="28" height="6" rx="3" fill="var(--primary)" />
            <circle cx="11" cy="40" r="1.6" fill="var(--primary-foreground)" opacity="0.9" />
            <circle cx="18" cy="40" r="1.6" fill="var(--primary-foreground)" opacity="0.9" />
            <circle cx="25" cy="40" r="1.6" fill="var(--primary-foreground)" opacity="0.9" />

            {/* body + cabin */}
            <path
                d="M9 37 L11 27 a4 4 0 0 1 4-3.2 h9 a4 4 0 0 1 4 3.2 l2 10 Z"
                fill={`url(#${bodyGradient})`}
            />
            <path
                d="M17 25 h6 v7 h-8 v-4 a3 3 0 0 1 2-3 Z"
                fill="var(--primary-foreground)"
                opacity="0.92"
            />

            {/* boom + stick + bucket */}
            <path
                d="M28 28 L38 14"
                stroke="var(--primary)"
                strokeWidth="4.5"
                strokeLinecap="round"
            />
            <path
                d="M38 14 L42 27"
                stroke="var(--primary-light)"
                strokeWidth="3.5"
                strokeLinecap="round"
            />
            <path
                d="M42 27 a6 6 0 0 1-9 4 l2.5-4.5 Z"
                fill="var(--primary)"
            />
        </svg>
    )
}
