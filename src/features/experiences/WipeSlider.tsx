"use client";

import { useRef } from "react";
import Box from "@mui/material/Box";
import Image from "next/image";
import { aerial, beach, surfer } from "@/assets/images";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const half = { position: "absolute", insetBlock: 0, width: "50%", overflow: "hidden" } as const;

/** Two half-screen photos that are wiped over by one panorama, and back. */
export default function WipeSlider() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const wipe = { duration: 1.3, ease: "power3.inOut", stagger: 0.15 };
        gsap.from("[data-first]", { clipPath: "inset(0 100% 0 0)", ...wipe, delay: 0.2 });
        gsap
          .timeline({ repeat: -1, scrollTrigger: { trigger: ref.current, toggleActions: "play pause resume pause" } })
          .fromTo("[data-second]", { clipPath: "inset(0 0% 0 100%)" }, { clipPath: "inset(0 0% 0 0%)", ...wipe }, 4)
          .to("[data-second]", { clipPath: "inset(0 100% 0 0%)", ...wipe }, "+=3");
      });
    },
    { scope: ref },
  );

  return (
    <Box ref={ref} sx={{ position: "relative", height: 1, overflow: "hidden" }}>
      <Box data-first sx={{ ...half, left: 0 }}><Image src={surfer} alt="Surfer with a board looking out over the bay" fill sizes="50vw" loading="eager" fetchPriority="high" style={{ objectFit: "cover" }} /></Box>
      <Box data-first sx={{ ...half, right: 0 }}><Image src={beach} alt="Weligama Beach seen through the trees" fill sizes="50vw" loading="eager" style={{ objectFit: "cover" }} /></Box>
      {["left", "right"].map((side) => (
        <Box key={side} data-second aria-hidden sx={{ ...half, [side]: 0, clipPath: "inset(0 0 0 100%)" }}>
          <Box sx={{ position: "absolute", insetBlock: 0, [side]: 0, width: "200%" }}><Image src={aerial} alt="" fill sizes="100vw" style={{ objectFit: "cover" }} /></Box>
        </Box>
      ))}
    </Box>
  );
}
