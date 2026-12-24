import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Reveal from "@/components/animation/Reveal";
import Icon from "@/components/ui/Icon";
import Link from "@/components/ui/Link";
import { resortCards } from "@/data/content";

export default function ResortCards() {
  return (
    <Reveal component="ul" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 261px)" }, justifyContent: "space-between", gap: { xs: "20px", md: 0 } }}>
      {resortCards.map((card) => (
        <li key={card.title} data-reveal>
          <Box
            component={Link}
            href="/experiences"
            sx={{
              display: "block", bgcolor: "#fff", borderRadius: "5px", overflow: "hidden", boxShadow: "0 5px 25px rgba(4,42,81,.05)", transition: "transform .4s cubic-bezier(.2,.8,.2,1)",
              "& .plus": { position: "absolute", left: "50%", top: "50%", width: 69, height: 69, display: "grid", placeItems: "center", borderRadius: "50%", bgcolor: "#fff", transform: "translate(-50%,-50%) scale(0)", transition: "transform .4s cubic-bezier(.2,.8,.2,1)" },
              "&:hover": { transform: { md: "translateY(-20px)" } }, "&:hover .plus, &:focus-visible .plus": { transform: "translate(-50%,-50%)" },
            }}
          >
            <Box sx={{ position: "relative", height: 309 }}>
              <Image src={card.image} alt="" fill sizes="(max-width: 767px) 92vw, (max-width: 1099px) 46vw, 261px" placeholder="blur" style={{ objectFit: "cover" }} />
              <span className="plus"><Icon name="plus" size={20} strokeWidth={2} /></span>
            </Box>
            <Typography variant="h3" align="center" color="textSecondary" sx={{ fontSize: 15, lineHeight: "60px" }}>{card.title}</Typography>
          </Box>
        </li>
      ))}
    </Reveal>
  );
}
