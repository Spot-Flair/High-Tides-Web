import Box from "@mui/material/Box";
import Image from "next/image";
import { fishingBoat } from "@/assets/images";

/** Fishing boat photo whose edges fade into the page. */
export default function BoatImage() {
  return (
    <Box data-reveal sx={{ position: "relative", width: 1, maxWidth: 488, aspectRatio: "1", mx: { xs: "auto", sm: 0 } }}>
      <Image src={fishingBoat} alt="Traditional fishing boat on Weligama Beach" fill sizes="(max-width: 767px) 92vw, 488px" style={{ objectFit: "cover", maskImage: "radial-gradient(closest-side, #000 62%, transparent)" }} />
    </Box>
  );
}
