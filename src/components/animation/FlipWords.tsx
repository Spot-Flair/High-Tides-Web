"use client";

import { useRef } from "react";
import Box from "@mui/material/Box";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Cycles through words with a 3D flip. The first word is the static fallback. */
export default function FlipWords({ words }: { words: readonly string[] }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-word]", ref.current);
        gsap.set(items.slice(1), { autoAlpha: 0 });
        const timeline = gsap.timeline({ repeat: -1 });
        items.forEach((item, i) => {
          const next = items[(i + 1) % items.length];
          timeline
            .to(item, { rotationX: 90, yPercent: -50, autoAlpha: 0, duration: 0.6, ease: "power2.in" }, `+=${i === 0 ? 2 : 1.8}`)
            .fromTo(next, { rotationX: -90, yPercent: 50, autoAlpha: 0 }, { rotationX: 0, yPercent: 0, autoAlpha: 1, duration: 0.6, ease: "power2.out" }, "<.35");
        });
      });
    },
    { scope: ref },
  );

  return (
    <Box component="span" ref={ref} sx={{ display: "grid", perspective: 600, justifyItems: "start" }}>
      {words.map((word, i) => (
        <Box component="span" key={word} data-word aria-hidden={i > 0 || undefined} sx={{ gridArea: "1 / 1", visibility: i ? "hidden" : undefined }}>
          {word}
        </Box>
      ))}
    </Box>
  );
}
