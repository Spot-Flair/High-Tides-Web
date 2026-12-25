import type { Metadata } from "next";
import { getImageProps } from "next/image";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { roomsHero, roomsHeroMobile } from "@/assets/images";
import Reveal from "@/components/animation/Reveal";
import Icon from "@/components/ui/Icon";
import IntroSection from "@/components/ui/IntroSection";
import PageContainer from "@/components/ui/PageContainer";
import RoomCard from "@/components/ui/RoomCard";
import SectionTabs from "@/components/ui/SectionTabs";
import WaveDivider from "@/components/ui/WaveDivider";
import { activities } from "@/data/content";
import { rooms } from "@/data/rooms";

export const metadata: Metadata = { title: "Rooms", description: "Six private rooms, a few steps from Weligama Beach." };

const tabs = [{ id: "accommodation", label: "Accommodation" }, { id: "superior", label: "Superior" }, { id: "standard", label: "Standard" }, { id: "king", label: "King" }, { id: "twin", label: "Twin" }];

function HeroPhoto() {
  const common = { alt: "Guest room with a four-poster bed and rattan furniture", sizes: "100vw" };
  const { props: { srcSet: mobile } } = getImageProps({ ...common, src: roomsHeroMobile });
  const { props } = getImageProps({ ...common, src: roomsHero, loading: "eager", fetchPriority: "high" });
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={mobile} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img {...props} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
    </picture>
  );
}

export default function RoomsPage() {
  return (
    <>
      <Box sx={{ position: "relative", height: { xs: 730, sm: 600 }, color: "#fff", bgcolor: "#8a7f70" }}>
        <HeroPhoto />
        <Box aria-hidden sx={{ position: "absolute", inset: 0, bgcolor: "rgba(27,63,63,.38)" }} />
        <Reveal sx={{ position: "absolute", insetInline: 0, top: { xs: 357, sm: 260 } }}><Typography data-reveal variant="display" align="center" sx={{ fontSize: { xs: 64, sm: 90, md: 120 }, letterSpacing: { md: "-0.03em" } }}>Rooms</Typography></Reveal>
        <WaveDivider color="sky.light" />
      </Box>
      <Box sx={{ bgcolor: "sky.light", pt: { xs: "75px", md: "123px" }, pb: { xs: "90px", md: "124px" } }}>
        <IntroSection
          eyebrow="Book Your Stay"
          heading="Six private rooms, a few steps from Weligama Beach."
          headingWidth={1090}
          text="Choose from four room types. Each one sleeps two and has new furnishings, air conditioning, a private bathroom and free fiber WiFi."
          textWidth={490}
          href="#accommodation"
        />
      </Box>
      <Box sx={{ mt: "-34px" }}><SectionTabs tabs={tabs} gap={106} /></Box>
      <PageContainer id="accommodation" sx={{ pt: { xs: "90px", md: "140px" }, pb: { xs: "110px", md: "130px" }, scrollMarginTop: 40 }}>
        <Reveal component="ul" sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(6, 1fr)" }, rowGap: "45px" }}>
          {activities.map((activity) => (
            <Box component="li" key={activity.label} data-reveal sx={{ display: "grid", justifyItems: "center", gap: "22px", height: 144, alignContent: "center", borderRight: "1px solid", borderColor: "divider", "&:nth-of-type(2n)": { borderRightWidth: { xs: 0, sm: 1 } }, "&:last-of-type": { borderRightWidth: 0 } }}>
              <Icon name={activity.icon} size={68} strokeWidth={2.6} />
              {activity.label}
            </Box>
          ))}
        </Reveal>
        <Box component="section" aria-label="Rooms" sx={{ mt: { xs: "80px", md: "130px" }, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", sm: "repeat(2, minmax(0,1fr))" }, columnGap: "35px", rowGap: { xs: "40px", md: "46px" } }}>
          {rooms.map((room) => (
            <Reveal self key={room.slug} id={room.anchor} sx={{ scrollMarginTop: 120 }}><RoomCard room={room} /></Reveal>
          ))}
        </Box>
      </PageContainer>
    </>
  );
}
