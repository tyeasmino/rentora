"use client"

import { Boxes } from "lucide-react"
import * as React from "react"

import type { Equipment } from "@/lib/dashboard-data"

import { ToneTile } from "./dashboard-ui"

export function EquipmentThumb({ row }: { row: Equipment }) {
    const [failed, setFailed] = React.useState(false)
    const src = row.image?.trim()

    if (!src || failed) {
        return (
            <ToneTile
                tone={row.tone}
                icon={Boxes}
                className="size-10 shrink-0 rounded-lg"
            />
        )
    }

    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={src}
            alt={row.name}
            className="size-10 shrink-0 rounded-lg border object-cover"
            onError={() => setFailed(true)}
        />
    )
}
