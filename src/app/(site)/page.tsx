import { Hero } from "@/components/home/hero";
import { Universes } from "@/components/home/universes";

/** Accueil volontairement sobre : tout tient sur un seul écran. */
export default function Home() {
  return (
    <div className="flex flex-1 flex-col justify-center py-4">
      <Hero />
      <Universes />
    </div>
  );
}
