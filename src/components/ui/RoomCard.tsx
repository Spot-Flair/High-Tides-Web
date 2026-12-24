import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import type { Room } from "@/data/rooms";
import Link from "./Link";
import { FactRow, roomFacts } from "./RoomFacts";

export default function RoomCard({ room }: { room: Room }) {
  return (
    <Box component={Link} href={`/rooms/${room.slug}`} sx={{ display: "block", bgcolor: "#fff", borderRadius: "8px", "& img": { transition: "transform .8s cubic-bezier(.2,.8,.2,1)" }, "&:hover img": { transform: "scale(1.04)" } }}>
      <Box sx={{ position: "relative", height: { xs: 215, sm: 250, md: 340 }, borderRadius: "8px", overflow: "hidden" }}>
        <Image src={room.image} alt="" fill sizes="(max-width: 767px) 92vw, 527px" placeholder="blur" style={{ objectFit: "cover" }} />
      </Box>
      <Box sx={{ px: { xs: "10px", md: "55px" }, pt: { xs: "38px", md: "33px" }, pb: "38px" }}>
        <Typography variant="h3" color="textSecondary">{room.name}</Typography>
        <Typography sx={{ mt: "20px", mb: "22px", maxWidth: 400 }}>{room.description}</Typography>
        <FactRow items={roomFacts(room)} gap={20} />
      </Box>
    </Box>
  );
}
