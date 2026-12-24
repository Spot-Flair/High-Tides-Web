"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Typography from "@mui/material/Typography";
import { eventDays } from "@/data/event";

export default function DayTabs() {
  const [day, setDay] = useState(0);
  return (
    <>
      <Tabs value={day} onChange={(_, value: number) => setDay(value)} aria-label="Itinerary by day" slotProps={{ indicator: { sx: { display: "none" } } }} sx={{ minHeight: 40 }}>
        {eventDays.map((item, i) => <Tab key={item.label} disableRipple id={`day-${i}`} aria-controls="day-panel" label={item.label} sx={{ minWidth: 0, minHeight: 40, p: 0, mr: "30px", typography: "button", color: "text.primary", "&.Mui-selected": { color: "secondary.main" } }} />)}
      </Tabs>
      <Box role="tabpanel" id="day-panel" aria-labelledby={`day-${day}`} sx={{ mt: "20px", display: "grid", gap: "22px" }}>
        {eventDays[day].itinerary.map((text) => <Typography key={text}>{text}</Typography>)}
      </Box>
    </>
  );
}
