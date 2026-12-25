import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { exterior } from "@/assets/images";
import Reveal from "@/components/animation/Reveal";
import BulletList from "@/components/ui/BulletList";
import ImageBadgeCard from "@/components/ui/ImageBadgeCard";
import PageContainer from "@/components/ui/PageContainer";
import Pill from "@/components/ui/Pill";
import BoatImage from "@/components/ui/BoatImage";
import SectionTabs from "@/components/ui/SectionTabs";
import WaveScene from "@/features/amenities/WaveScene";
import HouseCards from "@/features/amenities/HouseCards";
import HouseLinks from "@/features/amenities/HouseLinks";
import { amenityLists, amenityPackages } from "@/data/content";

export const metadata: Metadata = { title: "Amenities", description: "Terrace, pantry, surf racks, WiFi and more at High Tides Guesthouse in Weligama." };

const tabs = [
  { id: "amenities", label: "Amenities" }, { id: "house", label: "House" }, { id: "adventure", label: "Adventure" },
  { id: "packages", label: "Packages" }, { id: "waves", label: "Waves" },
];

export default function AmenitiesPage() {
  return (
    <>
      <Reveal sx={{ position: "relative", pt: { xs: "120px", md: "184px" } }}>
        <PageContainer sx={{ position: "relative", zIndex: 1 }}>
          <Pill>Amenities</Pill>
          <Typography data-reveal variant="display" color="textSecondary" sx={{ mt: { xs: "20px", md: "6px" }, mb: { xs: "-22px", md: "-37px" } }}>Facilities</Typography>
        </PageContainer>
        <Box sx={{ position: "relative", height: { xs: 620, md: 628 } }}>
          <Image src={exterior} alt="High Tides Guesthouse seen from Samaraweera Place" fill sizes="100vw" placeholder="blur" loading="eager" fetchPriority="high" style={{ objectFit: "cover" }} />
        </Box>
      </Reveal>
      <Box sx={{ mt: "-34px" }}><SectionTabs tabs={tabs} /></Box>

      <PageContainer component="section" id="amenities" sx={{ pt: { xs: "80px", md: "153px" }, scrollMarginTop: 70 }}>
        <Reveal stagger={0.04}>
          <Pill>What we offer</Pill>
          <Box sx={{ mt: "38px", display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(3, auto)" }, justifyContent: "space-between", gap: { xs: "20px", sm: 0 } }}>
            {amenityLists.map((list, i) => <BulletList key={i} items={list} />)}
          </Box>
        </Reveal>
      </PageContainer>

      <PageContainer component="section" id="house" sx={{ pt: { xs: "100px", md: "202px" }, scrollMarginTop: { md: -86 } }}><HouseCards /></PageContainer>

      <PageContainer component="section" id="adventure" sx={{ pt: { xs: "100px", md: "175px" }, scrollMarginTop: { md: -65 } }}>
        <Reveal sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "422px 488px" }, justifyContent: "space-between", alignItems: { sm: "center" }, gap: "40px" }}>
          <Box sx={{ maxWidth: { xs: 285, sm: "none" } }}>
            <Pill>Step outside.</Pill>
            <Typography data-reveal variant="h2" color="textSecondary" sx={{ mt: "24px", fontSize: { md: 38 } }}>Adventure Awaits</Typography>
            <Typography data-reveal sx={{ mt: "22px" }}>Weligama Beach is about 50 m from the house, and it is a favourite place to surf, swim and sunbathe. Cafes, rotti shops and the town centre are only a little further.</Typography>
            <Typography data-reveal sx={{ mt: { xs: "22px", md: "49px" } }}>Bring your board and keep it on our indoor surf racks, or hire a bike and ride to Midigama or Mirissa. If you need a lift, we can arrange a paid shuttle.</Typography>
          </Box>
          <BoatImage />
        </Reveal>
      </PageContainer>

      <PageContainer component="section" id="packages" sx={{ pt: { xs: "90px", md: "232px" }, scrollMarginTop: { md: -120 } }}>
        <Reveal sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: "22px" }}>
          {amenityPackages.map((item) => (
            <div key={item.title} data-reveal><ImageBadgeCard {...item} href="/packages" height={{ xs: 360, md: 321 }} sizes="(max-width: 767px) 92vw, 534px" /></div>
          ))}
        </Reveal>
        <Reveal sx={{ display: "grid", justifyItems: "center", pt: { xs: "90px", md: "182px" }, mb: "38px" }}><Pill>Around the house</Pill></Reveal>
        <HouseLinks />
      </PageContainer>

      <Box component="section" id="waves" sx={{ pt: { xs: "90px", md: "147px" }, pb: { xs: "80px", md: "110px" } }}><WaveScene /></Box>
    </>
  );
}
