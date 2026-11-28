import Link from "next/link"
import { ArrowLeft, PackageOpen } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

export default function EditEquipmentNotFound() {
    return (
        <div className="mx-auto max-w-xl px-4 py-20">
            <div className="rounded-2xl border bg-card p-8 text-center">
                <span className="mx-auto grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                    <PackageOpen className="size-5" aria-hidden />
                </span>
                <h1 className="mt-4 text-xl font-semibold tracking-tight">
                    Listing not available
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    This equipment does not exist, or you do not have permission
                    to edit it.
                </p>
                <Link
                    href="/dashboard/equipment"
                    className={buttonVariants({ className: "mt-6" })}
                >
                    <ArrowLeft aria-hidden />
                    Back to my equipment
                </Link>
            </div>
        </div>
    )
}
