import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Reveal from "@/components/animation/Reveal";
import Icon from "@/components/ui/Icon";
import LoopCarousel from "@/components/ui/LoopCarousel";
import PageContainer from "@/components/ui/PageContainer";
import { testimonials } from "@/data/content";

// The carousel shows five slides, so the first two reviews come round again.
const slides = [...testimonials, ...testimonials.slice(0, 2)];

export default function TestimonialsSection() {
  return (
    <Box component="section" sx={{ bgcolor: "primary.main", color: "#fff", overflow: "hidden", pt: { xs: "90px", md: "88px" }, pb: { xs: "80px", md: "78px" }, minHeight: { md: 690 } }}>
      <PageContainer>
        <Reveal><Typography data-reveal variant="h2" align="center">Hear from guests</Typography></Reveal>
        <Box sx={{ mt: "35px", mb: { xs: "70px", md: "112px" }, borderTop: "1px solid rgba(255,255,255,.12)" }} />
        <Box sx={{ overflow: "hidden" }}>
          <LoopCarousel label="reviews" slideWidth={{ xs: "calc(100vw - 37px)", sm: "calc((100vw - 232px) / 3)", md: "300px" }} gap={76} autoplay={5} dotColor="#fff" showDotsOnDesktop={false} dotsTop={50}>
            {slides.map((review, i) => (
              <Box component="figure" key={i} sx={{ m: 0, px: { xs: "27px", sm: 0 }, display: "flex", flexDirection: "column", height: 1 }}>
                <Box role="img" aria-label="5 out of 5 stars" sx={{ display: "flex", gap: 0 }}>
                  {Array.from({ length: 5 }, (_, i) => <Box component="span" key={i} sx={{ display: "grid", placeItems: "center", width: 24.5, height: 25, bgcolor: "secondary.main", color: "primary.main" }}><Icon name="star" size={19} /></Box>)}
                </Box>
                <Typography component="figcaption" variant="h3" sx={{ mt: "16px", maxWidth: { sm: 280 }, fontSize: { xs: 14.9, sm: 17 } }}>{review.title}</Typography>
                <Typography component="blockquote" sx={{ m: 0, mt: "20px", mb: "34px", color: "rgba(255,255,255,.6)" }}>{review.text}</Typography>
                <Typography variant="h4" component="p" sx={{ mt: "auto" }}>{review.name}</Typography>
              </Box>
            ))}
          </LoopCarousel>
        </Box>
      </PageContainer>
    </Box>
  );
}
