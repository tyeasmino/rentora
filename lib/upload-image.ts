type UploadResponse = {
    url?: string
    error?: string
}

/** Sends a single image to the server route that stores it on imgbb. */
export async function uploadEquipmentImage(file: File): Promise<string> {
    const body = new FormData()
    body.append("image", file)

    const response = await fetch("/api/upload", {
        method: "POST",
        body,
    })

    const data = (await response.json().catch(() => ({}))) as UploadResponse

    if (!response.ok || !data.url) {
        throw new Error(
            data.error ?? "Could not upload the photo. Please try again."
        )
    }

    return data.url
}
