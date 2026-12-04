import { NextResponse } from "next/server"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const MAX_FILE_BYTES = 5 * 1024 * 1024
const IMGBB_ENDPOINT = "https://api.imgbb.com/1/upload"

type ImgbbResponse = {
    success?: boolean
    data?: {
        url?: string
        display_url?: string
    }
    error?: {
        message?: string
    }
}

/**
 * Uploads an equipment photo to imgbb.
 *
 * The browser only talks to this route; the imgbb API key stays on the server.
 * `NEXT_PUBLIC_IMGBB_API_KEY` is supported because that is the variable name
 * already configured in the project, but referencing it only here means it is
 * not bundled into client JavaScript.
 */
export async function POST(request: Request) {
    const apiKey =
        process.env.IMGBB_API_KEY ?? process.env.NEXT_PUBLIC_IMGBB_API_KEY

    if (!apiKey) {
        return NextResponse.json(
            { error: "Image upload is not configured yet." },
            { status: 503 }
        )
    }

    let form: FormData
    try {
        form = await request.formData()
    } catch {
        return NextResponse.json(
            { error: "Invalid upload request." },
            { status: 400 }
        )
    }

    const file = form.get("image")
    if (!(file instanceof File)) {
        return NextResponse.json(
            { error: "Choose an image to upload." },
            { status: 400 }
        )
    }

    if (!file.type.startsWith("image/")) {
        return NextResponse.json(
            { error: "Only image files are allowed." },
            { status: 400 }
        )
    }

    if (file.size > MAX_FILE_BYTES) {
        return NextResponse.json(
            { error: "Image is too large. Maximum size is 5 MB." },
            { status: 413 }
        )
    }

    const imgbbForm = new FormData()
    imgbbForm.append("image", file)

    let imgbbResponse: Response
    try {
        imgbbResponse = await fetch(
            `${IMGBB_ENDPOINT}?key=${encodeURIComponent(apiKey)}`,
            {
                method: "POST",
                body: imgbbForm,
                cache: "no-store",
            }
        )
    } catch {
        return NextResponse.json(
            { error: "Could not reach imgbb. Please try again." },
            { status: 502 }
        )
    }

    const result = (await imgbbResponse
        .json()
        .catch(() => null)) as ImgbbResponse | null
    const url = result?.data?.display_url ?? result?.data?.url

    if (!imgbbResponse.ok || !result?.success || !url) {
        return NextResponse.json(
            { error: result?.error?.message ?? "imgbb could not store the image." },
            { status: 502 }
        )
    }

    return NextResponse.json({ url })
}
