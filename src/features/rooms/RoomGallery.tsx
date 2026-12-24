"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Image, { type StaticImageData } from "next/image";
import Icon from "@/components/ui/Icon";

type Props = {
  images: StaticImageData[];
  label: string;
  height: number | string | Record<string, number | string>;
  sizes: string;
  radius?: number;
  eager?: boolean;
  /** Arrow diameter. */
  arrow?: number;
  /** Only show controls while the enclosing card is hovered or focused. */
  quiet?: boolean;
  dots?: boolean;
  /** CSS object-position of the photos. */
  focus?: string;
};

/** Sliding photo viewer with arrows and optional dots. */
export default function RoomGallery({ images, label, height, sizes, radius = 5, eager, arrow = 40, quiet, dots, focus }: Props) {
  const [index, setIndex] = useState(0);
  const step = (delta: number) => setIndex((index + delta + images.length) % images.length);
  const button = { position: "absolute", top: "50%", translate: "0 -50%", width: arrow, height: arrow, borderRadius: "50%", bgcolor: "#fff", color: "primary.main", transition: "opacity .3s, color .3s", "&:hover": { color: "secondary.main" } } as const;
  const hidden = quiet ? { opacity: { md: 0 }, "[data-card]:hover &, [data-card]:focus-within &": { opacity: 1 } } : {};

  return (
    <Box role="group" aria-roledescription="carousel" aria-label={`${label} photos`} sx={{ position: "relative", height, borderRadius: `${radius}px`, overflow: "hidden" }}>
      <Box sx={{ display: "flex", height: 1, transform: `translateX(-${index * 100}%)`, transition: "transform .7s cubic-bezier(.2,.8,.2,1)" }}>
        {images.map((image, i) => (
          <Box key={i} aria-hidden={i !== index || undefined} sx={{ position: "relative", flex: "0 0 100%" }}>
            <Image src={image} alt={`${label}, photo ${i + 1} of ${images.length}`} fill sizes={sizes} placeholder="blur" style={{ objectFit: "cover", objectPosition: focus }} {...(eager && i === 0 && { loading: "eager" as const, fetchPriority: "high" as const })} />
          </Box>
        ))}
      </Box>
      <ButtonBase aria-label="Previous photo" onClick={(event) => { event.stopPropagation(); step(-1); }} sx={{ ...button, ...hidden, left: "3.5%" }}><Icon name="chevronLeft" size={16} strokeWidth={2} /></ButtonBase>
      <ButtonBase aria-label="Next photo" onClick={(event) => { event.stopPropagation(); step(1); }} sx={{ ...button, ...hidden, right: "3.5%" }}><Icon name="chevronRight" size={16} strokeWidth={2} /></ButtonBase>
      {dots && (
        <Box aria-hidden sx={{ position: "absolute", bottom: 14, insetInline: 0, display: "flex", justifyContent: "center", gap: "6px", ...hidden }}>
          {images.map((_, i) => <Box key={i} component="span" sx={{ height: 6, width: i === index ? 15 : 6, borderRadius: 3, bgcolor: "#fff", opacity: i === index ? 1 : 0.5, transition: "width .3s, opacity .3s" }} />)}
        </Box>
      )}
    </Box>
  );
}
