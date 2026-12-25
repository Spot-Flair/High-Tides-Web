import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CountUp from "@/components/animation/CountUp";
import Reveal from "@/components/animation/Reveal";
import PageContainer from "@/components/ui/PageContainer";
import Pill from "@/components/ui/Pill";
import { lounge, terraceEvening } from "@/assets/images";
import PhotoStack from "./PhotoStack";

export default function WelcomeSection() {
  return (
    <PageContainer component="section" sx={{ mt: { xs: "85px", md: "125px" }, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: "40px" }}>
      <Reveal sx={{ maxWidth: { md: 494 } }}>
        <Pill>Be our guest</Pill>
        <Typography data-reveal variant="h2" color="textSecondary" sx={{ mt: "19px" }}>Tropical living by the ocean.</Typography>
        <Typography data-reveal sx={{ mt: "20px" }}>High Tides is built for days in the water and slow evenings at home. Leave your board on the indoor racks, make a free tea or coffee in the pantry and find a comfy seat on the terrace.</Typography>
        <Typography data-reveal sx={{ mt: "22px" }}>Arrive when it suits you with our self check-in. Parking in front of the house is free, the WiFi is fast, and the rooms are cleaned every day.</Typography>
        <Box data-reveal sx={{ display: "flex", gap: "50px", mt: "19px", color: "secondary.main", fontFamily: "var(--font-script)", fontWeight: 600, textAlign: "center" }}>
          {[["50m", "To the beach"], ["6", "Rooms"]].map(([value, label]) => (
            <div key={label}>
              <Box sx={{ fontSize: 38, lineHeight: 1, letterSpacing: "-0.05em", WebkitTextStroke: "1px" }}><CountUp value={value} /></Box>
              <Box sx={{ fontSize: 13, lineHeight: 1.2 }}>{label}</Box>
            </div>
          ))}
        </Box>
      </Reveal>
      <PhotoStack photos={[{ image: terraceEvening, alt: "Terrace lit by woven lamps in the evening" }, { image: lounge, alt: "Rattan sofa in the hallway lounge" }]} />
    </PageContainer>
  );
}
