"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Typography from "@mui/material/Typography";
import { surfTabs } from "@/data/surf";

export default function SurfTabs() {
  const [tab, setTab] = useState(0);
  return (
    <>
      <Tabs value={tab} onChange={(_, value: number) => setTab(value)} aria-label="About your stay" slotProps={{ indicator: { sx: { display: "none" } } }} sx={{ minHeight: 40 }}>
        {surfTabs.map((item, i) => <Tab key={item.label} disableRipple id={`surf-tab-${i}`} aria-controls="surf-panel" label={item.label} sx={{ minWidth: 0, minHeight: 40, p: 0, mr: "30px", typography: "button", color: "text.primary", "&.Mui-selected": { color: "secondary.main" } }} />)}
      </Tabs>
      <Box role="tabpanel" id="surf-panel" aria-labelledby={`surf-tab-${tab}`} sx={{ mt: "20px", display: "grid", gap: "22px" }}>
        {surfTabs[tab].text.map((text) => <Typography key={text}>{text}</Typography>)}
      </Box>
    </>
  );
}
