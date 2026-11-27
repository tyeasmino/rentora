"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type ChartPoint = Record<string, string | number>

const clamp = (value: number, min: number, max: number) =>
    Math.min(max, Math.max(min, value))

export function MiniSparkline({
    points,
    color = "var(--chart-1)",
    className,
}: {
    points: number[]
    color?: string
    className?: string
}) {
    const id = React.useId().replace(/:/g, "")
    const width = 96
    const height = 32
    const min = Math.min(...points)
    const max = Math.max(...points)
    const range = max - min || 1
    const coords = points.map((point, index) => {
        const x = (index / (points.length - 1 || 1)) * width
        const y = height - 3 - ((point - min) / range) * (height - 8)
        return `${x},${y}`
    })
    const line = `M ${coords.join(" L ")}`
    const area = `${line} L ${width},${height} L 0,${height} Z`

    return (
        <svg
            viewBox={`0 0 ${width} ${height}`}
            preserveAspectRatio="none"
            className={cn("h-8 w-24", className)}
            aria-hidden
        >
            <defs>
                <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity="0.28" />
                    <stop offset="100%" stopColor={color} stopOpacity="0" />
                </linearGradient>
            </defs>
            <path d={area} fill={`url(#spark-${id})`} />
            <path
                d={line}
                fill="none"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
            />
        </svg>
    )
}

export function AreaChart({
    data,
    xKey,
    series,
    className,
}: {
    data: ChartPoint[]
    xKey: string
    series: { key: string; label: string; color: string }[]
    className?: string
}) {
    const id = React.useId().replace(/:/g, "")
    const width = 640
    const height = 240
    const left = 42
    const right = 16
    const top = 18
    const bottom = 34
    const maxValue = Math.max(
        1,
        ...data.flatMap((item) =>
            series.map((line) => Number(item[line.key] ?? 0))
        )
    )
    const stepX = (width - left - right) / Math.max(data.length - 1, 1)

    const pathFor = (key: string) =>
        data
            .map((item, index) => {
                const x = left + index * stepX
                const y =
                    height -
                    bottom -
                    (Number(item[key] ?? 0) / maxValue) * (height - top - bottom)
                return `${x},${y}`
            })
            .join(" L ")

    const gridLines = [0, 0.25, 0.5, 0.75, 1]

    return (
        <div className={cn("w-full", className)}>
            <svg
                viewBox={`0 0 ${width} ${height}`}
                className="h-auto w-full"
                role="img"
                aria-label="Monthly activity chart"
            >
                <defs>
                    {series.map((line) => (
                        <linearGradient
                            key={line.key}
                            id={`area-${id}-${line.key}`}
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop
                                offset="0%"
                                stopColor={line.color}
                                stopOpacity="0.24"
                            />
                            <stop
                                offset="100%"
                                stopColor={line.color}
                                stopOpacity="0"
                            />
                        </linearGradient>
                    ))}
                </defs>

                {gridLines.map((ratio) => {
                    const y = top + ratio * (height - top - bottom)
                    const value = Math.round(maxValue * (1 - ratio))
                    return (
                        <g key={ratio}>
                            <line
                                x1={left}
                                x2={width - right}
                                y1={y}
                                y2={y}
                                stroke="currentColor"
                                strokeOpacity="0.1"
                                strokeDasharray="4 5"
                            />
                            <text
                                x={left - 10}
                                y={y + 4}
                                textAnchor="end"
                                className="fill-muted-foreground text-[10px]"
                            >
                                {value}
                            </text>
                        </g>
                    )
                })}

                {series.map((line) => {
                    const linePath = `M ${pathFor(line.key)}`
                    return (
                        <g key={line.key}>
                            <path
                                d={`${linePath} L ${left + (data.length - 1) * stepX},${height - bottom} L ${left},${height - bottom} Z`}
                                fill={`url(#area-${id}-${line.key})`}
                            />
                            <path
                                d={linePath}
                                fill="none"
                                stroke={line.color}
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            {data.map((item, index) => (
                                <circle
                                    key={String(item[xKey])}
                                    cx={left + index * stepX}
                                    cy={
                                        height -
                                        bottom -
                                        (Number(item[line.key] ?? 0) / maxValue) *
                                            (height - top - bottom)
                                    }
                                    r="3"
                                    fill="var(--card)"
                                    stroke={line.color}
                                    strokeWidth="2"
                                />
                            ))}
                        </g>
                    )
                })}

                {data.map((item, index) => (
                    <text
                        key={String(item[xKey])}
                        x={left + index * stepX}
                        y={height - 10}
                        textAnchor="middle"
                        className="fill-muted-foreground text-[10px]"
                    >
                        {String(item[xKey])}
                    </text>
                ))}
            </svg>
        </div>
    )
}

export function DonutChart({
    segments,
    centerLabel,
    centerValue,
}: {
    segments: { label: string; value: number; color: string }[]
    centerLabel: string
    centerValue: string
}) {
    const radius = 42
    const circumference = 2 * Math.PI * radius
    const total = segments.reduce((sum, segment) => sum + segment.value, 0) || 1
    const arcs = segments.map((segment, index) => {
        const length = (segment.value / total) * circumference
        return {
            ...segment,
            length,
            start: segments
                .slice(0, index)
                .reduce((sum, item) => sum + (item.value / total) * circumference, 0),
        }
    })

    return (
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-center">
            <div className="relative size-40 shrink-0">
                <svg viewBox="0 0 100 100" className="size-full -rotate-90">
                    <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke="currentColor"
                        strokeOpacity="0.1"
                        strokeWidth="12"
                    />
                    {arcs.map((segment) => (
                        <circle
                            key={segment.label}
                            cx="50"
                            cy="50"
                            r={radius}
                            fill="none"
                            stroke={segment.color}
                            strokeWidth="12"
                            strokeDasharray={`${clamp(segment.length - 3, 0, circumference)} ${circumference}`}
                            strokeDashoffset={-segment.start}
                            strokeLinecap="round"
                        />
                    ))}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-semibold tracking-tight">
                        {centerValue}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                        {centerLabel}
                    </span>
                </div>
            </div>
            <ul className="grid w-full gap-2 sm:min-w-36">
                {segments.map((segment) => (
                    <li
                        key={segment.label}
                        className="flex items-center justify-between gap-4 text-sm"
                    >
                        <span className="flex items-center gap-2 text-muted-foreground">
                            <span
                                className="size-2 rounded-full"
                                style={{ backgroundColor: segment.color }}
                            />
                            {segment.label}
                        </span>
                        <span className="font-medium">{segment.value}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export function BarChart({
    data,
    xKey,
    valueKey,
    color = "var(--chart-1)",
}: {
    data: ChartPoint[]
    xKey: string
    valueKey: string
    color?: string
}) {
    const max = Math.max(1, ...data.map((item) => Number(item[valueKey] ?? 0)))
    return (
        <div className="flex h-48 items-end gap-2 sm:gap-3">
            {data.map((item) => {
                const value = Number(item[valueKey] ?? 0)
                return (
                    <div
                        key={String(item[xKey])}
                        className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                    >
                        <span className="text-[10px] font-medium text-muted-foreground">
                            {value}
                        </span>
                        <div
                            className="w-full max-w-10 rounded-t-md transition-all duration-300"
                            style={{
                                height: `${Math.max(4, (value / max) * 100)}%`,
                                backgroundColor: color,
                                opacity: 0.85,
                            }}
                        />
                        <span className="text-[10px] text-muted-foreground">
                            {String(item[xKey])}
                        </span>
                    </div>
                )
            })}
        </div>
    )
}
