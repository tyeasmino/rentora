import type { ComponentType, ReactNode } from "react"
import Link from "next/link"
import {
    AlertCircle,
    ArrowRight,
    CalendarDays,
    CheckCircle2,
    Clock3,
    Crown,
    Hash,
    LogIn,
    MapPin,
    Package,
    ReceiptText,
    ShieldCheck,
    Sparkles,
    UserRound,
    Wallet,
} from "lucide-react"

import { EquipmentDetailImage } from "@/components/equipment/equipment-detail-image"
import { Button, buttonVariants } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { checkoutVerify, type CheckoutBooking } from "@/lib/checkout-api"
import { formatBdt } from "@/lib/format-price"

function formatDate(value?: string) {
    if (!value) return "—"
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return "—"
    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    })
}

function DetailRow({
    icon: Icon,
    label,
    value,
    wide,
}: {
    icon: ComponentType<{ className?: string }>
    label: string
    value: string
    wide?: boolean
}) {
    return (
        <div
            className={
                wide
                    ? "rounded-xl border bg-muted/25 p-3 sm:col-span-2"
                    : "rounded-xl border bg-muted/25 p-3"
            }
        >
            <dt className="flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                <Icon className="size-3.5" aria-hidden />
                {label}
            </dt>
            <dd className="mt-1 text-sm leading-relaxed break-words">
                {value || "—"}
            </dd>
        </div>
    )
}

