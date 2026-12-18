import { GalleryView } from "@/components/gallery/gallery-view";

export const metadata = { title: "Explorer les modèles — FestiWish" };

export default function ExplorerPage() {
    return (
        <div className="mx-auto max-w-6xl px-4 py-12">
            <h1 className="mb-8 font-display text-4xl text-gold">Explorer les modèles</h1>
            <GalleryView />
        </div>
    );
}