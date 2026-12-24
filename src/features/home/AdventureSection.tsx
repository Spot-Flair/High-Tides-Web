import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CountUp from "@/components/animation/CountUp";
import Reveal from "@/components/animation/Reveal";
import PageContainer from "@/components/ui/PageContainer";
import Pill from "@/components/ui/Pill";
import { boat, terraceBreakfast } from "@/assets/images";
import PhotoStack from "./PhotoStack";

export default function AdventureSection() {
  return (
    <PageContainer component="section" sx={{ mt: { xs: "85px", md: "125px" }, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: "40px" }}>
      <Reveal sx={{ maxWidth: { md: 494 } }}>
        <Pill>Be our guest</Pill>
        <Typography data-reveal variant="h2" color="textSecondary" sx={{ mt: "19px" }}>Adventure awaits in Greek Islands.</Typography>
        <Typography data-reveal sx={{ mt: "20px" }}>From exploring ancient ruins to sailing the crystal-clear waters, ParadiseHotel offers a variety of activities that showcase the best of the Mediterranean.</Typography>
        <Typography data-reveal sx={{ mt: "22px" }}>Make your special day unforgettable with our bespoke wedding and event services. Our dedicated team will ensure every detail is perfect, from the stunning ceremony location to the exquisite reception.</Typography>
        <Box data-reveal sx={{ display: "flex", gap: "50px", mt: "19px", color: "secondary.main", fontFamily: "var(--font-script)", fontWeight: 600, textAlign: "center" }}>
          {[["234", "Events"], ["4m", "Guests"]].map(([value, label]) => (
            <div key={label}>
              <Box sx={{ fontSize: 38, lineHeight: 1, letterSpacing: "-0.05em", WebkitTextStroke: "1px" }}><CountUp value={value} /></Box>
              <Box sx={{ fontSize: 13, lineHeight: 1.2 }}>{label}</Box>
            </div>
          ))}
        </Box>
      </Reveal>
      <PhotoStack photos={[{ image: terraceBreakfast, alt: "Guest having breakfast on a terrace above the sea" }, { image: boat, alt: "Boat crossing a bay below green mountains" }]} />
    </PageContainer>
  );
}
