import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Reveal from "@/components/animation/Reveal";
import Link from "@/components/ui/Link";
import PageContainer from "@/components/ui/PageContainer";
import Pill from "@/components/ui/Pill";
import { FactRow } from "@/components/ui/RoomFacts";
import { venues } from "@/data/content";

export default function VenuesSection() {
  return (
    <Box component="section" sx={{ position: "relative", bgcolor: "sky.main", pt: { xs: "70px", md: "170px" }, pb: { xs: "150px", md: "297px" } }}>
      <PageContainer sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1.2fr", md: "330px 502px" }, justifyContent: "space-between", gap: { xs: "60px", sm: "50px" } }}>
        <Reveal sx={{ position: { sm: "sticky" }, top: 108, alignSelf: "start" }}>
          <Pill>Local Events</Pill>
          <Typography data-reveal variant="h2" color="textSecondary" sx={{ mt: "19px", mr: { md: "-60px" } }}>Perfect place for venues.</Typography>
          <Typography data-reveal sx={{ mt: "20px" }}>Step outside Paradise Hotel and immerse yourself in the vibrant culture and natural beauty of Greek Islands. Wander through picturesque villages, explore ancient ruins, or bask in the sun on secluded beaches. Adventure awaits at every turn, with opportunities for hiking, sailing, and diving in crystal-clear waters.</Typography>
        </Reveal>
        <Box component="ul" sx={{ display: "grid", gap: { xs: "30px", md: "60px" } }}>
          {venues.map((venue, i) => (
            <Reveal component="li" self key={venue.title}>
              <Box component={Link} href="/event-detail" sx={{ display: "block", bgcolor: "#fff", borderRadius: "8px", overflow: "hidden", textAlign: "center", boxShadow: "0 1px 4px rgba(4,42,81,.08)" }}>
                <Box sx={{ position: "relative", aspectRatio: { xs: "360/205", md: i ? "502/258" : "502/286" } }}>
                  <Image src={venue.image} alt="" fill sizes="(max-width: 767px) 92vw, 502px" placeholder="blur" style={{ objectFit: "cover" }} />
                </Box>
                <Box sx={{ pt: { xs: "35px", md: "39px" }, pb: "36px", px: "20px" }}>
                  <Typography variant="h3" color="textSecondary">{venue.title}</Typography>
                  <Typography sx={{ mt: "16px", mx: "auto", maxWidth: 380 }}>{venue.text}</Typography>
                  <Box sx={{ mt: "40px", fontSize: { xs: 13, sm: 16 } }}><FactRow justify="center" items={[{ icon: "dollar", label: "$289" }, { icon: "person", label: "1 Person" }, { icon: "calendarCheck", label: "May 24, 2026" }]} /></Box>
                </Box>
              </Box>
            </Reveal>
          ))}
        </Box>
      </PageContainer>
      <Box aria-hidden sx={{ position: "absolute", insetInline: 0, bottom: -1, height: "59px", color: "background.default" }}>
        <svg viewBox="0 0 100 10" preserveAspectRatio="none" width="100%" height="100%" fill="currentColor" style={{ display: "block" }}><path d="M0 10Q50-10 100 10z" /></svg>
      </Box>
    </Box>
  );
}
