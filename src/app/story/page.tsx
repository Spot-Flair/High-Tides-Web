import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { ocean } from "@/assets/images";
import FlipWords from "@/components/animation/FlipWords";
import Reveal from "@/components/animation/Reveal";
import PageContainer from "@/components/ui/PageContainer";
import { awards, story } from "@/data/content";

export const metadata: Metadata = { title: "Story", description: story[0].text };

export default function StoryPage() {
  return (
    <Box sx={{ position: "relative" }}>
      {/* Phones: the photo is placed on a matching sky so the guest keeps the same size as on larger screens. */}
      <Box aria-hidden sx={{ display: { sm: "none" }, position: "absolute", insetInline: 0, top: 0, height: 960, background: "linear-gradient(#f2f6f9, #f5f9fb 65%, #cfe2f0 90%, transparent)" }} />
      <Box sx={{ position: "absolute", top: { xs: 241, sm: 0 }, right: 0, left: { xs: "calc(100% - 311px)", sm: "auto" }, width: { xs: 311, sm: "73%" }, height: { xs: 623, sm: 1000 }, maskImage: { xs: "linear-gradient(90deg, transparent, #000 35%), linear-gradient(transparent, #000 35%, #000 82%, transparent)", sm: "linear-gradient(90deg, transparent, #000 30%), linear-gradient(#000 65%, transparent)" }, maskComposite: "intersect", "& img": { objectPosition: { xs: "0% 50%", sm: "25% 50%", md: "50% 45%" } } }}>
        <Image src={ocean} alt="Guest resting at the edge of an infinity pool" fill sizes="(max-width: 767px) 660px, 73vw" placeholder="blur" loading="eager" fetchPriority="high" style={{ objectFit: "cover" }} />
      </Box>
      <PageContainer sx={{ position: "relative", pt: { xs: "102px", sm: "160px", md: "203px" }, pb: { xs: "90px", md: "70px" } }}>
        <Typography variant="h1" color="textSecondary" sx={{ fontSize: { xs: 35, md: 47 } }}>
          <FlipWords words={["London", "Ibiza", "Rome"]} />
        </Typography>
        <Reveal stagger={0.05} sx={{ mt: "22px", maxWidth: 446 }}>
          {story.map((section) => (
            <Box component="section" key={section.title} sx={{ mb: "28px" }}>
              <Typography data-reveal variant="h3" component="h2" color="textSecondary" sx={{ fontSize: { xs: 16.2, sm: 19 } }}>{section.title}</Typography>
              <Typography data-reveal sx={{ mt: { xs: "11px", sm: "15px" }, fontSize: { xs: 13.7, sm: 16 } }}>{section.text}</Typography>
            </Box>
          ))}
          <Box component="ul" sx={{ display: "grid", gap: "12px" }}>
            {awards.map((award) => <li key={award} data-reveal>{award}</li>)}
          </Box>
        </Reveal>
      </PageContainer>
    </Box>
  );
}
