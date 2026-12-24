import AdventureSection from "@/features/home/AdventureSection";
import BookStaySection from "@/features/home/BookStaySection";
import FeaturesGrid from "@/features/home/FeaturesGrid";
import HeroSection from "@/features/home/HeroSection";
import IntroBand from "@/features/home/IntroBand";
import PerksGrid from "@/features/home/PerksGrid";
import RoomsSlider from "@/features/home/RoomsSlider";
import SailingSection from "@/features/home/SailingSection";
import TestimonialsSection from "@/features/home/TestimonialsSection";
import VenuesSection from "@/features/home/VenuesSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroBand />
      <FeaturesGrid />
      <AdventureSection />
      <SailingSection />
      <VenuesSection />
      <RoomsSlider />
      <PerksGrid />
      <TestimonialsSection />
      <BookStaySection />
    </>
  );
}
