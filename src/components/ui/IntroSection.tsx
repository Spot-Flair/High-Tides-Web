import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Reveal from "@/components/animation/Reveal";
import ScrubText from "@/components/animation/ScrubText";
import Icon from "./Icon";
import IconCircle from "./IconCircle";
import LiquidButton from "./LiquidButton";
import PageContainer from "./PageContainer";

type Props = { eyebrow: string; heading: string; headingWidth: number; text: string; textWidth: number; href: string };

/** Centred statement that sits on the sky-blue band below a hero. */
export default function IntroSection({ eyebrow, heading, headingWidth, text, textWidth, href }: Props) {
  return (
    <PageContainer sx={{ display: "grid", justifyItems: "center", textAlign: "center" }}>
      <Reveal>
        <Box data-reveal sx={{ display: "flex", alignItems: "center", gap: "9px", fontFamily: "var(--font-script)", fontWeight: 600, fontSize: 13 }}>
          <IconCircle size={20}><Icon name="navigation" size={11} /></IconCircle>
          {eyebrow}
        </Box>
      </Reveal>
      <ScrubText sx={{ mt: { xs: "32px", md: "44px" }, maxWidth: headingWidth }}>{heading}</ScrubText>
      <Reveal sx={{ mt: { xs: "28px", md: "39px" }, maxWidth: textWidth, display: "grid", justifyItems: "center" }}>
        <Typography data-reveal>{text}</Typography>
        <Box sx={{ mt: { xs: "32px", md: "46px" } }}><LiquidButton href={href}>Discover</LiquidButton></Box>
      </Reveal>
    </PageContainer>
  );
}
