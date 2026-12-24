"use client";

import { useRef, useState } from "react";
import Box from "@mui/material/Box";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { services } from "@/data/content";
import { gsap, useGSAP } from "@/lib/gsap";

/** Large links; the hovered one shows its photo, which trails the cursor. */
export default function ServiceLinks() {
  const root = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (min-width: 768px)", () => {
        gsap.set(preview.current, { xPercent: -50, yPercent: -50 });
        const x = gsap.quickTo(preview.current, "x", { duration: 0.7, ease: "power3" });
        const y = gsap.quickTo(preview.current, "y", { duration: 0.7, ease: "power3" });
        const element = root.current!;
        const follow = (event: PointerEvent) => {
          const box = element.getBoundingClientRect();
          x(event.clientX - box.left);
          y(event.clientY - box.top);
        };
        element.addEventListener("pointermove", follow);
        return () => element.removeEventListener("pointermove", follow);
      });
    },
    { scope: root },
  );

  return (
    <Box ref={root} onMouseLeave={() => setActive(-1)} sx={{ position: "relative" }}>
      <Box ref={preview} aria-hidden sx={{ position: "absolute", zIndex: 1, top: 0, left: 0, width: 402, height: 494, borderRadius: "5px", overflow: "hidden", pointerEvents: "none", opacity: active < 0 ? 0 : 1, transition: "opacity .3s", display: { xs: "none", sm: "block" }, "@media (hover: none)": { display: "none" } }}>
        {services.map((service, i) => (
          <Box key={service.label} sx={{ position: "absolute", inset: 0, clipPath: active === i ? "inset(0)" : "inset(100% 0 0)", zIndex: active === i ? 1 : 0, transition: "clip-path .6s cubic-bezier(.6,0,.2,1)" }}>
            <Image src={service.image} alt="" fill sizes="402px" style={{ objectFit: "cover" }} />
          </Box>
        ))}
      </Box>
      <Box component="ul" sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", maxWidth: 900, mx: "auto", fontFamily: "var(--font-script)", fontWeight: 600, fontSize: { xs: 32, md: 45 }, lineHeight: { xs: "50px", md: "79px" } }}>
        {services.map((service, i) => (
          <Box component="li" key={service.label} sx={{ display: "flex", alignItems: "center", position: "relative", zIndex: active === i ? 2 : 0, "&:not(:first-of-type)::before": { content: '"·"', mx: { xs: "18px", md: "50px" }, fontSize: 24 } }}>
            <Box component={Link} href="/packages" onMouseEnter={() => setActive(i)} sx={{ transition: "color .3s", color: { xs: "primary.main", sm: active === i ? "#fff" : "primary.main" } }}>{service.label}</Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
