"use client";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { identitySchema } from "@/lib/validations/schemas";
import { useIdentity } from "@/stores/identity.store";
import type { Identity } from "@/types";

export function IdentityGate() {
    const { identity, hydrated, hydrate, save } = useIdentity();
    useEffect(() => hydrate(), [hydrate]);

    const { register, handleSubmit, formState: { errors } } = useForm<Identity>({
        resolver: zodResolver(identitySchema),
    });

    if (!hydrated) return null; // évite l'erreur d'hydratation
    return (
        <Dialog open={!identity}>
            <DialogContent className="glass border-gold-400/20 text-white [&>button]:hidden">
                <DialogHeader>
                    <DialogTitle className="font-display text-2xl text-gold">Bienvenue sur FestiWish ✨</DialogTitle>
                    <DialogDescription>Dis-nous qui tu es. Tout reste dans ton navigateur.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit(save)} className="space-y-4">
                    {(["firstName", "lastName", "nickname"] as const).map((f) => (
                        <div key={f} className="space-y-1.5">
                            <Label htmlFor={f}>{{ firstName: "Prénom", lastName: "Nom", nickname: "Surnom" }[f]}</Label>
                            <Input id={f} {...register(f)} className="bg-night-900/60" />
                            {errors[f] && <p className="text-sm text-noel-red">{errors[f]?.message}</p>}
                        </div>
                    ))}
                    <Button type="submit" className="w-full bg-gold-500 text-night-950 hover:bg-gold-400">Commencer</Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}