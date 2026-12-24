"use client";

import Box from "@mui/material/Box";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { town } from "@/assets/images";
import Icon from "@/components/ui/Icon";
import PageContainer from "@/components/ui/PageContainer";
import { site, telHref } from "@/data/site";
import StayCard from "./StayCard";

export default function BookingDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog fullScreen open={open} onClose={onClose} transitionDuration={500} aria-label="Book a room">
      <Box sx={{ position: "relative", minHeight: "100%", bgcolor: "background.default", display: "grid", alignItems: "center", py: { xs: "90px", md: "60px" } }}>
        <Box sx={{ position: "absolute", inset: 0, overflow: "hidden", maskImage: "linear-gradient(#000 60%, transparent 92%)" }}>
          <Image src={town} alt="" fill sizes="100vw" placeholder="blur" style={{ objectFit: "cover", objectPosition: "right top" }} />
        </Box>
        <IconButton onClick={onClose} aria-label="Close" sx={{ position: "absolute", top: 27, right: { xs: 14, md: 30 }, zIndex: 1, color: "primary.main" }}><Icon name="close" size={16} strokeWidth={2} /></IconButton>
        <PageContainer sx={{ position: "relative", display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 545px" }, alignItems: "center", gap: "40px" }}>
          <Box sx={{ fontSize: 22, lineHeight: "26px" }}>
            <Typography variant="h3" color="textSecondary">Call us</Typography>
            <Box component="a" href={telHref(site.dialog.phone)}>{site.dialog.phone}</Box>
            <Typography variant="h3" color="textSecondary" sx={{ mt: { xs: "35px", md: "80px" } }}>Find us</Typography>
            {site.dialog.address.map((line) => <div key={line}>{line}</div>)}
            <ContactCircles />
            <Typography sx={{ mt: "15px", maxWidth: 490, fontSize: 11, lineHeight: "16px", fontStyle: "italic" }}>
              Prefer to reach out online? Fill out the form below, and a member of our team will get back to you as soon as possible.
            </Typography>
          </Box>
          <Box sx={{ bgcolor: "rgba(255,255,255,.75)", backdropFilter: "blur(20px)", borderRadius: "5px" }}>
            <StayCard onSubmit={onClose} />
          </Box>
        </PageContainer>
      </Box>
    </Dialog>
  );
}

export function ContactCircles() {
  return (
    <Box sx={{ display: "flex", gap: "19px", mt: "26px" }}>
      {([["facebookSolid", site.social.facebook, "Facebook"], ["x", site.social.x, "X"]] as const).map(([name, href, label]) => (
        <Box key={name} component="a" href={href} target="_blank" rel="noopener noreferrer" aria-label={label} sx={{ display: "grid", placeItems: "center", width: 53, height: 53, borderRadius: "50%", bgcolor: "rgba(255,255,255,.55)", transition: "color .3s", "&:hover": { color: "secondary.main" } }}>
          <Icon name={name} size={17} />
        </Box>
      ))}
    </Box>
  );
}
