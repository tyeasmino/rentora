"use client"

import { Trash2, TriangleAlert } from "lucide-react"
import { toast } from "sonner"

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { currency, type Equipment } from "@/lib/dashboard-data"

import { EquipmentThumb } from "./equipment-thumb"
import { StatusBadge } from "./dashboard-ui"

type DeleteEquipmentDialogProps = {
    equipment: Equipment | null
    onClose: () => void
    /** Wired to the delete API later. Until then, confirmation stays local. */
    onConfirm?: (equipment: Equipment) => void
}

export function DeleteEquipmentDialog({
    equipment,
    onClose,
    onConfirm,
}: DeleteEquipmentDialogProps) {
    if (!equipment) return null

    const selected = equipment

    function handleConfirm() {
        if (onConfirm) {
            onConfirm(selected)
        } else {
            toast.info("Delete API is not connected yet.")
        }
        onClose()
    }

    return (
        <AlertDialog
            open
            onOpenChange={(open) => {
                if (!open) onClose()
            }}
        >
            <AlertDialogContent>
                <AlertDialogHeader>
                    <div className="flex items-start gap-3.5">
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-destructive/10 text-destructive">
                            <TriangleAlert className="size-5" aria-hidden />
                        </span>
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
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleConfirm}>
                        <Trash2 aria-hidden />
                        Delete equipment
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
