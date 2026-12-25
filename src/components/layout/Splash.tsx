import Image from "next/image";
import Box from "@mui/material/Box";
import logo from "@/assets/images/logo.png";
import { site } from "@/data/site";
import { WAVE, waveStripMask, waveTopMask } from "@/lib/wave";

const EXIT = "cubic-bezier(.76, 0, .24, 1)";
const RISE = "1.3s cubic-bezier(.45, 0, .25, 1) .25s both";
const DRIFT = WAVE.width / 2;

/** A full-screen sheet with a wavy bottom edge that lifts away like a tide going out. */
const sheet = (delay: number) => ({
  position: "absolute",
  inset: 0,
  animation: `splash-lift .75s ${EXIT} ${delay}s forwards`,
  "&::after": { content: '""', position: "absolute", top: "calc(100% - 1px)", left: 0, right: 0, height: WAVE.height + 1, bgcolor: "inherit", transform: "scaleY(-1)", ...waveStripMask },
});

const picture = <Image src={logo} alt="" preload sizes="220px" style={{ display: "block", width: "100%", height: "auto" }} />;

/**
 * Opening animation: the tide rises through the logo, ripples spread, then the screen washes away.
 * CSS only, so it starts with the first paint and can never stay stuck if scripts fail.
 * It lives in the root layout, so it plays on a full page load and not between pages.
 */
export default function Splash() {
  return (
    <Box
      aria-hidden
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 2000,
        overflow: "hidden",
        animation: "splash-done 0s linear 2.85s forwards",
        "@keyframes splash-done": { to: { visibility: "hidden" } },
        "@keyframes splash-lift": { to: { transform: `translateY(calc(-100% - ${WAVE.height + 2}px))` } },
        "@keyframes splash-in": { from: { opacity: 0, transform: "scale(.86)" } },
        "@keyframes splash-text": { from: { opacity: 0, transform: "translateY(10px)" } },
        "@keyframes splash-tide": { from: { transform: `translate(${-DRIFT}px, 100%)` }, to: { transform: `translate(${DRIFT}px, -${WAVE.height}px)` } },
        "@keyframes splash-counter": { from: { transform: `translate(${DRIFT}px, -100%)` }, to: { transform: `translate(${-DRIFT}px, ${WAVE.height}px)` } },
        "@keyframes splash-ripple": { from: { opacity: 0.55, transform: "scale(1)" }, to: { opacity: 0, transform: "scale(1.9)" } },
        "@media (prefers-reduced-motion: reduce), print": { display: "none" },
      }}
    >
      <Box sx={{ ...sheet(2.1), bgcolor: "primary.main" }} />
      <Box data-splash-sheet sx={{ ...sheet(1.95), bgcolor: "sand.main", display: "grid", placeContent: "center", justifyItems: "center", gap: 6 }}>
        <Box sx={{ position: "relative", width: { xs: 168, sm: 220 }, aspectRatio: "1", animation: "splash-in .5s ease-out both" }}>
          {[1.35, 1.6].map((delay) => (
            <Box key={delay} sx={{ position: "absolute", inset: 0, borderRadius: "50%", border: "1.5px solid", borderColor: "primary.main", opacity: 0, animation: `splash-ripple .9s ease-out ${delay}s` }} />
          ))}
          <Box sx={{ opacity: 0.16 }}>{picture}</Box>
          <Box sx={{ position: "absolute", top: 0, left: -WAVE.width + "px", right: -WAVE.width + "px", height: `calc(100% + ${WAVE.height}px)`, overflow: "hidden", ...waveTopMask, animation: `splash-tide ${RISE}` }}>
            <Box sx={{ position: "absolute", top: 0, bottom: 0, left: WAVE.width + "px", right: WAVE.width + "px", animation: `splash-counter ${RISE}` }}>{picture}</Box>
          </Box>
        </Box>
        <Box sx={{ fontFamily: "var(--font-script), cursive", fontWeight: 600, fontSize: { xs: 24, sm: 32 }, color: "primary.main", animation: "splash-text .6s ease-out 1s both" }}>{site.tagline}</Box>
      </Box>
    </Box>
  );
}
