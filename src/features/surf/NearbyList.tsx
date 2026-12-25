import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Reveal from "@/components/animation/Reveal";
import Icon from "@/components/ui/Icon";
import { nearby } from "@/data/surf";

export default function NearbyList() {
  return (
    <Reveal component="ol" stagger={0.15} sx={{ mt: { xs: "70px", md: "110px" } }}>
      {nearby.map((item) => (
        <Box
          component="li"
          key={item.place}
          data-reveal
          sx={{
            position: "relative", display: "flex", justifyContent: "space-between", minHeight: 98, pl: "37px", "&:last-of-type": { minHeight: 0 },
            "&::before": { content: '""', position: "absolute", left: 0, top: 4, width: 7, height: 7, borderRadius: "50%", bgcolor: "secondary.main" },
            "&:not(:last-of-type)::after": { content: '""', position: "absolute", left: 3, top: 8, bottom: -4, width: "1px", bgcolor: "secondary.main" },
            "& .tick": { width: 34, height: 34, mt: "7px", display: "grid", placeItems: "center", borderRadius: "50%", border: "1px solid", borderColor: "divider", color: "transparent", transition: "all .3s" },
            "&:hover .tick": { bgcolor: "secondary.main", borderColor: "secondary.main", color: "#fff" },
          }}
        >
          <div>
            <Typography sx={{ color: "text.primary" }}>{item.distance}</Typography>
            <Typography sx={{ mt: "13px", color: "text.primary" }}>{item.place}</Typography>
          </div>
          <span className="tick"><Icon name="check" size={15} strokeWidth={2} /></span>
        </Box>
      ))}
    </Reveal>
  );
}
