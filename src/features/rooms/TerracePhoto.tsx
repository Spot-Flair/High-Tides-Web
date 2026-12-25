import Image from "next/image";
import Box from "@mui/material/Box";
import { terraceWide } from "@/assets/images";

/** The shared terrace, shown on the twin room page. */
export default function TerracePhoto() {
  return (
    <Box data-reveal sx={{ position: "relative", aspectRatio: "654/425", borderRadius: "5px", overflow: "hidden", boxShadow: "0 20px 50px rgba(27,63,63,.15)" }}>
      <Image src={terraceWide} alt="Shared terrace with a rattan table and palm trees" fill sizes="(max-width: 767px) 92vw, 654px" placeholder="blur" style={{ objectFit: "cover" }} />
    </Box>
  );
}
