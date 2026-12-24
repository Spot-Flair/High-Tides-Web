"use client";

import { Children, useRef, useState } from "react";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = {
  label: string;
  children: React.ReactNode;
  /** CSS width of a slide per breakpoint. */
  slideWidth: Record<string, string>;
  gap?: number;
  /** Slides that advance together from tablet up. Phones always move one. */
  perPage?: number;
  /** Seconds between automatic moves. */
  autoplay?: number;
  dotColor?: string;
  showDotsOnDesktop?: boolean;
  dotsTop?: number;
};

/** Endless, draggable carousel. Slides are positioned with transforms only. */
export default function LoopCarousel({ label, children, slideWidth, gap = 32, perPage = 1, autoplay, dotColor = "#000", showDotsOnDesktop = true, dotsTop = 60 }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const goTo = useRef<(index: number) => void>(() => {});
  const [index, setIndex] = useState(0);
  const slides = Children.toArray(children);
  const total = slides.length;

  useGSAP(
    (_, contextSafe) => {
      const viewport = root.current!;
      const items = gsap.utils.toArray<HTMLElement>("[data-slide]", viewport);
      const count = items.length;
      const wrap = gsap.utils.wrap(-Math.floor((count - perPage) / 2), count - Math.floor((count - perPage) / 2));
      const state = { position: 0 };
      let step = 1;

      const render = () => items.forEach((item, i) => gsap.set(item, { x: (wrap(i - state.position) - i) * step }));
      const measure = () => {
        step = items[0].offsetWidth + gap;
        render();
      };
      const pageSize = () => (window.innerWidth < 768 ? 1 : perPage);
      const move = contextSafe!((target: number) => {
        gsap.to(state, { position: target, duration: 0.8, ease: "power3.out", overwrite: true, onUpdate: render });
        setIndex(gsap.utils.wrap(0, total, target));
      });
      goTo.current = (next) => {
        const current = Math.round(state.position);
        move(current + next - gsap.utils.wrap(0, total, current));
      };

      const observer = new ResizeObserver(measure);
      observer.observe(items[0]);

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let hovered = false;
      const timer = autoplay && !reduced ? window.setInterval(() => !hovered && !drag && !document.hidden && move(Math.round(state.position) + 1), autoplay * 1000) : 0;

      let drag: { x: number; from: number; moved: boolean } | null = null;
      const down = (event: PointerEvent) => {
        if (event.button) return;
        gsap.killTweensOf(state);
        drag = { x: event.clientX, from: state.position, moved: false };
      };
      const onMove = (event: PointerEvent) => {
        if (!drag) return;
        const delta = event.clientX - drag.x;
        if (!drag.moved && Math.abs(delta) > 6) {
          drag.moved = true;
          viewport.setPointerCapture(event.pointerId);
        }
        if (drag.moved) {
          state.position = drag.from - delta / step;
          render();
        }
      };
      const up = () => {
        if (!drag) return;
        const { from, moved } = drag;
        drag = null;
        const travelled = state.position - from;
        const size = pageSize();
        move(moved ? Math.round(from) + (Math.abs(travelled) > 0.12 ? Math.sign(travelled) * Math.max(size, Math.round(Math.abs(travelled) / size) * size) : 0) : Math.round(from));
        if (moved) viewport.addEventListener("click", (event) => { event.preventDefault(); event.stopPropagation(); }, { capture: true, once: true });
      };
      const enter = () => { hovered = true; };
      const leave = () => { hovered = false; };
      const preventNativeDrag = (event: Event) => event.preventDefault();

      viewport.addEventListener("pointerdown", down);
      viewport.addEventListener("pointermove", onMove);
      viewport.addEventListener("pointerup", up);
      viewport.addEventListener("pointercancel", up);
      viewport.addEventListener("pointerenter", enter);
      viewport.addEventListener("pointerleave", leave);
      viewport.addEventListener("focusin", enter);
      viewport.addEventListener("focusout", leave);
      viewport.addEventListener("dragstart", preventNativeDrag);

      return () => {
        observer.disconnect();
        window.clearInterval(timer);
        viewport.removeEventListener("pointerdown", down);
        viewport.removeEventListener("pointermove", onMove);
        viewport.removeEventListener("pointerup", up);
        viewport.removeEventListener("pointercancel", up);
        viewport.removeEventListener("pointerenter", enter);
        viewport.removeEventListener("pointerleave", leave);
        viewport.removeEventListener("focusin", enter);
        viewport.removeEventListener("focusout", leave);
        viewport.removeEventListener("dragstart", preventNativeDrag);
      };
    },
    { scope: root, dependencies: [gap, perPage, autoplay, total] },
  );

  const dots = (size: number, display: object) => (
    <Box sx={{ display, justifyContent: "center", gap: "4px", mt: `${dotsTop - 12}px` }}>
      {Array.from({ length: Math.ceil(total / size) }, (_, page) => {
        const active = Math.floor(index / size) === page;
        return (
          <ButtonBase key={page} aria-label={`Show ${label} ${page + 1}`} aria-current={active || undefined} onClick={() => goTo.current(page * size)} sx={{ height: 24, px: "5px" }}>
            <Box component="span" sx={{ height: 5, width: active ? 15 : 5, borderRadius: 3, bgcolor: dotColor, opacity: active ? 1 : 0.25, transition: "width .3s, opacity .3s" }} />
          </ButtonBase>
        );
      })}
    </Box>
  );

  return (
    <Box role="region" aria-roledescription="carousel" aria-label={label}>
      <Box ref={root} sx={{ display: "flex", gap: `${gap}px`, touchAction: "pan-y", cursor: "grab", userSelect: "none", "&:active": { cursor: "grabbing" } }}>
        {[...slides, ...slides].map((slide, i) => (
          <Box key={i} data-slide aria-hidden={i >= total || undefined} inert={i >= total} sx={{ flex: "0 0 auto", width: slideWidth, willChange: "transform" }}>
            {slide}
          </Box>
        ))}
      </Box>
      {dots(1, { xs: "flex", sm: perPage === 1 && showDotsOnDesktop ? "flex" : "none" })}
      {perPage > 1 && showDotsOnDesktop && dots(perPage, { xs: "none", sm: "flex" })}
    </Box>
  );
}
