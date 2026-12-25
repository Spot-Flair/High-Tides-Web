import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { aerial, coast, teaCoffee } from "@/assets/images";
import Parallax from "@/components/animation/Parallax";
import Reveal from "@/components/animation/Reveal";
import ContactForm from "@/components/ui/ContactForm";
import Icon from "@/components/ui/Icon";
import PageContainer from "@/components/ui/PageContainer";
import Pill from "@/components/ui/Pill";
import ExperienceAccordion from "@/features/experiences/ExperienceAccordion";
import WipeSlider from "@/features/experiences/WipeSlider";
import { houseHighlights, taglines } from "@/data/content";

export const metadata: Metadata = { title: "Experiences", description: "Surfing, beaches and sights around High Tides Guesthouse in Weligama." };

// Desktop cards cover part of these photos, so smaller screens crop to the uncovered side.
const card = { position: "relative", bgcolor: "#fff", borderRadius: "5px", boxShadow: "0 10px 50px rgba(27,63,63,.07)" } as const;

export default function ExperiencesPage() {
  return (
    <>
      <Reveal sx={{ position: "relative", pt: { xs: "120px", md: "201px" } }}>
        <PageContainer sx={{ position: "relative", zIndex: 1 }}>
          <Pill>Local Attractions</Pill>
          <Typography data-reveal variant="display" color="textSecondary" sx={{ mt: { xs: "20px", md: "10px" }, mb: { xs: "-22px", md: "-41px" } }}>Experiences</Typography>
        </PageContainer>
        <Box sx={{ height: { xs: 420, sm: 560, md: 640 } }}><WipeSlider /></Box>
      </Reveal>

      <PageContainer component="section" sx={{ pt: { xs: "80px", md: "120px" } }}>
        <Reveal stagger={0.05}>
          <Pill>Our Guesthouse</Pill>
          <Box sx={{ mt: "36px", display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(4, auto)" }, justifyContent: "space-between", columnGap: "20px" }}>
            {houseHighlights.map((list, i) => (
              <ul key={i}>
                {list.map((item) => <Box component="li" key={item} data-reveal sx={{ display: "flex", alignItems: "center", gap: "12px", height: { xs: 38, md: 44 }, whiteSpace: "nowrap" }}><Icon name="plus" size={12} strokeWidth={2} />{item}</Box>)}
              </ul>
            ))}
          </Box>
        </Reveal>
      </PageContainer>

      <PageContainer component="section" sx={{ mt: { xs: "70px", md: "125px" }, position: "relative" }}>
        <Box sx={{ position: "relative", width: { xs: 1, md: 817 }, height: { xs: 300, sm: 420, md: 537 }, borderRadius: "5px", overflow: "hidden", "& > div": { position: "absolute", insetBlock: 0, left: 0, width: { xs: "172%", md: 1 } } }}>
          <div><Image src={teaCoffee} alt="Free tea and coffee in the shared pantry" fill sizes="(max-width: 1099px) 95vw, 817px" placeholder="blur" style={{ objectFit: "cover", objectPosition: "left" }} /></div>
        </Box>
        <Parallax fromX={-155} toX={4} sx={{ position: { md: "absolute" }, top: 67, right: 36, width: { xs: "calc(100% - 24px)", md: 571 }, mx: { xs: "auto", md: 0 }, mt: { xs: "-60px", md: 0 } }}>
          <Reveal sx={{ ...card, p: { xs: "35px 24px", md: "50px 60px 40px" } }}>
            <Typography data-reveal variant="h2" color="textSecondary" sx={{ mb: "18px" }}>Experiences</Typography>
            <ExperienceAccordion />
          </Reveal>
        </Parallax>
      </PageContainer>

      <PageContainer component="section" sx={{ mt: { xs: "70px", md: "91px" }, position: "relative" }}>
        <Box sx={{ position: "relative", ml: "auto", width: { xs: 1, md: 817 }, height: { xs: 300, sm: 420, md: 537 }, borderRadius: "5px", overflow: "hidden", "& > div": { position: "absolute", insetBlock: 0, right: 0, width: { xs: "160%", md: 1 } } }}>
          <div><Image src={coast} alt="Palm trees along the Weligama coast seen from the water" fill sizes="(max-width: 1099px) 95vw, 817px" placeholder="blur" style={{ objectFit: "cover", objectPosition: "right" }} /></div>
        </Box>
        <Parallax fromX={60} toX={-150} sx={{ position: { md: "absolute" }, top: 84, left: 140, width: { xs: "calc(100% - 24px)", md: 507 }, mx: { xs: "auto", md: 0 }, mt: { xs: "-60px", md: 0 } }}>
          <Reveal sx={{ ...card, p: { xs: "35px 24px", md: "42px 50px 62px" } }}>
            <Pill>Discover</Pill>
            <Typography data-reveal variant="h2" color="textSecondary" sx={{ mt: "19px" }}>Your Next Wave</Typography>
            <Typography data-reveal sx={{ mt: "20px" }}>Weligama is known for its sandy bay and easy-going surf culture. Spend the morning in the water, the afternoon on the sand and the evening on our terrace.</Typography>
          </Reveal>
        </Parallax>
      </PageContainer>

      <PageContainer component="section" aria-label="From High Tides" sx={{ pt: { xs: "90px", md: "130px" }, pb: { xs: "90px", md: "154px" } }}>
        <Reveal sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: { xs: "50px", sm: "30px", md: "5px" } }}>
          {taglines.map((quote) => (
            <Box component="figure" key={quote.source} data-reveal sx={{ position: "relative", m: 0, pt: "45px", pl: "10px" }}>
              <Box component="svg" aria-hidden viewBox="0 0 115 72" sx={{ position: "absolute", left: 0, top: 0, width: 115, height: 72, fill: "#efe7db" }}><path d="M12 0H51L43 32H52V72H0V48ZM75 0H114L106 32H115V72H63V48Z" /></Box>
              <Typography component="blockquote" sx={{ position: "relative", m: 0, mb: "22px", maxWidth: 300 }}>{quote.text}</Typography>
              <Typography component="figcaption" variant="h4" color="textSecondary" sx={{ letterSpacing: ".08em", fontWeight: 600 }}>{quote.source}</Typography>
            </Box>
          ))}
        </Reveal>
      </PageContainer>

      <PageContainer component="section" sx={{ position: "relative", pt: { xs: "60px", md: "60px" }, pb: { xs: "80px", md: "130px" } }}>
        <Box sx={{ position: "absolute", insetInline: 0, top: 0, height: { xs: 420, md: 560 }, overflow: "hidden", maskImage: "linear-gradient(#000 60%, transparent)" }}>
          <Image src={aerial} alt="" fill sizes="(max-width: 1099px) 95vw, 1090px" style={{ objectFit: "cover" }} />
        </Box>
        <Reveal sx={{ ...card, width: { xs: "calc(100% - 24px)", sm: "calc(100% - 80px)", md: 708 }, mx: "auto", p: { xs: "35px 20px", md: "48px 50px" } }}>
          <Typography data-reveal variant="h2" color="textSecondary" sx={{ fontSize: { xs: 28, md: 31 } }}>Let’s plan your stay</Typography>
          <Typography data-reveal sx={{ mt: "18px", mb: "26px" }}>Tell us when you would like to come and what you would like to do. We will reply in our Instagram chat with rooms and current rates.</Typography>
          <ContactForm split />
        </Reveal>
      </PageContainer>
    </>
  );
}
