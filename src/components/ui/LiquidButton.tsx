"use client";

import ButtonBase, { type ButtonBaseProps } from "@mui/material/ButtonBase";
import Icon from "./Icon";
import Link from "./Link";

type Props = {
  children: string;
  /** Fill of the button shape. */
  tone?: string;
  scale?: number;
  href?: string;
} & Pick<ButtonBaseProps, "onClick" | "type">;

const SHAPE =
  "M25 0H124A25 25 0 0 1 141 6.7C147 12 150 16 154 16S159 11 161 8.8A25 25 0 1 1 161 41.2C159 39 158 34 154 34S147 38 141 43.3A25 25 0 0 1 124 50H25A25 25 0 0 1 25 0Z";

/** A pill and a round arrow joined by a "liquid" neck. */
export default function LiquidButton({ children, tone = "#fff", scale = 1, href, onClick, type }: Props) {
  const size = (value: number) => ({ xs: value * scale * 0.9, sm: value * scale });
  return (
    <ButtonBase
      {...(href ? { component: Link, href } : { type: type ?? "button" })}
      onClick={onClick}
      data-reveal
      sx={{
        position: "relative", width: size(205), height: size(50), typography: "button", color: "primary.main", borderRadius: 100, justifyContent: "flex-start",
        transition: "color .3s", "& .arrow": { position: "absolute", display: "grid", left: `${(185 / 205) * 100}%`, ml: "-10px", transition: "transform .3s" },
        "&:hover": { color: "secondary.main" }, "&:hover .arrow": { transform: "translateX(3px)" },
      }}
    >
      <svg width="100%" height="100%" viewBox="0 0 205 50" style={{ position: "absolute", inset: 0 }} aria-hidden>
        <path d={SHAPE} fill={tone} />
      </svg>
      <span style={{ position: "relative", width: `${(142 / 205) * 100}%`, textAlign: "center" }}>{children}</span>
      <span className="arrow">
        <Icon name="chevronRight" size={20} strokeWidth={2} />
      </span>
    </ButtonBase>
  );
}
