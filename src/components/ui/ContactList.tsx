import Box from "@mui/material/Box";
import { site, telHref } from "@/data/site";
import Icon from "./Icon";
import IconCircle from "./IconCircle";

const { phone, instagram, address } = site.contact;
const items = [
  { icon: "phoneChat", label: `Call: ${phone}`, href: telHref(phone) },
  { icon: "at", label: `Message: ${instagram}`, href: site.links.instagramChat },
  { icon: "locate", label: `Visit: ${address}`, href: site.mapUrl },
] as const;

export default function ContactList() {
  return (
    <Box component="ul" sx={{ display: "grid", gap: "21px" }}>
      {items.map((item) => (
        <li key={item.icon} data-reveal>
          <Box component="a" href={item.href} sx={{ display: "inline-flex", alignItems: "center", gap: "14px" }}>
            <IconCircle pulse><Icon name={item.icon} size={15} /></IconCircle>
            {item.label}
          </Box>
        </li>
      ))}
    </Box>
  );
}
