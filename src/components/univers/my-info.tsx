"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { identitySchema } from "@/lib/validations/schemas";
import { useIdentity } from "@/stores/identity.store";
import { GOLD_BTN } from "@/lib/constants/ui";
import { cn } from "@/lib/utils";
import type { Identity } from "@/types";

const FIELDS = [
    { name: "firstName", label: "Prénom" },
    { name: "lastName", label: "Nom" },
    { name: "nickname", label: "Surnom" },
] as const;

export function MyInfo() {
    const { identity, save } = useIdentity();
    const { register, handleSubmit, formState: { errors, isDirty } } = useForm<Identity>({
        resolver: zodResolver(identitySchema),
        values: identity ?? undefined,
    });

    return (
        <div className="space-y-8">
            <form
                onSubmit={handleSubmit((v) => { save(v); toast.success("Informations enregistrées"); })}
                className="glass max-w-md space-y-4 rounded-2xl p-6"
            >
                <p className="text-sm text-slate-400">Ces informations restent dans ton navigateur.</p>
                {FIELDS.map((f) => (
                    <div key={f.name} className="space-y-1.5">
                        <Label htmlFor={f.name}>{f.label}</Label>
                        <Input id={f.name} {...register(f.name)} className="bg-night-900/60" />
                        {errors[f.name] && <p className="text-sm text-noel-red">{errors[f.name]?.message}</p>}
                    </div>
                ))}
                <Button type="submit" disabled={!isDirty} className={cn(GOLD_BTN)}>Enregistrer</Button>
            </form>
        </div>
    );
}