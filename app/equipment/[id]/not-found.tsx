import Link from "next/link"
import { ArrowLeft, PackageOpen } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

export default function EquipmentNotFound() {
    return (
        <div className="mx-auto max-w-xl px-4 py-20">
            <div className="rounded-2xl border bg-card p-8 text-center">
                <span className="mx-auto grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                    <PackageOpen className="size-5" aria-hidden />
                </span>
                <h1 className="mt-4 text-xl font-semibold tracking-tight">
                    Equipment not found
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    This listing may have been removed or is not publicly available.
                </p>
                <Link
                    href="/equipment"
                    className={buttonVariants({ className: "mt-6" })}
                >
                    <ArrowLeft aria-hidden />
                    Browse equipment
                </Link>
            </div>
        </div>
    )
}
