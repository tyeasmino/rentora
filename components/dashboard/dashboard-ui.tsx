"use client"

import * as React from "react"
import { ArrowDownRight, ArrowUpRight, Search } from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { Tone } from "@/lib/dashboard-data"
import {
    equipmentFieldClass,
    equipmentSelectClass,
    type SelectOption,
} from "@/lib/equipment-form"
import { cn } from "@/lib/utils"

import { MiniSparkline } from "./charts"

const toneGradients: Record<Tone, string> = {
    violet: "from-violet-500/25 via-purple-400/10 to-transparent text-violet-600 dark:text-violet-300",
    sky: "from-sky-500/25 via-cyan-400/10 to-transparent text-sky-600 dark:text-sky-300",
    teal: "from-teal-500/25 via-emerald-400/10 to-transparent text-teal-600 dark:text-teal-300",
    amber: "from-amber-500/25 via-orange-400/10 to-transparent text-amber-600 dark:text-amber-300",
    rose: "from-rose-500/25 via-pink-400/10 to-transparent text-rose-600 dark:text-rose-300",
    lime: "from-lime-500/25 via-green-400/10 to-transparent text-lime-700 dark:text-lime-300",
}

const toneChartColor: Record<Tone, string> = {
    violet: "var(--chart-1)",
    sky: "var(--chart-2)",
    teal: "var(--chart-3)",
    amber: "var(--chart-4)",
    rose: "var(--chart-5)",
    lime: "var(--chart-3)",
}

export function ToneTile({
    tone,
    icon: Icon,
    className,
    label,
}: {
    tone: Tone
    icon: LucideIcon
    className?: string
    label?: string
}) {
    return (
        <div
            className={cn(
                "relative flex items-center justify-center overflow-hidden bg-linear-to-br",
                toneGradients[tone],
                className
            )}
        >
            <span className="absolute -top-6 -right-4 size-20 rounded-full bg-current opacity-10 blur-xl" />
            <Icon className="size-8" aria-hidden />
            {label && (
                <span className="absolute bottom-2 left-2 rounded-md bg-background/70 px-1.5 py-0.5 text-[10px] font-medium tracking-wide uppercase">
                    {label}
                </span>
            )}
        </div>
    )
}

