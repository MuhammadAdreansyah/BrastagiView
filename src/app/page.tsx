import { AdventureActivitiesSection } from "@/components/sections/AdventureActivitiesSection";
import { FeaturedDestinationsSection } from "@/components/sections/FeaturedDestinationsSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { MapSection } from "@/components/sections/MapSection";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { TravelGuideSection } from "@/components/sections/TravelGuideSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="tentang" className="overflow-x-clip">
        <HeroSection />
        <FeaturedDestinationsSection />
        <AdventureActivitiesSection />
        <MapSection />
        <TravelGuideSection />
        <TestimonialsSection />
        <NewsletterSection />
      </main>
      <FooterSection />
    </>
  );
}
