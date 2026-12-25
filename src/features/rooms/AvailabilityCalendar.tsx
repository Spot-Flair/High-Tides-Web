"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Calendar from "@/components/ui/Calendar";
import type { ISODate } from "@/lib/dates";

const swatch = { width: 28, height: 28, bgcolor: "#fff", border: "1px solid #ece5db", borderRadius: "2px" };
const legend = [
  { label: "Your Selection", sx: { ...swatch, bgcolor: "secondary.main" } },
  { label: "Open to request", sx: swatch },
  { label: "Past date", sx: { ...swatch, background: "linear-gradient(to top right, #fff calc(50% - .5px), #dcb591 50%, #fff calc(50% + .5px))" } },
];

export default function AvailabilityCalendar() {
  const [range, setRange] = useState<ISODate[]>([]);
  const select = (day: ISODate) => setRange(range.length === 1 && day > range[0] ? [range[0], day] : [day]);
  return (
    <Box sx={{ display: "flex", flexDirection: { xs: "column-reverse", sm: "row" }, gap: { xs: "30px", sm: "28px" } }}>
      <Calendar variant="strike" selected={range} onSelect={select} />
      <Box component="ul" sx={{ display: "grid", gap: "17px", alignContent: "start" }}>
        {legend.map((item) => <Box component="li" key={item.label} sx={{ display: "flex", alignItems: "center", gap: "23px" }}><Box component="span" sx={item.sx} />{item.label}</Box>)}
      </Box>
    </Box>
  );
}
