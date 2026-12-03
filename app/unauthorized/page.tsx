import Link from "next/link"
import { ShieldX } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

export default function UnauthorizedPage() {
    return (
        <main className="flex min-h-[70vh] items-center justify-center px-4 py-16">
            <div className="mx-auto max-w-md text-center">
                <div className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-destructive/10 text-destructive">
                    <ShieldX className="size-7" aria-hidden />
                </div>
                <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                    Access denied
                </p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                    Unauthorized
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    You do not have permission to access this page. Please sign in with
                    the correct account or go back to your dashboard.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <Link href="/dashboard" className={buttonVariants()}>
                        Go to dashboard
                    </Link>
                    <Link
                        href="/"
                        className={buttonVariants({ variant: "outline" })}
                    >
                        Home
                    </Link>
                </div>
            </div>
        </main>
    )
}
