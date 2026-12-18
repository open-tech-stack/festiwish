"use client";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserRound } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { GOLD_BTN } from "@/lib/constants/ui";
import { identitySchema } from "@/lib/validations/schemas";
import { useIdentity } from "@/stores/identity.store";
import type { Identity } from "@/types";

const FIELDS = [
    { name: "firstName", label: "Prénom", auto: "given-name" },
    { name: "lastName", label: "Nom", auto: "family-name" },
    { name: "nickname", label: "Surnom", auto: "nickname" },
] as const;

/**
 * Fenêtre d'identité, montée une seule fois dans le layout racine.
 * Elle s'ouvre uniquement quand une action en a besoin (créer, garder une carte…),
 * jamais pendant la découverte d'un cadeau.
 */
export function IdentityPrompt() {
    const { hydrate, promptOpen, promptReason, save, dismiss } = useIdentity();
    useEffect(() => hydrate(), [hydrate]);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<Identity>({ resolver: zodResolver(identitySchema) });

    return (
        <Dialog open={promptOpen} onOpenChange={(o) => !o && dismiss()}>
            <DialogContent className="glass-strong max-h-[92dvh] overflow-y-auto border-gold-400/25 text-white sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="inline-flex items-center gap-3 font-display text-2xl text-gold">
                        <span className="grid size-11 place-items-center rounded-xl bg-gold-500/15">
                            <UserRound className="size-6 text-gold-300" />
                        </span>
                        Fais-nous connaissance
                    </DialogTitle>
                    <DialogDescription>
                        {promptReason ?? "Dis-nous qui tu es pour signer tes cartes."} Rien n&apos;est envoyé : tout reste dans ton navigateur.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit(save)} className="space-y-4">
                    {FIELDS.map((f) => (
                        <div key={f.name} className="space-y-1.5">
                            <Label htmlFor={`id-${f.name}`}>{f.label}</Label>
                            <Input id={`id-${f.name}`} autoComplete={f.auto} {...register(f.name)} className="bg-night-900/60" />
                            {errors[f.name] && <p className="text-sm text-noel-red">{errors[f.name]?.message}</p>}
                        </div>
                    ))}
                    <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
                        <Button type="button" variant="ghost" onClick={dismiss}>
                            Plus tard
                        </Button>
                        <Button type="submit" className={GOLD_BTN}>
                            Continuer
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
