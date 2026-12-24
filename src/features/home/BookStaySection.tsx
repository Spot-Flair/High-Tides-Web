import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Reveal from "@/components/animation/Reveal";
import ContactList from "@/components/ui/ContactList";
import MapEmbed from "@/components/ui/MapEmbed";
import PageContainer from "@/components/ui/PageContainer";

export default function BookStaySection() {
  return (
    <PageContainer component="section" sx={{ pt: { xs: "90px", md: "161px" }, pb: { xs: "90px", md: "97px" }, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1.3fr", md: "350px 598px" }, justifyContent: "space-between", gap: "50px" }}>
      <Reveal sx={{ pt: { sm: "50px" } }}>
        <Typography data-reveal variant="h2" color="textSecondary" sx={{ maxWidth: 300 }}>Book your stay now</Typography>
        <Typography data-reveal sx={{ mt: "22px", mb: "20px" }}>Ready to set sail? Contact our concierge team to book your sailing adventure today. Whether you’re planning a romantic escape, a family outing, or an exhilarating solo trip, Paradise Hotel offers the perfect sailing experience for everyone.</Typography>
        <ContactList />
      </Reveal>
      <Box sx={{ height: { xs: 400, sm: 520 }, border: "10px solid #fff" }}><MapEmbed title="Map showing Paradise Hotel" /></Box>
    </PageContainer>
  );
}
