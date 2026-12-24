"use client";

import { useRef } from "react";
import Box, { type BoxProps } from "@mui/material/Box";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Drifts content by a few pixels while it crosses the viewport. */
export default function Parallax({ fromX = 0, toX = 0, fromY = 0, toY = 0, ...props }: BoxProps & { fromX?: number; toX?: number; fromY?: number; toY?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and (min-width: 1100px)`, () => {
      gsap.fromTo(ref.current, { x: fromX, y: fromY }, { x: toX, y: toY, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.6 } });
    });
  });
  return <Box ref={ref} {...props} />;
}
