import Box from "@mui/material/Box";
import IntroSection from "@/components/ui/IntroSection";

export default function IntroBand() {
  return (
    <Box component="section" sx={{ position: "relative", bgcolor: "sky.main", pt: { xs: "80px", md: "183px" }, pb: { xs: "100px", md: "160px" } }}>
      <IntroSection
        eyebrow="Santorini, Greece"
        heading="Nestled along the stunning coastline of the Mediterranean."
        headingWidth={980}
        text="Welcome to Paradise Hotel, where the enchanting beauty of Greek Islands meet unparalleled luxury and comfort. Nestled along the pristine shores of the Aegean Sea, our hotel offers a serene retreat perfect for romantic getaways, family vacations, and solo adventures."
        textWidth={424}
        href="/story"
      />
      <Box aria-hidden sx={{ position: "absolute", left: "50%", bottom: -1, width: "max(9.4vw, 90px)", height: "max(3.4vw, 34px)", transform: "translateX(-50%)", color: "background.default" }}>
        <svg viewBox="0 0 160 58" preserveAspectRatio="none" width="100%" height="100%" fill="currentColor" style={{ display: "block" }}><path d="M0 58C60 58 74 38 80 0 86 38 100 58 160 58z" /></svg>
      </Box>
    </Box>
  );
}
