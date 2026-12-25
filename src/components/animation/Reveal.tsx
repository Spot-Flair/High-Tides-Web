"use client";

import { useRef } from "react";
import Box, { type BoxProps } from "@mui/material/Box";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { splashDelay } from "@/lib/splash";

type Props = BoxProps & {
  y?: number;
  stagger?: number;
  delay?: number;
  /** Animate the wrapper itself instead of its [data-reveal] descendants. */
  self?: boolean;
};

/** Fades content up as it scrolls into view. */
export default function Reveal({ y = 30, stagger = 0.1, delay = 0, self = false, ...props }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const root = ref.current!;
        const targets = self ? [root] : gsap.utils.toArray<HTMLElement>("[data-reveal]", root);
        if (!targets.length) return;
        // Only content already on screen waits for the splash; the rest animates as soon as it is scrolled to.
        const hold = root.getBoundingClientRect().top < window.innerHeight * 0.85 ? splashDelay() : 0;
        gsap.from(targets, {
          autoAlpha: 0, y, duration: 1, ease: "power3.out", stagger, delay: delay + hold, clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: root, start: "top 85%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return <Box ref={ref} {...props} />;
}
