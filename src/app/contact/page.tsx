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

export const metadata: Metadata = { title: "Contact", description: "Questions, bookings and directions to Paradise Hotel." };

export default function ContactPage() {
  return (
    <>
      <PageContainer sx={{ pt: { xs: "118px", md: "201px" } }}>
        <Pill>Get in Touch</Pill>
        <Typography variant="display" color="textSecondary" sx={{ mt: { xs: "13px", md: "26px" }, mb: { xs: "55px", md: "95px" } }}><FlipWords words={["Hello", "Hola", "Bonjour"]} /></Typography>
      </PageContainer>
      <Box sx={{ position: "relative", height: { xs: 496, sm: 550 } }}>
        <MapEmbed title="Map showing Paradise Hotel" zoom={16} />
        <Box aria-hidden sx={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -18px)", pointerEvents: "none", fontFamily: "var(--font-script)", fontWeight: 600, fontSize: 17.6, whiteSpace: "nowrap" }}>{site.name}</Box>
      </Box>
      <ContactShortcuts />
      <PageContainer component="section" id="contact" sx={{ pt: { xs: "80px", md: "130px" }, pb: { xs: "80px", md: "130px" }, scrollMarginTop: 60, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", sm: "minmax(0,1fr) minmax(0,1.2fr)", md: "430px 545px" }, justifyContent: "space-between", gap: "45px" }}>
        <Reveal>
          <Pill>Be our guest</Pill>
          <Typography data-reveal variant="intro" color="textSecondary" sx={{ mt: "24px" }}>Contact Us</Typography>
          <Typography data-reveal sx={{ mt: "22px", mb: "30px" }}>Whether you have a question, need assistance with a booking, or want to learn more about our services, our team is here to assist you.</Typography>
          <ContactList />
          <Box sx={{ display: "flex", gap: "19px", mt: "36px" }}>
            {([["facebookSolid", site.social.facebook, "Facebook"], ["x", site.social.x, "X"]] as const).map(([name, href, label]) => (
              <Box key={name} component={Link} href={href} target="_blank" aria-label={label} sx={{ display: "grid", placeItems: "center", width: 53, height: 53, borderRadius: "50%", bgcolor: "#fff", transition: "color .3s", "&:hover": { color: "secondary.main" } }}><Icon name={name} size={17} /></Box>
            ))}
          </Box>
        </Reveal>
        <Reveal self sx={{ bgcolor: "#fff", borderRadius: "5px", boxShadow: "0 10px 50px rgba(4,42,81,.07)", p: { xs: "45px 36px 50px", sm: "36px", md: "42px 50px 66px" }, alignSelf: "start" }}>
          <Typography data-reveal sx={{ mb: { xs: "20px", md: "24px" } }}>Ready to plan your event with us? Contact our events team today to discuss your requirements and start planning your perfect occasion.</Typography>
          <ContactForm split />
        </Reveal>
      </PageContainer>
    </>
  );
}
