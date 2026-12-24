import Box from "@mui/material/Box";
import { rippleStripMask, waveStripMask } from "@/lib/wave";

/** Wavy bottom edge: paint it in the colour of the section that follows. `ripple` uses a tighter wave on phones. */
export default function WaveDivider({ color, ripple }: { color: string; ripple?: boolean }) {
  return <Box aria-hidden sx={{ position: "absolute", insetInline: 0, bottom: -1, height: 13, bgcolor: color, zIndex: 1, ...waveStripMask, ...(ripple && { "@media (max-width: 767px)": { height: 5, ...rippleStripMask } }) }} />;
}
