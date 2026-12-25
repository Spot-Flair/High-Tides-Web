import WelcomeSection from "@/features/home/WelcomeSection";
import BookStaySection from "@/features/home/BookStaySection";
import FeaturesGrid from "@/features/home/FeaturesGrid";
import HeroSection from "@/features/home/HeroSection";
import IntroBand from "@/features/home/IntroBand";
import PerksGrid from "@/features/home/PerksGrid";
import RoomsSlider from "@/features/home/RoomsSlider";
import CoastSection from "@/features/home/CoastSection";
import HostsSection from "@/features/home/HostsSection";
import AroundSection from "@/features/home/AroundSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroBand />
      <FeaturesGrid />
      <WelcomeSection />
      <CoastSection />
      <AroundSection />
      <RoomsSlider />
      <PerksGrid />
      <HostsSection />
      <BookStaySection />
    </>
  );
}
