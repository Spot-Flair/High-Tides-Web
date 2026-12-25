"use client";

import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import Icon from "@/components/ui/Icon";
import { DateField, GuestsField } from "@/features/booking/fields";
import { useStay } from "@/features/booking/useStay";
import { formatPrice, type Room } from "@/data/rooms";
import { nightsBetween } from "@/lib/dates";

const included = ["Parking", "Wi-Fi", "Tea & coffee", "Room cleaning"];

const Dot = () => (
  <Box component="span" sx={{ display: "grid", placeItems: "center", width: 22, height: 22, borderRadius: "50%", bgcolor: "secondary.main", color: "#fff" }}><Icon name="check" size={12} strokeWidth={2.5} /></Box>
);

export default function RoomBookingCard({ room }: { room: Room }) {
  const { stay, update, goToBooking } = useStay();

  // Shows the price of one night until both dates are chosen.
  const nights = stay.checkIn && stay.checkOut ? nightsBetween(stay.checkIn, stay.checkOut) : 1;
  const total = nights * room.price;

  return (
    <Box component="form" onSubmit={(event) => { event.preventDefault(); goToBooking(room.slug); }} sx={{ bgcolor: "#fff", borderRadius: "5px", boxShadow: "0 25px 60px rgba(27,63,63,.1)", p: { xs: "28px 9px 26px", sm: "32px 20px", md: "47px 41px" } }}>
      <Typography variant="h4" component="p">{formatPrice(room.price)} / night</Typography>
      <Typography variant="h3" component="h2" sx={{ mt: "22px", mb: "24px" }}>Book this room</Typography>
      <DateField layout="row" label="Check in" value={stay.checkIn} onChange={(checkIn) => update({ checkIn })} />
      <DateField layout="row" label="Check out" value={stay.checkOut} min={stay.checkIn} onChange={(checkOut) => update({ checkOut })} />
      <GuestsField layout="row" adults={stay.adults} onChange={update} />
      <Box component="ul" sx={{ mt: "14px", pt: "14px", borderTop: "1px solid", borderColor: "divider" }}>
        {included.map((label) => (
          <Box component="li" key={label} sx={{ display: "flex", alignItems: "center", gap: "9px", height: 38 }}>
            <Dot />
            <Box component="span" sx={{ flex: 1 }}>{label}</Box>
            Free
          </Box>
        ))}
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: "24px", mb: "20px", typography: "h4" }}><span>Total before taxes</span><output>{formatPrice(total)}</output></Box>
      <ButtonBase type="submit" sx={{ width: 1, height: 50, borderRadius: 25, bgcolor: "primary.main", color: "#fff", typography: "button", transition: "background-color .3s", "&:hover": { bgcolor: "secondary.main" } }}>Book now</ButtonBase>
    </Box>
  );
}
