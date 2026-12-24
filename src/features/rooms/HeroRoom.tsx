import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Reveal from "@/components/animation/Reveal";
import BulletList from "@/components/ui/BulletList";
import Icon from "@/components/ui/Icon";
import IconCircle from "@/components/ui/IconCircle";
import PageContainer from "@/components/ui/PageContainer";
import Pill from "@/components/ui/Pill";
import { FactRow, roomFacts } from "@/components/ui/RoomFacts";
import WaveDivider from "@/components/ui/WaveDivider";
import { suiteAmenities } from "@/data/content";
import { formatPrice, type Room } from "@/data/rooms";
import { FlexibleBooking, RulesBlock } from "./FlexibleBooking";
import RoomBookingCard from "./RoomBookingCard";
import RoomGallery from "./RoomGallery";

/** Room page that opens with a full-width photo and books from a side card. */
export default function HeroRoom({ room }: { room: Room }) {
  const [people, beds, area] = roomFacts(room);
  const facts = [people, beds, { ...area, label: room.areaFt ? `${area.label} / ${room.areaFt} ft²` : area.label }, { icon: "bath" as const, label: "1 Bathroom" }];
  return (
    <>
      <Box sx={{ position: "relative", height: { xs: 405, sm: 560, md: 760 }, color: "#fff" }}>
        <Image src={room.image} alt={room.name} fill sizes="100vw" placeholder="blur" loading="eager" fetchPriority="high" style={{ objectFit: "cover" }} />
        <Box sx={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 35%, rgba(4,42,81,.85))" }} />
        <PageContainer sx={{ position: "absolute", insetInline: 0, bottom: { xs: 24, md: 60 }, display: "grid", justifyItems: "center", gap: { xs: "19px", sm: "22px" } }}>
          <Box component="ul" sx={{ display: "flex", typography: "button", "& li + li": { borderLeft: "1px solid rgba(255,255,255,.35)" }, "& li": { px: "24px" } }}>
            {["Minibar", "Sauna", "WiFi"].map((item) => <li key={item}>{item}</li>)}
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: "23px", fontSize: { xs: 16, sm: 18 } }}>
            {formatPrice(room.price)}
            <Box component="a" href="#book" sx={{ display: "grid", placeItems: "center", height: { xs: 36, sm: 40 }, px: { xs: "23px", sm: "26px" }, border: "1px solid rgba(255,255,255,.6)", borderRadius: 20, typography: "button", transition: "background-color .3s, border-color .3s", "&:hover": { bgcolor: "secondary.main", borderColor: "secondary.main" } }}>Book room</Box>
          </Box>
        </PageContainer>
        <WaveDivider color="background.default" ripple />
      </Box>
      <PageContainer sx={{ pt: { xs: "62px", md: "90px" }, pb: { xs: "90px", md: "110px" }, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "654px 381px" }, justifyContent: "space-between", gap: "50px" }}>
        <div>
          <Reveal>
            <Pill>Be our guest</Pill>
            <Typography data-reveal variant="h2" component="h1" color="textSecondary" sx={{ mt: "24px", mb: "26px" }}>{room.name}</Typography>
            <div data-reveal><FactRow items={facts} gap={24} /></div>
            <Typography data-reveal sx={{ mt: "32px" }}>The Panoramic View Suite is not just a place to stay; it’s a destination in itself. From the awe-inspiring views to the meticulously designed interiors, every aspect of this suite is crafted to provide an extraordinary experience. The blend of luxury, comfort, and style creates an ambiance that is both relaxing and invigorating, making every moment spent here truly special.</Typography>
            <Typography data-reveal sx={{ mt: "24px", mb: "45px" }}>Allow yourself to be enveloped in the elegance and sophistication that define this extraordinary space. Book your stay today and discover the pinnacle of opulence. This is more than a suite; it’s an experience that will stay with you long after your visit.</Typography>
          </Reveal>
          <RoomGallery images={room.gallery} label={room.name} height={{ xs: 440, sm: 420 }} sizes="(max-width: 767px) 92vw, (max-width: 1099px) 90vw, 654px" focus="15% 50%" dots />
          <Reveal component="section" sx={{ pt: "60px" }}>
            <Typography data-reveal variant="h3" component="h2" color="textSecondary" sx={{ mb: "28px" }}>Room Amenities</Typography>
            <BulletList items={suiteAmenities} gap={14} />
          </Reveal>
          <Reveal component="section" sx={{ pt: "60px" }}><RulesBlock /></Reveal>
          <Reveal component="section" sx={{ pt: "60px" }}><FlexibleBooking /></Reveal>
        </div>
        <Box component="aside" id="book" sx={{ position: { md: "sticky" }, top: 110, alignSelf: "start", scrollMarginTop: 100 }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: { xs: "center", md: "flex-start" }, gap: "14px", mb: "30px" }}>
            <IconCircle pulse><Icon name="calendarCheck" size={15} /></IconCircle>
            <span><strong>Early Bird:</strong> Book Now and Save 40%</span>
          </Box>
          <RoomBookingCard room={room} />
        </Box>
      </PageContainer>
    </>
  );
}
