"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

type Tab = { id: string; label: string };

/** Anchor bar that sticks under the header and tracks the visible section. */
export default function SectionTabs({ tabs, gap = 55 }: { tabs: readonly Tab[]; gap?: number }) {
  const [active, setActive] = useState(tabs[0].id);

  useGSAP(() => {
    tabs.forEach(({ id }, i) => {
      const section = document.getElementById(id);
      if (!section) return;
      ScrollTrigger.create({ trigger: section, start: "top 40%", onEnter: () => setActive(id), onLeaveBack: () => setActive(tabs[Math.max(i - 1, 0)].id) });
    });
  }, [tabs]);

  return (
    <Box component="nav" aria-label="On this page" sx={{ position: "sticky", top: { xs: 64, md: 69 }, zIndex: 20, width: { xs: 1, md: 1090 }, mx: "auto", bgcolor: "background.default", minHeight: 34 }}>
      <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: { xs: "44px", md: `${gap}px` } }}>
        {tabs.map(({ id, label }) => (
          <Box
            key={id}
            component="a"
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            sx={{ display: "grid", alignItems: "center", height: 34, px: "6px", typography: "button", fontSize: 11, letterSpacing: ".06em", color: active === id ? "primary.main" : "text.disabled", transition: "color .3s", "&:hover": { color: "primary.main" } }}
          >
            {label}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
