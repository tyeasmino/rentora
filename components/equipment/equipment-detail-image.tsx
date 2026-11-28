"use client"

import * as React from "react"

const fallbackImage = "/images/hero-equipment.jpg"

export function EquipmentDetailImage({
    src,
    alt,
}: {
    src?: string
    alt: string
}) {
    const [failed, setFailed] = React.useState(false)
    const imageSrc = src?.trim() && !failed ? src.trim() : fallbackImage

    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={imageSrc}
            alt={alt}
            className="size-full object-cover"
            onError={() => setFailed(true)}
        />
    )
}
