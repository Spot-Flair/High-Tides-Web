"use client";

import { useRef } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { golf } from "@/assets/images";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Pinned scene: the photo shrinks on scroll and uncovers the second headline. */
export default function GolfScene() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ref.current, start: "top top", end: "+=90%", pin: true, scrub: 0.5, anticipatePin: 1 } })
          .fromTo("[data-photo]", { width: "100%", height: "100%" }, { width: () => Math.min(window.innerWidth * 0.86, 1100), height: () => window.innerHeight - 180 })
          .to("[data-front]", { autoAlpha: 0, duration: 0.35 }, 0.1);
      });
    },
    { scope: ref },
  );

  const title = { width: 1, textAlign: "center" } as const;
  return (
    <Box ref={ref} sx={{ position: "relative", height: "100svh", overflow: "hidden", display: "grid", justifyItems: "center", alignItems: "end" }}>
      <Typography variant="display" component="h2" color="textSecondary" sx={{ ...title, position: "absolute", top: { xs: 118, md: 104 } }}>Golf course</Typography>
      <Box data-photo sx={{ position: "relative", overflow: "hidden", width: 1, height: "calc(100% - 180px)", "@media (prefers-reduced-motion: no-preference)": { height: "100%" } }}>
        <Image src={golf} alt="Golfer looking across the course" fill sizes="100vw" placeholder="blur" style={{ objectFit: "cover" }} />
        <Typography data-front variant="display" component="p" sx={{ ...title, position: "absolute", top: "50%", translate: "0 -50%", color: "#fff" }}>World-class</Typography>
      </Box>
    </Box>
  );
}
