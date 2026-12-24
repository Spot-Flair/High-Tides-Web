"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Checkbox from "@mui/material/Checkbox";
import Typography from "@mui/material/Typography";
import Icon from "@/components/ui/Icon";
import { DateField, GuestsField } from "@/features/booking/fields";
import { useStay } from "@/features/booking/useStay";
import { formatPrice, type Room } from "@/data/rooms";
import { nightsBetween } from "@/lib/dates";

const extras = [
  { id: "parking", label: "Parking", price: 0, unit: "" },
  { id: "breakfast", label: "Breakfast", price: 8, unit: "" },
  { id: "massage", label: "Massage", price: 18, unit: "/person" },
  { id: "cleaning", label: "Room Cleaning", price: 8, unit: "/day" },
] as const;

const Dot = ({ checked = false }: { checked?: boolean }) => (
  <Box component="span" sx={{ display: "grid", placeItems: "center", width: 22, height: 22, borderRadius: "50%", border: "1px solid", borderColor: checked ? "secondary.main" : "#f7ddd3", bgcolor: checked ? "secondary.main" : "transparent", color: "#fff" }}>{checked && <Icon name="check" size={12} strokeWidth={2.5} />}</Box>
);

export default function RoomBookingCard({ room }: { room: Room }) {
  const { stay, update, goToBooking } = useStay();
  const [chosen, setChosen] = useState<string[]>([]);

  // Shows the price of one night until both dates are chosen.
  const nights = stay.checkIn && stay.checkOut ? nightsBetween(stay.checkIn, stay.checkOut) : 1;
  const guests = stay.adults + stay.kids;
  const extrasTotal = extras.reduce((sum, extra) => {
    if (!chosen.includes(extra.id)) return sum;
    return sum + extra.price * (extra.unit === "/person" ? guests : extra.unit === "/day" ? nights : 1);
  }, 0);
  const total = nights * room.price + extrasTotal;

  return (
    <Box component="form" onSubmit={(event) => { event.preventDefault(); goToBooking(room.slug); }} sx={{ bgcolor: "#fff", borderRadius: "5px", boxShadow: "0 25px 60px rgba(4,42,81,.1)", p: { xs: "28px 9px 26px", sm: "32px 20px", md: "47px 41px" } }}>
      <Typography variant="h4" component="p">{formatPrice(room.price)} / night</Typography>
      <Typography variant="h3" component="h2" sx={{ mt: "22px", mb: "24px" }}>Book this room</Typography>
      <DateField layout="row" label="Check in" value={stay.checkIn} onChange={(checkIn) => update({ checkIn })} />
      <DateField layout="row" label="Check out" value={stay.checkOut} min={stay.checkIn} onChange={(checkOut) => update({ checkOut })} />
      <GuestsField layout="row" adults={stay.adults} kids={stay.kids} onChange={update} />
      <Box component="ul" sx={{ mt: "14px", pt: "14px", borderTop: "1px solid", borderColor: "divider" }}>
        {extras.map((extra) => (
          <li key={extra.id}>
            <Box component="label" sx={{ display: "flex", alignItems: "center", height: 38, cursor: "pointer" }}>
              <Checkbox icon={<Dot />} checkedIcon={<Dot checked />} checked={chosen.includes(extra.id)} onChange={(event) => setChosen(event.target.checked ? [...chosen, extra.id] : chosen.filter((id) => id !== extra.id))} sx={{ ml: "-9px" }} />
              <Box component="span" sx={{ flex: 1 }}>{extra.label}</Box>
              {formatPrice(extra.price)}{extra.unit}
            </Box>
          </li>
        ))}
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: "24px", mb: "20px", typography: "h4" }}><span>Total cost</span><output>{formatPrice(total)}</output></Box>
      <ButtonBase type="submit" sx={{ width: 1, height: 50, borderRadius: 25, bgcolor: "primary.main", color: "#fff", typography: "button", transition: "background-color .3s", "&:hover": { bgcolor: "secondary.main" } }}>Book now</ButtonBase>
    </Box>
  );
}
