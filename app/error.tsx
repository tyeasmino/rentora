"use client"

import { AlertTriangle, ArrowLeft, Home, RotateCcw } from "lucide-react"
import Link from "next/link"
import { useEffect } from "react"

import { Button, buttonVariants } from "@/components/ui/button"

export default function ErrorPage({
    error,
    retry,
}: {
    error: unknown
    retry: () => void
}) {
    useEffect(() => {
        console.error(error)
    }, [error])

    return (
        <div className="mx-auto flex min-h-[70svh] max-w-lg flex-col justify-center px-4 py-16">
            <div className="rounded-3xl border bg-card p-6 text-center shadow-xs sm:p-8">
                <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-destructive/10 text-destructive">
                    <AlertTriangle className="size-5" aria-hidden />
                </span>
                <h1 className="mt-5 text-2xl font-semibold tracking-tight">
                    Something went wrong
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    We hit an unexpected error while loading this page. Try
                    again, or head back to safety.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Button
                        onClick={() => retry()}
                        className="flex-1"
                    >
                        <RotateCcw aria-hidden />
                        Try again
                    </Button>
                    <Link
                        href="/"
                        className={buttonVariants({
                            variant: "outline",
                            className: "flex-1",
                        })}
                    >
                        <Home aria-hidden />
                        <ArrowLeft /> Go home
                    </Link>
                </div>
            </div>
        </div>
    )
}
