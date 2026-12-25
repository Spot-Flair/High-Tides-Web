"use client";

import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import { DateField, GuestsField } from "@/features/booking/fields";
import { useStay } from "@/features/booking/useStay";

/** Horizontal search form under the hero, tablet and up. */
export default function BookingBar() {
  const { stay, update, goToBooking } = useStay();
  return (
    <Box component="form" onSubmit={(event) => { event.preventDefault(); goToBooking(); }} sx={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", bgcolor: "rgba(255,255,255,.78)", color: "primary.main", "& > div": { px: { sm: "16px", md: "30px" } } }}>
      <div><DateField label="Check in" value={stay.checkIn} onChange={(checkIn) => update({ checkIn })} /></div>
      <div><DateField label="Check out" value={stay.checkOut} min={stay.checkIn} onChange={(checkOut) => update({ checkOut })} /></div>
      <div><GuestsField adults={stay.adults} rooms={stay.rooms} onChange={update} /></div>
      <ButtonBase type="submit" sx={{ typography: "button", transition: "color .3s", "&:hover": { color: "secondary.main" } }}>Book now</ButtonBase>
    </Box>
  );
}
