"use client";

import { useRef } from "react";
import Box from "@mui/material/Box";
import Image, { type StaticImageData } from "next/image";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const frames = [
  { width: { xs: "88%", sm: 200, md: 230 }, aspectRatio: { xs: "340/400", sm: "230/266" }, left: { xs: "5%", sm: "4%", md: 87 }, top: 0, angle: -3 },
  { width: { xs: "80%", sm: 215, md: 252 }, aspectRatio: { xs: "310/370", sm: "252/287" }, left: { xs: "14%", sm: "32%", md: 221 }, top: { xs: 0, sm: 150, md: 160 }, angle: 7 },
];

/** Two tilted prints that swing into place while a sky-blue cover lifts off. */
export default function PhotoStack({ photos }: { photos: { image: StaticImageData; alt: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-photo]").forEach((photo, i) => {
          gsap
            .timeline({ delay: i * 0.15, scrollTrigger: { trigger: photo, start: "top 90%", once: true } })
            .from(photo, { rotation: 30, y: 60, duration: 1.4, ease: "power3.out" })
            .fromTo(photo.querySelector("[data-cover]"), { scaleY: 1 }, { scaleY: 0, duration: 0.9, ease: "power3.inOut" }, 0.45);
        });
      });
    },
    { scope: ref },
  );

  return (
    <Box ref={ref} sx={{ position: "relative", display: { xs: "grid", sm: "block" }, gap: "40px", mt: { md: "-23px" }, height: { sm: 460 } }}>
      {photos.map(({ image, alt }, i) => {
        const { angle, ...frame } = frames[i];
        return (
          <Box key={alt} data-photo sx={{ position: { xs: "relative", sm: "absolute" }, ...frame, transform: `rotate(${angle}deg)`, boxSizing: { md: "content-box" }, border: "6px solid #fff", bgcolor: "sky.main", overflow: "hidden" }}>
            <Image src={image} alt={alt} fill sizes="(max-width: 767px) 88vw, 252px" placeholder="blur" style={{ objectFit: "cover" }} />
            <Box data-cover sx={{ position: "absolute", inset: 0, bgcolor: "sky.main", transform: "scaleY(0)", transformOrigin: "top" }} />
          </Box>
        );
      })}
    </Box>
  );
}
