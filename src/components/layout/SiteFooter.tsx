import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Link from "@/components/ui/Link";
import PageContainer from "@/components/ui/PageContainer";
import SocialLinks from "@/components/ui/SocialLinks";
import Wordmark from "@/components/ui/Wordmark";
import { footerLinks, site } from "@/data/site";
import { waveTopMask } from "@/lib/wave";
import FooterContacts from "./FooterContacts";

// The wordmark is drawn twice: dark teal above the water, cream inside the teal block. The waterline sits at 80% of its height.

export default function SiteFooter() {
  return (
    <Box component="footer" sx={{ position: "relative", zIndex: 2, "--mark-width": { xs: "calc(100vw - 37px)", sm: "min(calc(100vw - 80px), 1077px)" }, "--mark-height": "calc(var(--mark-width) * .1725)" }}>
      <PageContainer sx={{ height: "var(--mark-height)" }}>
        <Box sx={{ width: "var(--mark-width)", color: "text.primary" }}><Wordmark title={site.name} /></Box>
      </PageContainer>
      <Box sx={{ position: "relative", mt: `calc(var(--mark-height) * -.2)`, bgcolor: "primary.main", color: "#fff", overflow: "hidden", pb: { xs: "50px", md: "130px" }, ...waveTopMask }}>
        <PageContainer sx={{ position: "relative" }}>
          <Box aria-hidden sx={{ position: "absolute", left: 0, top: `calc(var(--mark-height) * -.8)`, width: "var(--mark-width)", color: "sand.main" }}><Wordmark /></Box>
          <Box sx={{ pt: { xs: "82px", md: "149px" }, display: "grid", justifyItems: "center", textAlign: "center" }}>
            <Typography component="p" variant="h2" sx={{ maxWidth: { xs: 361, sm: 620 } }}>Experience the best of Weligama.</Typography>
            <FooterContacts />
            <Box sx={{ mt: "40px" }}><SocialLinks gap={13} size={32} /></Box>
            <Box component="ul" sx={{ mt: "40px", display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: { xs: "18px", md: "24px" }, rowGap: "8px", fontSize: { xs: 14, md: 16 }, color: "rgba(255,255,255,.6)", "& a:hover": { color: "#fff" } }}>
              {footerLinks.map((link) => <li key={link.label}><Link href={link.href}>{link.label}</Link></li>)}
            </Box>
            <Typography sx={{ mt: "38px", maxWidth: 830, fontSize: { xs: 11.7, sm: 13 }, lineHeight: { xs: "18px", sm: "20px" }, color: "rgba(255,255,255,.5)" }}>
              High Tides is an adults-only guesthouse. Pets, parties and smoking in the rooms are not allowed, and quiet hours are from 22:00 to 07:00. Room rates are shown in Sri Lankan rupees before taxes and can change with your dates.
            </Typography>
          </Box>
        </PageContainer>
      </Box>
    </Box>
  );
}
