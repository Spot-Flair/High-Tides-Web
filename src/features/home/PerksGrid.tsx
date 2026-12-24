import Box from "@mui/material/Box";
import Reveal from "@/components/animation/Reveal";
import Icon from "@/components/ui/Icon";
import PageContainer from "@/components/ui/PageContainer";
import { roomPerks } from "@/data/content";

export default function PerksGrid() {
  return (
    <PageContainer component="section" aria-label="Room amenities" sx={{ pt: { xs: "76px", md: "78px" }, pb: { xs: "90px", md: "142px" } }}>
      <Reveal stagger={0.06} sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(4, auto)" }, justifyContent: { sm: "space-between" } }}>
        {roomPerks.map((column, i) => (
          <ul key={i}>
            {column.map((perk, j) => (
              <Box component="li" key={j} data-reveal sx={{ display: "flex", alignItems: "center", gap: "25px", height: { xs: 42, md: 46 }, "& svg": { color: "secondary.main" } }}>
                <Icon name="check" size={18} strokeWidth={3} />
                {perk}
              </Box>
            ))}
          </ul>
        ))}
      </Reveal>
    </PageContainer>
  );
}
