"use client";

import { useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Icon from "@/components/ui/Icon";
import { experienceItems } from "@/data/content";

export default function ExperienceAccordion() {
  const [open, setOpen] = useState<number | false>(0);
  return experienceItems.map((item, i) => (
    <Accordion key={item.title} square disableGutters elevation={0} expanded={open === i} onChange={(_, expanded) => setOpen(expanded && i)} sx={{ bgcolor: "transparent", borderBottom: "1px solid", borderColor: "divider", "&::before": { display: "none" } }}>
      <AccordionSummary id={`experience-${i}`} aria-controls={`experience-${i}-content`} expandIcon={<Icon name={open === i ? "minus" : "plus"} size={18} strokeWidth={2} />} sx={{ px: 0, minHeight: 63, typography: "h3", fontSize: 15, color: "text.secondary", "& .MuiAccordionSummary-expandIconWrapper": { color: "inherit", transform: "none !important" } }}>{item.title}</AccordionSummary>
      <AccordionDetails sx={{ px: 0, pt: 0, mt: "-10px", pb: "38px", maxWidth: 440 }}>{item.text}</AccordionDetails>
    </Accordion>
  ));
}
