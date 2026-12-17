"use client";
import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CardView } from "@/components/shared/card-view";
import type { Creation } from "@/types";

export function CardPreviewDialog({ creation, onClose }: { creation: Creation | null; onClose: () => void }) {
    const [key, setKey] = useState(0);
    return (
        <Dialog open={!!creation} onOpenChange={(o) => !o && onClose()}>
            <DialogContent className="glass max-h-[90dvh] overflow-y-auto border-gold-400/20 text-white">
                <DialogTitle className="sr-only">Aperçu de la carte</DialogTitle>
                {creation && (
                    <div className="space-y-4">
                        <CardView creation={creation} replayKey={key} />
                        <Button variant="outline" className="w-full" onClick={() => setKey((k) => k + 1)}>
                            <RotateCcw className="size-5" /> Rejouer l&apos;animation
                        </Button>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}