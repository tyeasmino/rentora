import { toast } from "sonner"

/** Single place for the "show the API message if there is one" toast pattern. */
export function toastActionError(caught: unknown, fallback: string) {
    toast.error(caught instanceof Error ? caught.message : fallback)
}