export function PageHeader({
    eyebrow,
    title,
    description,
    children,
}: {
    eyebrow?: string
    title: string
    description?: string
    children?: React.ReactNode
}) {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
                {eyebrow && (
                    <p className="mb-1.5 text-[11px] font-semibold tracking-[0.16em] text-primary uppercase">
                        {eyebrow}
                    </p>
                )}
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    {title}
                </h1>
                {description && (
                    <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>
            {children && (
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {children}
                </div>
            )}
        </div>
    )
}

export function SectionHeader({
    title,
    description,
    action,
}: {
    title: string
    description?: string
    action?: React.ReactNode
}) {
    return (
        <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
                <h2 className="text-base font-semibold tracking-tight">{title}</h2>
                {description && (
                    <p className="mt-0.5 text-sm text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>
            {action}
        </div>
    )
}

type IconTileVariant = "primary" | "destructive" | "muted"

const iconTileStyles: Record<
    IconTileVariant,
    { wrapper: string; icon: string }
> = {
    primary: {
        wrapper:
            "grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary",
        icon: "size-4",
    },
    destructive: {
        wrapper:
            "grid size-11 shrink-0 place-items-center rounded-xl bg-destructive/10 text-destructive",
        icon: "size-5",
    },
    muted: {
        wrapper:
            "grid size-11 place-items-center rounded-xl bg-muted text-muted-foreground",
        icon: "size-5",
    },
}

export function IconTile({
    icon: Icon,
    variant = "primary",
    className,
    iconClassName,
}: {
    icon: LucideIcon
    variant?: IconTileVariant
    className?: string
    iconClassName?: string
}) {
    const styles = iconTileStyles[variant]
    return (
        <span className={cn(styles.wrapper, className)}>
            <Icon className={cn(styles.icon, iconClassName)} aria-hidden />
        </span>
    )
}

export function FormSectionHeader({
    icon,
    title,
    description,
}: {
    icon: LucideIcon
    title: string
    description?: string
}) {
    return (
        <CardHeader className="border-b pb-4">
            <div className="flex items-center gap-3">
                <IconTile icon={icon} variant="primary" />
                <div>
                    <CardTitle>{title}</CardTitle>
                    {description && (
                        <p className="mt-1 text-sm text-muted-foreground">
                            {description}
                        </p>
                    )}
                </div>
            </div>
        </CardHeader>
    )
}

export function EquipmentTextField({
    id,
    label,
    value,
    onChange,
    placeholder,
    type,
    min,
    wide = false,
    className,
}: {
    id: string
    label: string
    value: string
    onChange: (value: string) => void
    placeholder?: string
    type?: React.HTMLInputTypeAttribute
    min?: string
    wide?: boolean
    className?: string
}) {
    return (
        <div className={cn("space-y-2", wide && "sm:col-span-2")}>
            <Label htmlFor={id}>{label}</Label>
            <Input
                id={id}
                type={type}
                min={min}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                className={className}
            />
        </div>
    )
}

export function EquipmentTextareaField({
    id,
    label,
    value,
    onChange,
    rows,
    placeholder,
    wide = false,
}: {
    id: string
    label: string
    value: string
    onChange: (value: string) => void
    rows: number
    placeholder?: string
    wide?: boolean
}) {
    return (
        <div className={cn("space-y-2", wide && "sm:col-span-2")}>
            <Label htmlFor={id}>{label}</Label>
            <Textarea
                id={id}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                rows={rows}
                placeholder={placeholder}
                className={`${equipmentFieldClass} h-auto resize-y`}
            />
        </div>
    )
}

export function EquipmentSelectField({
    id,
    label,
    value,
    options,
    onChange,
    placeholder,
    disabled,
}: {
    id: string
    label: string
    value: string
    options: SelectOption[]
    onChange: (value: string) => void
    placeholder?: string
    disabled?: boolean
}) {
    return (
        <div className="space-y-2">
            <Label htmlFor={id}>{label}</Label>
            <Select
                modal={false}
                items={options}
                value={value}
                onValueChange={(next) => onChange(next ?? "")}
                disabled={disabled}
            >
                <SelectTrigger id={id} className={equipmentSelectClass}>
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                    <SelectGroup>
                        {options.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                                {option.label}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>
    )
}

export function StatCard({
    label,
    value,
    change,
    icon: Icon,
    hint,
    spark,
    tone = "violet",
}: {
    label: string
    value: string
    change?: number
    icon: LucideIcon
    hint?: string
    spark?: number[]
    tone?: Tone
}) {
    const positive = (change ?? 0) >= 0
    return (
        <div className="group relative overflow-hidden rounded-xl border bg-card p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-muted-foreground">
                        {label}
                    </p>
                    <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums">
                        {value}
                    </p>
                </div>
                <span
                    className={cn(
                        "grid size-9 shrink-0 place-items-center rounded-lg bg-linear-to-br",
                        toneGradients[tone]
                    )}
                >
                    <Icon className="size-4.5" aria-hidden />
                </span>
            </div>
            <div className="mt-3 flex items-end justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                    {change !== undefined && (
                        <span
                            className={cn(
                                "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-semibold",
                                positive
                                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                    : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                            )}
                        >
                            {positive ? (
                                <ArrowUpRight className="size-3" aria-hidden />
                            ) : (
                                <ArrowDownRight className="size-3" aria-hidden />
                            )}
                            {Math.abs(change)}%
                        </span>
                    )}
                    {hint && (
                        <span className="text-[11px] text-muted-foreground">
                            {hint}
                        </span>
                    )}
                </div>
                {spark && (
                    <MiniSparkline
                        points={spark}
                        color={toneChartColor[tone]}
                        className="opacity-80 transition-opacity group-hover:opacity-100"
                    />
                )}
            </div>
        </div>
    )
}

const statusStyles: Record<string, string> = {
    paid: "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    approved: "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    confirmed: "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    completed: "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    active: "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    pending: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-400",
    unpaid: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-400",
    failed: "border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-400",
    rejected: "border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-400",
    cancelled: "border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-400",
    suspended: "border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-400",
    refunded: "border-violet-500/20 bg-violet-500/10 text-violet-700 dark:text-violet-400",
}

export function StatusBadge({ value }: { value: string }) {
    const normalized = value.toLowerCase()
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium capitalize",
                statusStyles[normalized] ??
                    "border-border bg-muted text-muted-foreground"
            )}
        >
            <span className="size-1.5 rounded-full bg-current opacity-80" />
            {value}
        </span>
    )
}

