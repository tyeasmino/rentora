"use client"

import {
    ImagePlus,
    Loader2,
    RefreshCw,
    Trash2,
    UploadCloud,
} from "lucide-react"
import * as React from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { uploadEquipmentImage } from "@/lib/upload-image"
import { cn } from "@/lib/utils"

const MAX_FILE_BYTES = 5 * 1024 * 1024
const ACCEPTED_TYPES = "image/png,image/jpeg,image/webp,image/gif"

type EquipmentImageUploadProps = {
    id: string
    label?: string
    value: string
    onChange: (url: string) => void
    onUploadingChange?: (uploading: boolean) => void
    disabled?: boolean
    required?: boolean
}

export function EquipmentImageUpload({
    id,
    label = "Equipment photo",
    value,
    onChange,
    onUploadingChange,
    disabled = false,
    required = false,
}: EquipmentImageUploadProps) {
    const inputRef = React.useRef<HTMLInputElement>(null)
    const [uploading, setUploading] = React.useState(false)
    const [dragging, setDragging] = React.useState(false)
    const [preview, setPreview] = React.useState<string | null>(null)
    const previewRef = React.useRef<string | null>(null)

    const replacePreview = React.useCallback((url: string | null) => {
        if (previewRef.current) URL.revokeObjectURL(previewRef.current)
        previewRef.current = url
        setPreview(url)
    }, [])

    React.useEffect(() => {
        return () => {
            if (previewRef.current) URL.revokeObjectURL(previewRef.current)
        }
    }, [])

    const busy = disabled || uploading
    const shownImage = preview ?? value

    function openPicker() {
        if (!busy) inputRef.current?.click()
    }

    function clearImage() {
        replacePreview(null)
        onChange("")
        if (inputRef.current) inputRef.current.value = ""
    }

    async function handleFile(file: File | undefined) {
        if (!file || busy) return

        if (!file.type.startsWith("image/")) {
            toast.error("Choose an image file (JPG, PNG, WEBP or GIF).")
            return
        }

        if (file.size > MAX_FILE_BYTES) {
            toast.error("Image is too large. Please choose a file under 5 MB.")
            return
        }

        replacePreview(URL.createObjectURL(file))
        setUploading(true)
        onUploadingChange?.(true)

        try {
            const url = await uploadEquipmentImage(file)
            onChange(url)
            replacePreview(null)
            toast.success("Photo uploaded.")
        } catch (error) {
            replacePreview(null)
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Could not upload the photo. Please try again."
            )
        } finally {
            setUploading(false)
            onUploadingChange?.(false)
            if (inputRef.current) inputRef.current.value = ""
        }
    }

    function handleDrop(event: React.DragEvent<HTMLElement>) {
        event.preventDefault()
        setDragging(false)
        void handleFile(event.dataTransfer.files?.[0])
    }

    return (
        <div className="space-y-2 sm:col-span-2">
            <Label htmlFor={id}>
                {label}
                {!required && (
                    <span className="font-normal text-muted-foreground">
                        {" "}
                        (optional)
                    </span>
                )}
            </Label>

            <input
                ref={inputRef}
                id={id}
                type="file"
                accept={ACCEPTED_TYPES}
                className="sr-only"
                disabled={busy}
                onChange={(event) => void handleFile(event.target.files?.[0])}
            />

            {shownImage ? (
                <div className="flex flex-col gap-3 rounded-xl border bg-muted/20 p-3 sm:flex-row sm:items-center">
                    <div className="relative h-28 w-full overflow-hidden rounded-lg border bg-background sm:h-24 sm:w-40">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={shownImage}
                            alt="Equipment photo preview"
                            className="h-full w-full object-cover"
                        />
                        {uploading && (
                            <div className="absolute inset-0 grid place-items-center bg-background/70">
                                <Loader2
                                    className="size-5 animate-spin text-primary"
                                    aria-hidden
                                />
                            </div>
                        )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-2">
                        <p className="truncate text-xs text-muted-foreground">
                            {uploading
                                ? "Uploading to imgbb..."
                                : preview
                                  ? "Preparing preview..."
                                  : "Photo uploaded"}
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={openPicker}
                                disabled={busy}
                            >
                                <RefreshCw aria-hidden />
                                Replace
                            </Button>
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={clearImage}
                                disabled={busy}
                            >
                                <Trash2 aria-hidden />
                                Remove
                            </Button>
                        </div>
                    </div>
                </div>
            ) : (
                <button
                    type="button"
                    onClick={openPicker}
                    onDragOver={(event) => {
                        event.preventDefault()
                        if (!busy) setDragging(true)
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={handleDrop}
                    disabled={busy}
                    className={cn(
                        "flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed bg-muted/20 px-4 py-8 text-center transition-colors",
                        dragging
                            ? "border-primary bg-primary/5"
                            : "hover:border-primary/60 hover:bg-muted/40",
                        busy && "cursor-not-allowed opacity-60"
                    )}
                >
                    {uploading ? (
                        <Loader2
                            className="size-6 animate-spin text-primary"
                            aria-hidden
                        />
                    ) : (
                        <UploadCloud
                            className="size-6 text-muted-foreground"
                            aria-hidden
                        />
                    )}
                    <span className="text-sm font-medium">
                        {uploading
                            ? "Uploading photo..."
                            : "Click to upload or drag and drop"}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <ImagePlus className="size-3.5" aria-hidden />
                        JPG, PNG, WEBP or GIF · max 5 MB
                    </span>
                </button>
            )}
        </div>
    )
}
