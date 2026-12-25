"use client";

import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import { DateField, StepperRow } from "./fields";
import { MAX_ROOMS, useStay } from "./useStay";

/** Stacked search form: used in the booking dialog and in the phone hero. */
export default function StayCard({ rowHeight = 97, onSubmit }: { rowHeight?: number; onSubmit?: () => void }) {
  const { stay, update, goToBooking } = useStay();
  const row = { minHeight: rowHeight, display: "grid", alignItems: "center", borderBottom: "1px solid rgba(27,63,63,.06)" };
  return (
    <Box component="form" onSubmit={(event) => { event.preventDefault(); goToBooking(); onSubmit?.(); }} sx={{ px: "30px" }}>
      <Box sx={row}><DateField label="Check in" value={stay.checkIn} onChange={(checkIn) => update({ checkIn })} /></Box>
      <Box sx={row}><DateField label="Check out" value={stay.checkOut} min={stay.checkIn} onChange={(checkOut) => update({ checkOut })} /></Box>
      <Box sx={row}><StepperRow label="Adult" icon="guest" value={stay.adults} min={1} max={12} onChange={(adults) => update({ adults })} /></Box>
      <Box sx={row}><StepperRow label="Room" icon="bedFrame" value={stay.rooms} min={Math.ceil(stay.adults / 2)} max={MAX_ROOMS} onChange={(rooms) => update({ rooms })} /></Box>
      <ButtonBase type="submit" sx={{ width: 1, height: rowHeight, typography: "button", transition: "color .3s", "&:hover": { color: "secondary.main" } }}>Book now</ButtonBase>
    </Box>
  );
}
