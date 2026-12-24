import Box from "@mui/material/Box";
import { site } from "@/data/site";
import Icon from "./Icon";

const items = [
  { name: "pinterest", href: site.social.pinterest, label: "Pinterest" },
  { name: "facebook", href: site.social.facebook, label: "Facebook" },
  { name: "instagram", href: site.social.instagram, label: "Instagram" },
] as const;

export default function SocialLinks({ gap = 27, size = 27 }: { gap?: number; size?: number }) {
  return (
    <Box component="ul" sx={{ display: "flex", gap: `${gap}px` }}>
      {items.map((item) => (
        <li key={item.name}>
          <Box component="a" href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label} sx={{ display: "block", transition: "color .3s", "&:hover": { color: "secondary.main" } }}>
            <Icon name={item.name} size={size} strokeWidth={1.6} />
          </Box>
        </li>
      ))}
    </Box>
  );
}
