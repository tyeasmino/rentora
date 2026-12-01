import * as React from "react"
import { toast } from "sonner"

import { addFavorite, getFavoriteIds, removeFavorite } from "@/lib/favorites-api"

/**
 * Customer favorites state for the heart buttons on public equipment pages.
 * Loads the saved ids once, then keeps them in sync after each toggle.
 */
export function useFavoriteIds(enabled: boolean) {
    const [favoriteIds, setFavoriteIds] = React.useState<string[]>([])
    const [pendingId, setPendingId] = React.useState<string | null>(null)

    React.useEffect(() => {
        if (!enabled) return

        const controller = new AbortController()

        getFavoriteIds(controller.signal)
            .then((ids) => setFavoriteIds(ids))
            .catch(() => {
                // The heart starts unfilled; a real toggle will surface errors.
            })

        return () => controller.abort()
    }, [enabled])

    const isFavorite = React.useCallback(
        (equipmentId: string) => favoriteIds.includes(equipmentId),
        [favoriteIds]
    )

    const toggleFavorite = React.useCallback(
        async (equipmentId: string) => {
            if (pendingId) return

            const currentlyFavorite = favoriteIds.includes(equipmentId)
            setPendingId(equipmentId)

            try {
                if (currentlyFavorite) {
                    await removeFavorite(equipmentId)
                    setFavoriteIds((current) =>
                        current.filter((id) => id !== equipmentId)
                    )
                    toast.success("Removed from favorites.")
                } else {
                    await addFavorite(equipmentId)
                    setFavoriteIds((current) =>
                        current.includes(equipmentId)
                            ? current
                            : [...current, equipmentId]
                    )
                    toast.success("Saved to favorites.")
                }
            } catch (caught) {
                toast.error(
                    caught instanceof Error
                        ? caught.message
                        : "Could not update favorites."
                )
            } finally {
                setPendingId(null)
            }
        },
        [favoriteIds, pendingId]
    )

    return { favoriteIds, isFavorite, pendingId, toggleFavorite }
}
