"use client";

import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Icon from "./Icon";

type Props = { label: string; value: number; min?: number; max?: number; onChange: (value: number) => void };

export default function Stepper({ label, value, min = 0, max = 9, onChange }: Props) {
  const button = { p: "9px", borderRadius: "50%", "&.Mui-disabled": { opacity: 0.35 } };
  return (
    <Box role="group" aria-label={label} sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
      <ButtonBase sx={button} aria-label={`Fewer: ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}><Icon name="minus" size={16} strokeWidth={2} /></ButtonBase>
      <Box component="span" aria-live="polite" sx={{ minWidth: 16, textAlign: "center", fontWeight: 700, fontSize: 14 }}>{value}</Box>
      <ButtonBase sx={button} aria-label={`More: ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}><Icon name="plus" size={16} strokeWidth={2} /></ButtonBase>
    </Box>
  );
}
