import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import FlipWords from "@/components/animation/FlipWords";
import Reveal from "@/components/animation/Reveal";
import ContactForm from "@/components/ui/ContactForm";
import ContactList from "@/components/ui/ContactList";
import Icon from "@/components/ui/Icon";
import Link from "@/components/ui/Link";
import MapEmbed from "@/components/ui/MapEmbed";
import PageContainer from "@/components/ui/PageContainer";
import Pill from "@/components/ui/Pill";
import ContactShortcuts from "@/features/contact/ContactShortcuts";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: "Questions, bookings and directions to High Tides Guesthouse." };

export default function ContactPage() {
  return (
    <>
      <PageContainer sx={{ pt: { xs: "118px", md: "201px" } }}>
        <Pill>Get in Touch</Pill>
        <Typography variant="display" color="textSecondary" sx={{ mt: { xs: "13px", md: "26px" }, mb: { xs: "55px", md: "95px" } }}><FlipWords words={["Hello", "Ciao", "Olá"]} /></Typography>
      </PageContainer>
      <Box sx={{ position: "relative", height: { xs: 496, sm: 550 } }}>
        <MapEmbed title="Map showing High Tides Guesthouse" zoom={16} />
        <Box aria-hidden sx={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -18px)", pointerEvents: "none", fontFamily: "var(--font-script)", fontWeight: 600, fontSize: 17.6, whiteSpace: "nowrap" }}>{site.name}</Box>
      </Box>
      <ContactShortcuts />
      <PageContainer component="section" id="contact" sx={{ pt: { xs: "80px", md: "130px" }, pb: { xs: "80px", md: "130px" }, scrollMarginTop: 60, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", sm: "minmax(0,1fr) minmax(0,1.2fr)", md: "430px 545px" }, justifyContent: "space-between", gap: "45px" }}>
        <Reveal>
          <Pill>Be our guest</Pill>
          <Typography data-reveal variant="intro" color="textSecondary" sx={{ mt: "24px" }}>Contact Us</Typography>
          <Typography data-reveal sx={{ mt: "22px", mb: "30px" }}>Have a question about your stay, or want to book direct? Call us or send us a message on Instagram. We speak English, Italian and Portuguese.</Typography>
          <ContactList />
          <Box sx={{ display: "flex", gap: "19px", mt: "36px" }}>
            {([["booking", site.links.booking, "Booking.com"], ["airbnb", site.links.airbnb, "Airbnb"], ["agoda", site.links.agoda, "Agoda"]] as const).map(([name, href, label]) => (
              <Box key={name} component={Link} href={href} target="_blank" aria-label={label} sx={{ display: "grid", placeItems: "center", width: 53, height: 53, borderRadius: "50%", bgcolor: "#fff", transition: "color .3s", "&:hover": { color: "secondary.main" } }}><Icon name={name} size={21} /></Box>
            ))}
          </Box>
        </Reveal>
        <Reveal self sx={{ bgcolor: "#fff", borderRadius: "5px", boxShadow: "0 10px 50px rgba(27,63,63,.07)", p: { xs: "45px 36px 50px", sm: "36px", md: "42px 50px 66px" }, alignSelf: "start" }}>
          <Typography data-reveal sx={{ mb: { xs: "20px", md: "24px" } }}>Tell us your dates, how many of you are coming and anything you would like to know. We will reply in our Instagram chat.</Typography>
          <ContactForm split />
        </Reveal>
      </PageContainer>
    </>
  );
}
