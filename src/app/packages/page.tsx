import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Reveal from "@/components/animation/Reveal";
import ImageBadgeCard from "@/components/ui/ImageBadgeCard";
import LiquidButton from "@/components/ui/LiquidButton";
import PageContainer from "@/components/ui/PageContainer";
import Pill from "@/components/ui/Pill";
import { packages } from "@/data/content";

export const metadata: Metadata = { title: "Packages", description: "Surf & Stay, bike hire and arrival options at High Tides Guesthouse." };

export default function PackagesPage() {
  return (
    <PageContainer sx={{ pt: { xs: "105px", md: "156px" }, pb: { xs: "90px", md: "240px" }, display: "grid", gap: { xs: "80px", md: "85px" } }}>
      {packages.map((item, i) => (
        <Reveal component="article" key={item.title} sx={{ mb: { md: i === 1 ? "100px" : 0 }, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", sm: i % 2 ? "1fr 1.3fr" : "1.3fr 1fr", md: i % 2 ? "381px 654px" : "654px 381px" }, gap: { xs: "35px", md: "55px" } }}>
          <Box data-reveal sx={{ order: { sm: i % 2 ? 2 : 0 } }}>
            <ImageBadgeCard image={item.image} badge={item.badge} title={item.title} text={item.text} href="/surf-and-stay" height={{ xs: 300, sm: 360, md: 393 }} sizes="(max-width: 767px) 92vw, 654px" eager={i === 0} />
          </Box>
          <div>
            <Pill>{item.pill}</Pill>
            <Typography data-reveal variant="intro" component={i ? "h2" : "h1"} color="textSecondary" sx={{ mt: "24px" }}>{item.heading}</Typography>
            <Typography data-reveal sx={{ mt: "17px", mb: "26px" }}>{item.copy}</Typography>
            <LiquidButton href="/surf-and-stay">Discover</LiquidButton>
          </div>
        </Reveal>
      ))}
    </PageContainer>
  );
}
