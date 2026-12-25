import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Reveal from "@/components/animation/Reveal";
import Icon from "@/components/ui/Icon";
import LoopCarousel from "@/components/ui/LoopCarousel";
import PageContainer from "@/components/ui/PageContainer";
import { hosts } from "@/data/content";

// The carousel shows five slides, so the first two cards come round again.
const slides = [...hosts, ...hosts.slice(0, 2)];

export default function HostsSection() {
  return (
    <Box component="section" sx={{ bgcolor: "primary.main", color: "#fff", overflow: "hidden", pt: { xs: "90px", md: "88px" }, pb: { xs: "80px", md: "78px" }, minHeight: { md: 690 } }}>
      <PageContainer>
        <Reveal><Typography data-reveal variant="h2" align="center">Meet your hosts</Typography></Reveal>
        <Box sx={{ mt: "35px", mb: { xs: "70px", md: "112px" }, borderTop: "1px solid rgba(255,255,255,.12)" }} />
        <Box sx={{ overflow: "hidden" }}>
          <LoopCarousel label="hosts" slideWidth={{ xs: "calc(100vw - 37px)", sm: "calc((100vw - 232px) / 3)", md: "300px" }} gap={76} autoplay={5} dotColor="#fff" showDotsOnDesktop={false} dotsTop={50}>
            {slides.map((card, i) => (
              <Box key={i} sx={{ m: 0, px: { xs: "27px", sm: 0 }, display: "flex", flexDirection: "column", height: 1 }}>
                <Box aria-hidden sx={{ display: "grid", placeItems: "center", width: 24.5, height: 25, bgcolor: "sand.dark", color: "primary.main" }}><Icon name={card.icon} size={17} strokeWidth={2} /></Box>
                <Typography component="h3" variant="h3" sx={{ mt: "16px", maxWidth: { sm: 280 }, fontSize: { xs: 14.9, sm: 17 } }}>{card.title}</Typography>
                <Typography sx={{ m: 0, mt: "20px", mb: "34px", color: "rgba(255,255,255,.6)" }}>{card.text}</Typography>
                <Typography variant="h4" component="p" sx={{ mt: "auto" }}>{card.name}</Typography>
              </Box>
            ))}
          </LoopCarousel>
        </Box>
      </PageContainer>
    </Box>
  );
}
