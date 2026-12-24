import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Reveal from "@/components/animation/Reveal";
import Link from "@/components/ui/Link";
import LoopCarousel from "@/components/ui/LoopCarousel";
import PageContainer from "@/components/ui/PageContainer";
import Pill from "@/components/ui/Pill";
import { FactRow, roomFacts } from "@/components/ui/RoomFacts";
import { formatPrice, homeRooms } from "@/data/rooms";

export default function RoomsSlider() {
  return (
    <Box component="section" sx={{ overflow: "hidden" }}>
      <PageContainer sx={{ pt: { xs: "70px", md: "100px" } }}>
        <Reveal sx={{ display: "grid", justifyItems: "center", textAlign: "center" }}>
          <Pill>Local Events</Pill>
          <Typography data-reveal variant="h2" color="textSecondary" sx={{ mt: "24px" }}>Accommodation</Typography>
          <Typography data-reveal sx={{ mt: "20px", maxWidth: 580 }}>At Paradise Hotel our rooms and suites are designed to offer the perfect blend of Mediterranean charm and modern luxury.</Typography>
        </Reveal>
      </PageContainer>
      <Box sx={{ mt: { xs: "50px", md: "76px" }, "--slide": { xs: "calc(100vw - 37px)", sm: "39vw" }, px: { xs: "18.5px", sm: "calc((100vw - 2 * var(--slide) - 32px) / 2)" }, pt: "3px", maskImage: { sm: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)" } }}>
        <LoopCarousel label="rooms" slideWidth={{ xs: "var(--slide)" }} perPage={2} dotsTop={118}>
          {homeRooms.map((room) => (
            <Box component={Link} href={`/rooms/${room.slug}`} key={room.slug} sx={{ display: "flex", flexDirection: "column", height: 1, bgcolor: "#fff", borderRadius: "5px", overflow: "hidden", textAlign: "center", boxShadow: "0 1px 3px rgba(4,42,81,.05)", transition: "transform .3s", "&:hover": { transform: "translateY(-3px)" } }}>
              <Box sx={{ position: "relative", aspectRatio: { xs: "360/250", sm: "665/345" } }}>
                <Image src={room.wideImage ?? room.image} alt="" fill sizes="(max-width: 767px) 92vw, 39vw" placeholder="blur" draggable={false} style={{ objectFit: "cover" }} />
              </Box>
              <Box sx={{ pt: { xs: "35px", md: "36px" }, pb: "34px", px: { xs: "20px", md: "70px" }, flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <Typography variant="h3" color="textSecondary">{room.name}</Typography>
                <Typography sx={{ mt: "10px" }}>{formatPrice(room.price)} <Box component="span" sx={{ fontSize: 12, color: "text.disabled" }}>per night</Box></Typography>
                <Typography sx={{ mt: "20px", mb: "33px", minHeight: 45 }}>{room.description}</Typography>
                <Box sx={{ mt: "auto" }}><FactRow justify="center" gap={20} items={roomFacts(room)} /></Box>
              </Box>
            </Box>
          ))}
        </LoopCarousel>
      </Box>
    </Box>
  );
}
