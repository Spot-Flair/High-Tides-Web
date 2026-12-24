import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Reveal from "@/components/animation/Reveal";
import PageContainer from "@/components/ui/PageContainer";
import Pill from "@/components/ui/Pill";
import SailboatImage from "@/components/ui/SailboatImage";

export default function SailingSection() {
  return (
    <Box component="section" sx={{ position: "relative" }}>
      <PageContainer sx={{ mt: { xs: "80px", md: "146px" } }}>
        <Reveal sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "488px 349px" }, justifyContent: "space-between", alignItems: { xs: "center", md: "start" }, gap: "40px" }}>
          <SailboatImage glow />
          <Box sx={{ order: { xs: -1, sm: 0 }, pt: { md: "23px" } }}>
            <Pill>Historic Island</Pill>
            <Typography data-reveal variant="h2" color="textSecondary" sx={{ mt: "19px" }}>Dive into adventures.</Typography>
            <Typography data-reveal sx={{ mt: "20px" }}>Step outside Paradise Hotel and immerse yourself in the vibrant culture and natural beauty of Greek Islands. Wander through picturesque villages, explore ancient ruins, or bask in the sun on secluded beaches.</Typography>
            <Typography data-reveal sx={{ mt: "22px" }}>Indulge in our meticulously designed rooms and suites, each a sanctuary of comfort and sophistication. With sweeping views of the azure sea or our lush, fragrant gardens, every room promises a unique and memorable stay.</Typography>
          </Box>
        </Reveal>
      </PageContainer>
      <Box aria-hidden sx={{ mt: { xs: "80px", md: "101px" }, color: "sky.main", overflow: "hidden" }}>
        <Box sx={{ position: "relative", left: "50%", width: { xs: "128vw", md: 1290 }, transform: "translateX(-50%)", mb: "-1px" }}>
          <svg viewBox="0 0 1290 245" width="100%" fill="currentColor" style={{ display: "block" }}>
            <path d="M0 245C70 244 92 215 98 170S122 118 160 118C200 118 225 128 262 124 325 116 322 30 384 30 432 30 460 66 516 66 582 66 604 0 645 0S708 66 774 66C830 66 858 30 906 30 968 30 965 116 1028 124 1065 128 1090 118 1130 118 1168 118 1186 125 1192 170S1220 244 1290 245z" />
          </svg>
        </Box>
      </Box>
    </Box>
  );
}
