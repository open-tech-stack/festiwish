import { Hero } from "@/components/home/hero";
import { EventCountdown } from "@/components/home/event-countdown";
import { Universes } from "@/components/home/universes";
import { HowItWorks } from "@/components/home/how-it-works";
import { FeaturedTemplates } from "@/components/home/featured-templates";
import { CategoriesStrip } from "@/components/home/categories-strip";
import { Features } from "@/components/home/features";
import { Faq } from "@/components/home/faq";
import { FinalCta } from "@/components/home/final-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <EventCountdown />
      <Universes />
      <HowItWorks />
      <FeaturedTemplates />
      <CategoriesStrip />
      <Features />
      <Faq />
      <FinalCta />
    </>
  );
}