function EquipmentCard({ booking }: { booking: CheckoutBooking }) {
    const equipmentHref = booking.equipmentId
        ? `/equipment/${booking.equipmentId}`
        : "/equipment"

    return (
        <Card>
            <CardHeader className="border-b pb-4">
                <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                        <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary">
                            <Package className="size-4" aria-hidden />
                        </span>
                        <CardTitle>Equipment</CardTitle>
                    </div>
                    <Link
                        href={equipmentHref}
                        className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                    >
                        View listing
                        <ArrowRight className="size-3.5" aria-hidden />
                    </Link>
                </div>
            </CardHeader>
            <CardContent className="pt-4">
                <div className="flex items-center gap-4">
                    <div className="relative size-20 shrink-0 overflow-hidden rounded-xl border bg-muted">
                        <EquipmentDetailImage
                            src={booking.equipmentImage}
                            alt={booking.equipmentName}
                        />
                    </div>
                    <div className="min-w-0">
                        <p className="truncate text-base font-semibold">
                            {booking.equipmentName}
                        </p>
                        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                            {booking.category ? (
                                <span className="inline-flex items-center gap-1">
                                    <Package className="size-3" aria-hidden />
                                    {booking.category}
                                </span>
                            ) : null}
                            {booking.location ? (
                                <span className="inline-flex items-center gap-1">
                                    <MapPin className="size-3" aria-hidden />
                                    {booking.location}
                                </span>
                            ) : null}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Owner: {booking.ownerName || "Rentora owner"}
                        </p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

function RentalDetails({ booking }: { booking: CheckoutBooking }) {
    return (
        <Card>
            <CardHeader className="border-b pb-4">
                <div className="flex items-center gap-2">
                    <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary">
                        <CalendarDays className="size-4" aria-hidden />
                    </span>
                    <div>
                        <CardTitle>Rental details</CardTitle>
                        <CardDescription className="mt-0.5">
                            The information you submitted with this booking.
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="pt-4">
                <dl className="grid gap-3 sm:grid-cols-2">
                    <DetailRow
                        icon={CalendarDays}
                        label="Start date"
                        value={formatDate(booking.startDate)}
                    />
                    <DetailRow
                        icon={CalendarDays}
                        label="End date"
                        value={formatDate(booking.endDate)}
                    />
                    <DetailRow
                        icon={Clock3}
                        label="Duration"
                        value={`${booking.days ?? 0} day(s)`}
                    />
                    <DetailRow
                        icon={Package}
                        label="Quantity"
                        value={`${booking.quantity ?? 0} unit(s)`}
                    />
                    <DetailRow
                        icon={UserRound}
                        label="Contact number"
                        value={booking.contactNumber || "—"}
                    />
                    <DetailRow
                        icon={MapPin}
                        label="Delivery address"
                        value={booking.deliveryAddress || "—"}
                    />
                    {booking.notes ? (
                        <DetailRow
                            icon={ReceiptText}
                            label="Additional notes"
                            value={booking.notes}
                            wide
                        />
                    ) : null}
                </dl>
            </CardContent>
        </Card>
    )
}

function PremiumCard() {
    return (
        <Card className="overflow-hidden">
            <div className="relative border-b bg-linear-to-br from-primary/14 via-primary/6 to-transparent p-5 sm:p-6">
                <span className="absolute -top-14 -right-8 size-40 rounded-full bg-primary/15 blur-3xl" />
                <div className="relative flex items-start gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                        <Crown className="size-6" aria-hidden />
                    </span>
                    <div>
                        <p className="text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
                            Membership upgraded
                        </p>
                        <h2 className="mt-1 text-xl font-semibold tracking-tight">
                            RentoraPro is active
                        </h2>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                            Your account is now marked as a premium member. A
                            Stripe receipt has been emailed to you.
                        </p>
                    </div>
                </div>
            </div>
            <CardContent className="pt-4">
                <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                        <ShieldCheck
                            className="size-4 text-primary"
                            aria-hidden
                        />
                        Premium status saved to your profile
                    </li>
                    <li className="flex items-center gap-2">
                        <Sparkles className="size-4 text-primary" aria-hidden />
                        Payment and transaction recorded securely
                    </li>
                </ul>
            </CardContent>
        </Card>
    )
}

function PaymentSummary({
    plan,
    amount,
    subtotal,
    serviceFee,
    transactionId,
    sessionId,
    paidAt,
    email,
}: {
    plan: string
    amount: number
    subtotal?: number
    serviceFee?: number
    transactionId: string
    sessionId: string
    paidAt: string
    email: string
}) {
    return (
        <Card>
            <CardHeader className="border-b pb-4">
                <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                        <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary">
                            <Wallet className="size-4" aria-hidden />
                        </span>
                        <CardTitle>Payment summary</CardTitle>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-emerald-700 uppercase dark:text-emerald-300">
                        <CheckCircle2 className="size-3" aria-hidden />
                        Paid
                    </span>
                </div>
            </CardHeader>
            <CardContent className="pt-4">
                <p className="text-xs text-muted-foreground">
                    {plan === "booking" ? "Rental payment" : "RentoraPro plan"}
                </p>
                <p className="mt-1 text-3xl font-bold tracking-tight tabular-nums">
                    {formatBdt(amount)}
                </p>

                {plan === "booking" && subtotal !== undefined ? (
                    <div className="mt-4 space-y-2 text-sm">
                        <div className="flex items-center justify-between text-muted-foreground">
                            <span>Rental subtotal</span>
                            <span className="tabular-nums">
                                {formatBdt(subtotal)}
                            </span>
                        </div>
                        <div className="flex items-center justify-between text-muted-foreground">
                            <span>Service fee (5%)</span>
                            <span className="tabular-nums">
                                {formatBdt(serviceFee ?? 0)}
                            </span>
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between font-medium">
                            <span>Total paid</span>
                            <span className="tabular-nums">
                                {formatBdt(amount)}
                            </span>
                        </div>
                    </div>
                ) : null}

                <Separator className="my-4" />

                <dl className="space-y-3 text-xs">
                    <div>
                        <dt className="flex items-center gap-1.5 font-medium tracking-wide text-muted-foreground uppercase">
                            <Hash className="size-3.5" aria-hidden />
                            Transaction ID
                        </dt>
                        <dd className="mt-1 font-mono text-[11px] break-all">
                            {transactionId || "—"}
                        </dd>
                    </div>
                    <div>
                        <dt className="font-medium tracking-wide text-muted-foreground uppercase">
                            Checkout session
                        </dt>
                        <dd className="mt-1 font-mono text-[11px] break-all text-muted-foreground">
                            {sessionId}
                        </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted-foreground">Paid on</dt>
                        <dd className="font-medium">{formatDate(paidAt)}</dd>
                    </div>
                    <div className="flex items-start justify-between gap-3">
                        <dt className="shrink-0 text-muted-foreground">Email</dt>
                        <dd className="text-right font-medium break-all">
                            {email}
                        </dd>
                    </div>
                </dl>
            </CardContent>
        </Card>
    )
}

function Actions({ isBooking }: { isBooking: boolean }) {
    return (
        <Card>
            <CardContent className="space-y-2 pt-4">
                <Link
                    href={isBooking ? "/dashboard/rentals" : "/dashboard"}
                    className={buttonVariants({ className: "w-full" })}
                >
                    {isBooking ? "View my rentals" : "Go to dashboard"}
                    <ArrowRight aria-hidden />
                </Link>
                <Link
                    href="/equipment"
                    className={buttonVariants({
                        variant: "outline",
                        className: "w-full",
                    })}
                >
                    Browse equipment
                </Link>
            </CardContent>
        </Card>
    )
}

function StateCard({
    tone,
    icon,
    title,
    description,
    children,
}: {
    tone: "error" | "pending"
    icon: ReactNode
    title: string
    description: string
    children?: ReactNode
}) {
    return (
        <div className="mx-auto flex min-h-[70svh] max-w-lg flex-col justify-center px-4 py-16">
            <section className="rounded-3xl border bg-card p-6 text-center shadow-xs sm:p-8">
                <span
                    className={`mx-auto grid size-12 place-items-center rounded-2xl ${
                        tone === "error"
                            ? "bg-destructive/10 text-destructive"
                            : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                    }`}
                >
                    {icon}
                </span>
                <h1 className="mt-5 text-2xl font-semibold tracking-tight">
                    {title}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {description}
                </p>
                {children}
            </section>
        </div>
    )
}

export async function CheckoutSuccess({ sessionId }: { sessionId?: string }) {
    if (!sessionId) {
        return (
            <StateCard
                tone="error"
                icon={<AlertCircle className="size-5" aria-hidden />}
                title="No checkout session found"
                description="Open this page from the Stripe redirect after completing a payment."
            >
                <Link
                    href="/equipment"
                    className={buttonVariants({ className: "mt-6 w-full" })}
                >
                    Browse equipment
                </Link>
            </StateCard>
        )
    }

    const result = await checkoutVerify(sessionId)

    if (result.error) {
        if (result.status === 401) {
            return (
                <StateCard
                    tone="error"
                    icon={<LogIn className="size-5" aria-hidden />}
                    title="Sign in to view this payment"
                    description="This checkout belongs to an account. Sign in with the same email you used at Stripe."
                >
                    <Button
                        render={
                            <Link
                                href={`/login?next=${encodeURIComponent(
                                    `/checkout/success?session_id=${sessionId}`
                                )}`}
                            />
                        }
                        className="mt-6 w-full"
                    >
                        Sign in to continue
                        <ArrowRight aria-hidden />
                    </Button>
                </StateCard>
            )
        }

        const isPending = result.status === 409
        return (
            <StateCard
                tone={isPending ? "pending" : "error"}
                icon={
                    isPending ? (
                        <Clock3 className="size-5" aria-hidden />
                    ) : (
                        <AlertCircle className="size-5" aria-hidden />
                    )
                }
                title={isPending ? "Payment is not complete" : "Could not verify payment"}
                description={
                    result.error ??
                    "We could not load this checkout session. Try again from your dashboard."
                }
            >
                <Link
                    href="/dashboard"
                    className={buttonVariants({ className: "mt-6 w-full" })}
                >
                    Back to dashboard
                </Link>
            </StateCard>
        )
    }

    const data = result.data
    if (!data) {
        return (
            <StateCard
                tone="error"
                icon={<AlertCircle className="size-5" aria-hidden />}
                title="Could not verify payment"
                description="The payment service did not return any details."
            >
                <Link
                    href="/dashboard"
                    className={buttonVariants({ className: "mt-6 w-full" })}
                >
                    Back to dashboard
                </Link>
            </StateCard>
        )
    }

    const booking = data.booking
    const isBooking = Boolean(booking)

    return (
        <div className="bg-muted/20">
            <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
                <header className="relative overflow-hidden rounded-3xl border bg-card p-6 shadow-xs sm:p-8">
                    <span className="absolute -top-20 -right-14 size-56 rounded-full bg-emerald-500/10 blur-3xl" />
                    <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-4">
                            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/25">
                                <CheckCircle2 className="size-6" aria-hidden />
                            </span>
                            <div>
                                <p className="text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
                                    Checkout complete
                                </p>
                                <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                                    Payment successful
                                </h1>
                                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                                    {isBooking
                                        ? "Your rental payment is confirmed. The owner will review and confirm the booking shortly."
                                        : "Your RentoraPro plan is now active on this account."}
                                </p>
                            </div>
                        </div>
                        <div className="rounded-2xl border bg-background/70 px-4 py-3 sm:min-w-52 sm:text-right">
                            <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                                Amount paid
                            </p>
                            <p className="mt-1 text-3xl font-bold tracking-tight tabular-nums">
                                {formatBdt(data.amount)}
                            </p>
                            <p className="mt-1 truncate text-xs text-muted-foreground">
                                {data.customerEmail}
                            </p>
                        </div>
                    </div>
                </header>

                {booking?.bookingStatus === "pending" ? (
                    <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-3 text-sm text-amber-700 dark:text-amber-300">
                        <Clock3 className="mt-0.5 size-4 shrink-0" aria-hidden />
                        <p>
                            Booking <span className="font-mono text-xs">{booking.id}</span> is
                            awaiting owner confirmation.
                        </p>
                    </div>
                ) : null}

                <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
                    <div className="space-y-5">
                        {booking ? <EquipmentCard booking={booking} /> : <PremiumCard />}
                        {booking ? <RentalDetails booking={booking} /> : null}
                    </div>
                    <div className="space-y-5">
                        <PaymentSummary
                            plan={data.plan}
                            amount={data.amount}
                            subtotal={booking?.subtotal}
                            serviceFee={booking?.serviceFee}
                            transactionId={data.transactionId}
                            sessionId={data.sessionId}
                            paidAt={data.paidAt}
                            email={data.customerEmail}
                        />
                        <Actions isBooking={isBooking} />
                    </div>
                </div>
            </div>
        </div>
    )
}
