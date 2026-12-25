import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { entrance } from "@/assets/images";
import FlipWords from "@/components/animation/FlipWords";
import Reveal from "@/components/animation/Reveal";
import PageContainer from "@/components/ui/PageContainer";
import { roomNames, story } from "@/data/content";

export const metadata: Metadata = { title: "Story", description: story[0].text };

export default function StoryPage() {
  return (
    <Box sx={{ position: "relative" }}>
      {/* Phones: the photo is kept faint so the text on top of it stays readable. */}
      <Box aria-hidden sx={{ display: { sm: "none" }, position: "absolute", insetInline: 0, top: 0, height: 960, background: "linear-gradient(#f5ede3, transparent)" }} />
      <Box sx={{ position: "absolute", top: { xs: 241, sm: 0 }, right: 0, left: { xs: "calc(100% - 311px)", sm: "auto" }, width: { xs: 311, sm: "44%", md: "52%" }, height: { xs: 623, sm: 1000 }, opacity: { xs: 0.3, sm: 1 }, maskImage: { xs: "linear-gradient(90deg, transparent, #000 35%), linear-gradient(transparent, #000 35%, #000 82%, transparent)", sm: "linear-gradient(90deg, transparent, #000 30%), linear-gradient(#000 65%, transparent)" }, maskComposite: "intersect", "& img": { objectPosition: "50% 60%" } }}>
        <Image src={entrance} alt="Entrance of High Tides with wooden shutters and woven lamps" fill sizes="(max-width: 767px) 420px, 52vw" placeholder="blur" loading="eager" fetchPriority="high" style={{ objectFit: "cover" }} />
      </Box>
      <PageContainer sx={{ position: "relative", pt: { xs: "102px", sm: "160px", md: "203px" }, pb: { xs: "90px", md: "70px" } }}>
        <Typography variant="h1" color="textSecondary" sx={{ fontSize: { xs: 35, md: 47 } }}>
          <FlipWords words={["Weligama", "Sri Lanka", "The Ocean"]} />
        </Typography>
        {/* Tablet: the column stops where the photo (44% wide) begins. */}
        <Reveal stagger={0.05} sx={{ mt: "22px", maxWidth: { xs: 446, sm: "min(446px, calc(56vw - 48px))", md: 446 } }}>
          {story.map((section) => (
            <Box component="section" key={section.title} sx={{ mb: "28px" }}>
              <Typography data-reveal variant="h3" component="h2" color="textSecondary" sx={{ fontSize: { xs: 16.2, sm: 19 } }}>{section.title}</Typography>
              <Typography data-reveal sx={{ mt: { xs: "11px", sm: "15px" }, fontSize: { xs: 13.7, sm: 16 } }}>{section.text}</Typography>
            </Box>
          ))}
          <Box component="ul" sx={{ display: "grid", gap: "12px" }}>
            {roomNames.map((name) => <li key={name} data-reveal>{name}</li>)}
          </Box>
        </Reveal>
      </PageContainer>
    </Box>
  );
}
