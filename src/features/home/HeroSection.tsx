import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { terrace } from "@/assets/images";
import BookRoomButton from "@/components/ui/BookRoomButton";
import Icon from "@/components/ui/Icon";
import PageContainer from "@/components/ui/PageContainer";
import SocialLinks from "@/components/ui/SocialLinks";
import WaveDivider from "@/components/ui/WaveDivider";
import StayCard from "@/features/booking/StayCard";
import { site } from "@/data/site";
import BookingBar from "./BookingBar";
import HeroMotion from "./HeroMotion";

export default function HeroSection() {
  return (
    <HeroMotion component="section" sx={{ position: "relative", bgcolor: "primary.main", color: "#fff", pt: { xs: "145px", sm: "155px" }, pb: { xs: "80px", md: "72px" } }}>
      <PageContainer>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "46% 1fr", md: "512px 1fr" }, columnGap: { sm: "70px", md: "120px" }, minHeight: { md: 617 } }}>
          <Box sx={{ position: "relative", justifySelf: "center", width: 1, maxWidth: { xs: 440, sm: 512 }, aspectRatio: { xs: "360 / 372", sm: "512 / 530" }, alignSelf: "start" }}>
            <Box sx={{ position: "absolute", inset: 0, overflow: "hidden", border: "5px solid #fff", borderRadius: "50% 50% 10px 10px / 48.3% 48.3% 10px 10px" }}>
              <Image src={terrace} alt="Guesthouse terrace with rattan chairs, woven lamps and palm trees" fill sizes="(max-width: 767px) 92vw, 512px" placeholder="blur" loading="eager" fetchPriority="high" style={{ objectFit: "cover" }} />
            </Box>
            <Box data-hero="badge" sx={{ position: "absolute", zIndex: 2, left: { xs: "50%", sm: "calc(100% + 8px)", md: "calc(100% + 28px)" }, top: { xs: "95.5%", sm: "57.7%" }, width: 0, height: 0 }}>
              <BookRoomButton
                aria-label="Book a room"
                sx={{
                  position: "absolute", width: { xs: 90, md: 130 }, height: { xs: 90, md: 130 }, transform: "translate(-50%,-50%)", borderRadius: "50%", overflow: "hidden",
                  bgcolor: "rgba(204,108,50,.82)", backdropFilter: "blur(6px)", color: "#fff", transition: "background-color .25s, color .25s, transform .25s",
                  "&:hover, &.Mui-focusVisible": { bgcolor: "rgba(250,245,238,.55)", color: "text.primary", transform: "translate(-50%, calc(-50% - 3px))" },
                }}
              >
                <Box component="span" sx={{ position: "absolute", left: "50%", top: "42%", transform: "translate(-50%,-50%) rotate(-15deg)", whiteSpace: "nowrap", fontFamily: "var(--font-script)", fontWeight: 600, fontSize: { xs: 11.5, md: 16 } }}>
                  Book a Room
                </Box>
                <Box component="span" sx={{ position: "absolute", left: "52%", top: "65%", transform: "translate(-50%,-50%)", display: "flex" }}>
                  <Icon name="chevronDown" size={16} strokeWidth={2} />
                </Box>
              </BookRoomButton>
            </Box>
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column", textAlign: { xs: "center", sm: "left" }, alignItems: { xs: "center", sm: "flex-start" }, pt: { xs: "82px", sm: "40px", md: "53px" } }}>
            <Box data-hero="social" sx={{ order: { xs: 3, sm: 0 }, mt: { xs: "28px", sm: 0 }, ml: { md: "7px" } }}><SocialLinks /></Box>
            <Typography data-hero="title" variant="h1" sx={{ mt: { sm: "26px", md: "30px" } }}>
              {site.tagline}
            </Typography>
            <Box data-hero="stroke" sx={{ width: { xs: 208, sm: 245, md: 277 }, mt: "3px", color: "sand.dark" }}>
              <svg viewBox="0 0 277 14" fill="currentColor" style={{ display: "block" }} aria-hidden><path d="M1 12Q-1 9 5 8.5 70 3 130 2 200 0 268 1l8 4q2 4-2 6-90-4-180-1Q50 14 34 12q-20 0-30 2z" /></svg>
            </Box>
            <Typography data-hero="text" sx={{ mt: { xs: "18px", md: "17px" }, maxWidth: { xs: 346, sm: 325 }, fontSize: { xs: 16.9, md: 19 }, lineHeight: { xs: "21px", md: "23.6px" }, color: "rgba(255,255,255,.7)" }}>{site.description}</Typography>
          </Box>
        </Box>
        <Box data-hero="booking" sx={{ mt: { xs: "47px", sm: "60px", md: 0 } }}>
          <Box sx={{ display: { xs: "none", sm: "block" } }}><BookingBar /></Box>
          <Box sx={{ display: { sm: "none" }, bgcolor: "rgba(255,255,255,.78)", color: "primary.main" }}><StayCard rowHeight={78} /></Box>
        </Box>
      </PageContainer>
      <WaveDivider color="sky.main" />
    </HeroMotion>
  );
}
