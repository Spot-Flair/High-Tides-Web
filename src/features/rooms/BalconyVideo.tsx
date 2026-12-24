import Image from "next/image";
import Box from "@mui/material/Box";
import { balcony } from "@/assets/images";

/** Video poster. The play badge is part of the photo; link it once a video exists. */
export default function BalconyVideo() {
  return (
    <Box data-reveal sx={{ position: "relative", aspectRatio: "654/425", borderRadius: "5px", overflow: "hidden", boxShadow: "0 20px 50px rgba(4,42,81,.15)" }}>
      <Image src={balcony} alt="Couple relaxing on a balcony" fill sizes="(max-width: 767px) 92vw, 654px" placeholder="blur" style={{ objectFit: "cover" }} />
    </Box>
  );
}
