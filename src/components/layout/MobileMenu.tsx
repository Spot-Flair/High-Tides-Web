"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Collapse from "@mui/material/Collapse";
import Drawer from "@mui/material/Drawer";
import Typography from "@mui/material/Typography";
import Icon from "@/components/ui/Icon";
import Link from "@/components/ui/Link";
import SocialLinks from "@/components/ui/SocialLinks";
import WaveDivider from "@/components/ui/WaveDivider";
import Wordmark from "@/components/ui/Wordmark";
import { navigation, site } from "@/data/site";
import FooterContacts from "./FooterContacts";

const row = { display: "flex", alignItems: "center", justifyContent: "space-between", width: 1, height: 43.5, px: "18px", typography: "button" };

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <Drawer anchor="right" open={open} onClose={onClose} transitionDuration={400} slotProps={{ paper: { "aria-label": "Menu", sx: { width: 1, maxWidth: { xs: "none", sm: 460 }, bgcolor: "primary.main", color: "primary.main" } } }}>
      <Box sx={{ position: "relative", bgcolor: "#fff", pt: "11px", pb: "38px", flexShrink: 0 }}>
        <ButtonBase onClick={onClose} aria-label="Close menu" sx={{ ml: "11px", width: 36, height: 36, borderRadius: "50%", bgcolor: "primary.main", color: "#fff" }}><Icon name="close" size={16} strokeWidth={2} /></ButtonBase>
        <Box component={Link} href="/" onClick={onClose} sx={{ display: "block", width: 122, ml: "18px", mt: "17px", mb: "28px" }}><Wordmark title={`${site.name} home`} /></Box>
        <nav aria-label="Main">
          <ul>
            {navigation.map((item) =>
              item.children ? (
                <li key={item.label}>
                  <ButtonBase aria-expanded={expanded === item.label} onClick={() => setExpanded(expanded === item.label ? null : item.label)} sx={row}>
                    {item.label}
                    <Box component="span" sx={{ transition: "transform .3s", transform: expanded === item.label ? "rotate(180deg)" : "none" }}><Icon name="chevronDown" size={14} strokeWidth={2} /></Box>
                  </ButtonBase>
                  <Collapse in={expanded === item.label}>
                    <Box component="ul" sx={{ pb: "8px" }}>
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Box component={Link} href={child.href} onClick={onClose} sx={{ ...row, height: 27, pl: "26px", fontSize: 11, fontWeight: 600 }}>{child.label}</Box>
                        </li>
                      ))}
                    </Box>
                  </Collapse>
                </li>
              ) : (
                <li key={item.label}><Box component={Link} href={item.href} onClick={onClose} sx={row}>{item.label}</Box></li>
              ),
            )}
          </ul>
        </nav>
        <WaveDivider color="primary.main" />
      </Box>
      <Box sx={{ color: "#fff", textAlign: "center", px: "18px", pt: "112px", pb: "60px", display: "grid", justifyItems: "center" }}>
        <Typography component="p" variant="h2" sx={{ maxWidth: 340 }}>Experience the best of Greece.</Typography>
        <FooterContacts />
        <Box sx={{ mt: "40px" }}><SocialLinks /></Box>
      </Box>
    </Drawer>
  );
}
