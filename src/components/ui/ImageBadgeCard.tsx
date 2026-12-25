import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import type { PackageItem } from "@/data/content";
import Link from "./Link";

type Props = PackageItem & { href: string; height: number | Record<string, number>; sizes: string; eager?: boolean };

/** Photo with a badge and title; hovering tints it teal and slides the copy in. */
export default function ImageBadgeCard({ image, badge, title, text, href, height, sizes, eager }: Props) {
  return (
    <Box
      component={Link}
      href={href}
      sx={{
        position: "relative", display: "block", height, borderRadius: "5px", overflow: "hidden", color: "#fff",
        "&::after": { content: '""', position: "absolute", inset: 0, background: "linear-gradient(transparent 55%, rgba(27,63,63,.35))" },
        "& .tint": { position: "absolute", inset: 0, bgcolor: "primary.main", opacity: 0, transition: "opacity .5s", zIndex: 1 },
        "& .copy": { position: "absolute", zIndex: 2, left: { xs: 25, sm: 48 }, right: 25, bottom: 0, transform: "translateY(-68px)", transition: "transform .5s cubic-bezier(.2,.8,.2,1)" },
        "& .more": { position: "absolute", top: "100%", opacity: 0, transition: "opacity .4s", pt: "22px" },
        "&:hover .tint, &:focus-visible .tint": { opacity: 0.78 },
        "&:hover .copy, &:focus-visible .copy": { transform: "translateY(-135px)" },
        "&:hover .more, &:focus-visible .more": { opacity: 1 },
      }}
    >
      <Image src={image} alt="" fill sizes={sizes} placeholder="blur" style={{ objectFit: "cover" }} {...(eager && { loading: "eager", fetchPriority: "high" })} />
      <span className="tint" />
      <div className="copy">
        <Box component="span" sx={{ display: "inline-block", bgcolor: "secondary.main", px: "12px", py: "6px", borderRadius: "3px", typography: "button", fontSize: { xs: 10, sm: 11 }, lineHeight: "14px" }}>{badge}</Box>
        <Typography variant="h3" sx={{ mt: "20px", fontSize: { xs: 19, sm: 21 } }}>{title}</Typography>
        <div className="more">
          <Typography sx={{ mb: "14px" }}>{text}</Typography>
          <Typography component="span" variant="button">Learn more</Typography>
        </div>
      </div>
    </Box>
  );
}
