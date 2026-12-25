import Box from "@mui/material/Box";
import { site, telHref } from "@/data/site";

export default function FooterContacts() {
  const { address, instagram, phone } = site.contact;
  const links = [
    { label: `${address} - Show on Google Maps`, href: site.mapUrl },
    { label: instagram, href: site.links.instagram },
    { label: phone, href: telHref(phone) },
  ];
  return (
    <Box component="ul" sx={{ mt: "39px", display: "grid", gap: "16.5px", color: "rgba(255,255,255,.6)", "& a": { transition: "color .3s" }, "& a:hover": { color: "#fff" } }}>
      {links.map((link) => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}
    </Box>
  );
}
