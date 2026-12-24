"use client";

import { useRef } from "react";
import Box from "@mui/material/Box";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const DIGITS = Array.from({ length: 10 }, (_, n) => n);

/** Odometer: every digit rolls up from zero to its value. */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo("[data-digit]", { y: 0, yPercent: 0 }, { y: 0, yPercent: (_, el: HTMLElement) => Number(el.dataset.digit) * -10, duration: 1.8, stagger: 0.15, ease: "power3.inOut", scrollTrigger: { trigger: ref.current, start: "top 90%", once: true } });
      });
    },
    { scope: ref },
  );

  return (
    <Box component="span" ref={ref} role="img" aria-label={value} sx={{ display: "inline-flex", height: "1em", lineHeight: 1, overflow: "hidden" }}>
      {[...value].map((char, i) =>
        /\d/.test(char) ? (
          <Box component="span" key={i} data-digit={char} aria-hidden sx={{ display: "grid", height: "fit-content", transform: `translateY(-${Number(char) * 10}%)` }}>
            {DIGITS.map((n) => <span key={n}>{n}</span>)}
          </Box>
        ) : (
          <span key={i} aria-hidden>{char}</span>
        ),
      )}
    </Box>
  );
}
