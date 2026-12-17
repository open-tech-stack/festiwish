"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
    AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export function ConfirmButton({
    label, title, description, onConfirm, icon,
}: { label: string; title: string; description: string; onConfirm: () => void | Promise<void>; icon?: React.ReactNode }) {
    const [open, setOpen] = useState(false);
    return (
        <>
            <Button variant="ghost" size="sm" onClick={() => setOpen(true)} className="text-noel-red hover:text-noel-red">
                {icon}{label}
            </Button>
            <AlertDialog open={open} onOpenChange={setOpen}>
                <AlertDialogContent className="glass border-gold-400/20 text-white">
                    <AlertDialogHeader>
                        <AlertDialogTitle>{title}</AlertDialogTitle>
                        <AlertDialogDescription>{description}</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                        <AlertDialogAction onClick={() => void onConfirm()}>Supprimer</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}