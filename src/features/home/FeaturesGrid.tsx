import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Reveal from "@/components/animation/Reveal";
import Icon from "@/components/ui/Icon";
import PageContainer from "@/components/ui/PageContainer";
import { features } from "@/data/content";

export default function FeaturesGrid() {
  return (
    <PageContainer component="section" sx={{ pt: { xs: "70px", md: "136px" } }}>
      <Reveal component="ul" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "386px 387px 316px" }, rowGap: { xs: "45px", md: "0" }, columnGap: { sm: "40px", md: 0 } }}>
        {features.map((feature) => (
          <Box component="li" key={feature.title} data-reveal sx={{ display: "flex", gap: "24px", minHeight: { md: 160 } }}>
            <Icon name={feature.icon} size={35} />
            <div>
              <Typography variant="h4" component="h3">{feature.title}</Typography>
              <Typography sx={{ mt: "16px", maxWidth: { xs: 290, md: 258 } }}>{feature.text}</Typography>
            </div>
          </Box>
        ))}
      </Reveal>
    </PageContainer>
  );
}
