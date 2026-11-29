"use client"

import { LoaderCircle, Trash2, TriangleAlert } from "lucide-react"
import * as React from "react"

import { toastActionError } from "@/lib/toast"

import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { currency, type Equipment } from "@/lib/dashboard-data"

import { IconTile, StatusBadge } from "./dashboard-ui"
import { EquipmentThumb } from "./equipment-thumb"

type DeleteEquipmentDialogProps = {
    equipment: Equipment | null
    onClose: () => void
    onConfirm: (equipment: Equipment) => Promise<void>
}

export function DeleteEquipmentDialog({
    equipment,
    onClose,
    onConfirm,
}: DeleteEquipmentDialogProps) {
    const [deleting, setDeleting] = React.useState(false)
    const deletingRef = React.useRef(false)

    if (!equipment) return null

    const selected = equipment

    async function handleConfirm() {
        if (deletingRef.current) return

        deletingRef.current = true
        setDeleting(true)

        try {
            await onConfirm(selected)
            onClose()
        } catch (caught) {
            toastActionError(
                caught,
                "Could not delete the listing. Please try again."
            )
        } finally {
            deletingRef.current = false
            setDeleting(false)
        }
    }

    return (
        <AlertDialog
            open
            onOpenChange={(open) => {
                // Request chalthakale dialog ta khola rakhi.
                if (!open && !deletingRef.current) onClose()
            }}
        >
            <AlertDialogContent>
                <AlertDialogHeader>
                    <div className="flex items-start gap-3.5">
                        <IconTile icon={TriangleAlert} variant="destructive" />
                        <div className="min-w-0">
                            <AlertDialogTitle>Delete equipment?</AlertDialogTitle>
                            <AlertDialogDescription>
                                Are you sure you want to remove this listing?
                                This action cannot be undone.
                            </AlertDialogDescription>
                        </div>
                    </div>
                </AlertDialogHeader>

                <div className="flex items-center gap-3 rounded-xl border bg-muted/40 p-3">
                    <EquipmentThumb row={equipment} />
                    <div className="min-w-0 flex-1">
                        <p className="truncate font-medium">{equipment.name}</p>
                        <p className="truncate text-xs text-muted-foreground">
                            {equipment.category} · {currency(equipment.price)} /{" "}
                            {equipment.rentalType} · {equipment.quantity} units
                        </p>
                    </div>
                    <StatusBadge value={equipment.status} />
                </div>

                <AlertDialogFooter>
                    <AlertDialogCancel disabled={deleting}>
                        Cancel
                    </AlertDialogCancel>
                    <Button
                        variant="destructive"
                        disabled={deleting}
                        onClick={() => void handleConfirm()}
                    >
                        {deleting ? (
                            <LoaderCircle className="animate-spin" aria-hidden />
                        ) : (
                            <Trash2 aria-hidden />
                        )}
                        {deleting ? "Deleting..." : "Delete equipment"}
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
