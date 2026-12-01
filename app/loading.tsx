import { LoaderCircle } from "lucide-react"

export default function Loading() {
    return (
        <div
            className="flex min-h-[60svh] flex-col items-center justify-center gap-3 px-4 py-20"
            role="status"
            aria-live="polite"
        >
            <LoaderCircle
                className="size-7 animate-spin text-primary"
                aria-hidden
            />
            <p className="text-sm text-muted-foreground">Loading Rentora…</p>
        </div>
    )
}
