"use client";

import { useRef } from "react";
import Box, { type BoxProps } from "@mui/material/Box";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";
import { splashDelay } from "@/lib/splash";

/** Entrance timeline for the server-rendered hero markup. */
export default function HeroMotion(props: BoxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create("[data-hero=title]", { type: "lines,words,chars" });
        gsap
          .timeline({ delay: splashDelay(), defaults: { ease: "power3.out" } })
          .from("[data-hero=badge]", { scale: 0, duration: 1 }, 0.3)
          .from("[data-hero=social]", { autoAlpha: 0, y: 20, duration: 0.8 }, 0.3)
          .from(split.chars, { autoAlpha: 0, x: -20, skewX: 12, duration: 0.7, stagger: 0.025 }, 0.4)
          .from("[data-hero=stroke]", { clipPath: "inset(0 100% 0 0)", duration: 0.8, ease: "power2.inOut" }, 1.1)
          .from("[data-hero=text]", { autoAlpha: 0, y: 25, duration: 0.8 }, 1)
          .from("[data-hero=booking]", { autoAlpha: 0, rotationX: -50, y: 40, rotationZ: 1, transformPerspective: 900, duration: 1.1 }, 0.9);
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return <Box ref={ref} {...props} />;
}
