import Box from "@mui/material/Box";
import Image from "next/image";
import { sailboat } from "@/assets/images";

/** Watercolour boat blended into the page. `glow` adds the soft blue light behind the mast. */
export default function SailboatImage({ glow = false }: { glow?: boolean }) {
  return (
    <Box data-reveal sx={{ position: "relative", width: 1, maxWidth: 488, aspectRatio: "1", mx: { xs: "auto", sm: 0 } }}>
      {glow && <Box sx={{ position: "absolute", left: "54%", top: "3%", width: "34%", height: "26%", borderRadius: "50%", bgcolor: "#8fc4ff", filter: "blur(35px)", opacity: 0.8 }} />}
      <Image src={sailboat} alt="Watercolour of a sailing boat" fill sizes="(max-width: 767px) 92vw, 488px" style={{ objectFit: "contain", mixBlendMode: "multiply", transform: "translateY(2%) scale(1.02)" }} />
    </Box>
  );
}