export function SearchInput({
    value,
    onChange,
    placeholder = "Search...",
    className,
}: {
    value: string
    onChange: (value: string) => void
    placeholder?: string
    className?: string
}) {
    return (
        <div className={cn("relative w-full sm:w-64", className)}>
            <Search
                className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
                aria-hidden
            />
            <Input
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                className="h-9 pl-8 text-sm"
                aria-label={placeholder}
            />
        </div>
    )
}

export function FilterTabs<T extends string>({
    tabs,
    value,
    onChange,
}: {
    tabs: { value: T; label: string; count?: number }[]
    value: T
    onChange: (value: T) => void
}) {
    return (
        <div className="flex flex-wrap gap-1 rounded-lg border bg-muted/40 p-1">
            {tabs.map((tab) => (
                <button
                    key={tab.value}
                    type="button"
                    onClick={() => onChange(tab.value)}
                    className={cn(
                        "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
                        value === tab.value
                            ? "bg-background text-foreground shadow-sm"
                            : "text-muted-foreground hover:text-foreground"
                    )}
                >
                    {tab.label}
                    {tab.count !== undefined && (
                        <span
                            className={cn(
                                "rounded px-1 text-[10px] tabular-nums",
                                value === tab.value
                                    ? "bg-primary/10 text-primary"
                                    : "bg-background/60"
                            )}
                        >
                            {tab.count}
                        </span>
                    )}
                </button>
            ))}
        </div>
    )
}

export function AvatarChip({
    name,
    tone = "violet",
    src,
    subtitle,
}: {
    name: string
    tone?: Tone
    src?: string
    subtitle?: string
}) {
    const initials = name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()

    return (
        <div className="flex min-w-0 items-center gap-2.5">
            <span
                className={cn(
                    "grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-linear-to-br text-[11px] font-semibold ring-1 ring-foreground/10",
                    toneGradients[tone]
                )}
            >
                {src ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={src} alt={name} className="size-full object-cover" />
                ) : (
                    initials
                )}
            </span>
            <span className="min-w-0">
                <span className="block truncate text-sm font-medium">{name}</span>
                {subtitle && (
                    <span className="block truncate text-xs text-muted-foreground">
                        {subtitle}
                    </span>
                )}
            </span>
        </div>
    )
}

export type Column<T> = {
    key: string
    header: string
    render: (row: T) => React.ReactNode
    className?: string
    headerClassName?: string
}

export function DataTable<T>({
    columns,
    data,
    rowKey,
    emptyLabel = "Nothing to show yet.",
}: {
    columns: Column<T>[]
    data: T[]
    rowKey: (row: T) => string
    emptyLabel?: string
}) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-sm">
                <thead>
                    <tr className="border-b bg-muted/40 text-left">
                        {columns.map((column) => (
                            <th
                                key={column.key}
                                scope="col"
                                className={cn(
                                    "px-4 py-3 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase",
                                    column.headerClassName
                                )}
                            >
                                {column.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.length === 0 ? (
                        <tr>
                            <td
                                colSpan={columns.length}
                                className="px-4 py-12 text-center text-sm text-muted-foreground"
                            >
                                {emptyLabel}
                            </td>
                        </tr>
                    ) : (
                        data.map((row) => (
                            <tr
                                key={rowKey(row)}
                                className="border-b last:border-0 transition-colors hover:bg-muted/40"
                            >
                                {columns.map((column) => (
                                    <td
                                        key={column.key}
                                        className={cn("px-4 py-3", column.className)}
                                    >
                                        {column.render(row)}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    )
}

export function EmptyState({
    icon: Icon,
    title,
    description,
    action,
}: {
    icon: LucideIcon
    title: string
    description: string
    action?: React.ReactNode
}) {
    return (
        <div className="flex flex-col items-center justify-center gap-3 px-4 py-14 text-center">
            <IconTile icon={Icon} variant="muted" />
            <div>
                <p className="font-medium">{title}</p>
                <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
                    {description}
                </p>
            </div>
            {action}
        </div>
    )
}
