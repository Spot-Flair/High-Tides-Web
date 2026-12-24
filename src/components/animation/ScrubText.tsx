"use client";

import { useRef } from "react";
import Typography, { type TypographyProps } from "@mui/material/Typography";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

/** Heading whose letters fill in as the visitor scrolls. */
export default function ScrubText(props: TypographyProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create(ref.current!, { type: "words,chars" });
        gsap.from(split.chars, {
          opacity: 0.1, stagger: 0.05, ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 88%", end: "top 45%", scrub: 0.5 },
        });
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return <Typography ref={ref} variant="intro" color="textSecondary" align="center" {...props} />;
}
