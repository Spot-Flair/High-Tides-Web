"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import Icon, { type IconName } from "@/components/ui/Icon";
import Link from "@/components/ui/Link";
import RoomGallery from "@/features/rooms/RoomGallery";
import { bookingRooms, formatPrice, plural, type Room } from "@/data/rooms";
import { site } from "@/data/site";
import { addDays, formatDate, isISODate, useToday } from "@/lib/dates";

const steps = ["Room", "Checkout", "Done"];
const count = (value: string | null, fallback: number) => {
  const n = Number(value);
  return value !== null && Number.isInteger(n) && n >= 0 && n < 10 ? n : fallback;
};

/** Room-selection step. Reads dates, guests and a preselected room from the URL. */
export default function BookingFlow() {
  const params = useSearchParams();
  const today = useToday();
  const [selected, setSelected] = useState(() => bookingRooms.find((room) => room.slug === params.get("room"))?.slug ?? null);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [ascending, setAscending] = useState<boolean | null>(null);
  const [needsRoom, setNeedsRoom] = useState(false);

  const inParam = params.get("in");
  const outParam = params.get("out");
  const checkIn = isISODate(inParam) ? inParam : today;
  const checkOut = checkIn && (isISODate(outParam) && outParam > checkIn ? outParam : addDays(checkIn, 3));
  const guests = Math.max(1, count(params.get("adults"), 1) + count(params.get("children"), 0));

  const rooms = ascending === null ? bookingRooms : [...bookingRooms].sort((a, b) => (ascending ? a.price - b.price : b.price - a.price));
  const room = bookingRooms.find((item) => item.slug === selected);
  const dates = checkIn && checkOut ? `${formatDate(checkIn, "long")}, ${formatDate(checkOut, "long")}` : "\u00a0";

  // Online checkout does not exist yet, so the request is handed over by email.
  const request = room && checkIn && checkOut
    ? `mailto:${site.contact.email}?subject=${encodeURIComponent(`Booking request: ${room.name}`)}&body=${encodeURIComponent(`Room: ${room.name} (${formatPrice(room.price)} per night)\nCheck in: ${formatDate(checkIn, "long")}\nCheck out: ${formatDate(checkOut, "long")}\nGuests: ${guests}`)}`
    : undefined;

  return (
    <Box sx={{ bgcolor: "#fff", borderRadius: "8px", p: "20px", boxShadow: "0 10px 50px rgba(4,42,81,.08)" }}>
      <Box component="ol" sx={{ display: "flex", alignItems: "center", gap: { xs: "8px", sm: "30px" } }}>
        {steps.map((step, i) => (
          <Box component="li" key={step} aria-current={i === 0 ? "step" : undefined} sx={{ display: "contents" }}>
            {i > 0 && <Box component="span" sx={{ flex: 1, height: "1px", bgcolor: "divider" }} />}
            <Box component="span" sx={{ px: { xs: "10px", sm: "16px" }, height: 34, display: "flex", alignItems: "center", gap: { xs: "7px", sm: "16px" }, border: "1px solid", borderColor: i ? "#e4e8ee" : "transparent", borderRadius: 17, typography: "button", letterSpacing: ".07em", fontSize: { xs: 10, sm: 12 }, ...(i === 0 && { bgcolor: "secondary.main", color: "#fff" }) }}><span>{i + 1}</span>{step}</Box>
          </Box>
        ))}
      </Box>
      <Box sx={{ mt: "34px", minHeight: 57, px: "20px", py: "10px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", columnGap: "14px", border: "1px solid", borderColor: "#e4e8ee", borderRadius: "28px", typography: "button", letterSpacing: ".07em", fontSize: { xs: 11, sm: 12 }, textAlign: "center" }}>
        <Icon name="calendar" size={20} strokeWidth={1.2} />
        <span>{dates}</span><span>•</span><span>1 Room</span><span>•</span><span>{plural(guests, "Guest")}</span>
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: "10px", mt: "35px", mb: "32px", minHeight: 36 }}>
        <Typography component="h1" sx={{ flex: 1 }}>{rooms.length} Rooms found</Typography>
        <ButtonBase aria-label={view === "grid" ? "Show as list" : "Show as grid"} onClick={() => setView(view === "grid" ? "list" : "grid")} sx={{ display: { xs: "none", sm: "inline-flex" }, p: "10px" }}><Icon name="grid" size={15} /></ButtonBase>
        <ButtonBase aria-label={ascending ? "Sort by price, highest first" : "Sort by price, lowest first"} onClick={() => setAscending(!ascending)} sx={{ p: "10px" }}><Icon name="sort" size={17} strokeWidth={2} /></ButtonBase>
      </Box>
      <Box component="ul" sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", sm: view === "grid" ? "repeat(2, minmax(0,1fr))" : "minmax(0,1fr)" }, columnGap: { xs: 0, sm: "20px", md: "60px" }, rowGap: { xs: "20px", md: "32px" } }}>
        {rooms.map((item) => <BookingRoomCard key={item.slug} room={item} selected={item.slug === selected} onSelect={() => setSelected(item.slug === selected ? null : item.slug)} />)}
      </Box>
      <Box sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "20px", mt: "35px" }}>
        <Box component="span" role="status" sx={{ fontSize: 14, color: "secondary.main" }}>{needsRoom && !room ? "Please select a room first." : ""}</Box>
        <ButtonBase href={request ?? ""} component="a" aria-disabled={!request} onClick={(event) => { if (request) return; event.preventDefault(); setNeedsRoom(true); }} sx={{ height: 45, pl: "26px", pr: "8px", gap: "18px", border: "1px solid", borderColor: "#f8c4b8", borderRadius: 23, typography: "button", fontWeight: 600, color: "secondary.main" }}>
          Continue
          <Box component="span" sx={{ display: "grid", placeItems: "center", width: 30, height: 30, borderRadius: "50%", bgcolor: "#fbd3c9" }}><Icon name="chevronRight" size={14} strokeWidth={2} /></Box>
        </ButtonBase>
      </Box>
    </Box>
  );
}

function BookingRoomCard({ room, selected, onSelect }: { room: Room; selected: boolean; onSelect: () => void }) {
  const specs: { icon: IconName; label: string }[] = [
    { icon: "square", label: `${room.area} m²${room.areaFt ? ` / ${room.areaFt} ft²` : ""}` },
    { icon: "guest", label: plural(room.guests, "guest") },
    { icon: "bedFrame", label: plural(room.beds, "bed") },
  ];
  return (
    <Box component="li" data-card sx={{ position: "relative", p: { xs: "14px", md: "20px" }, borderRadius: "16px", border: "1px solid", borderColor: selected ? "transparent" : "#e9edf2", bgcolor: selected ? "#fceeeb" : "transparent", transition: "background-color .3s", "&:hover": { bgcolor: selected ? "#fceeeb" : "#fef5f0" } }}>
      <RoomGallery images={room.gallery} label={room.name} height={{ xs: 190, md: 240 }} sizes="(max-width: 767px) 85vw, 453px" radius={12} arrow={34} quiet dots />
      {selected && <Box component="span" sx={{ position: "absolute", top: 34, right: 34, display: "grid", placeItems: "center", width: 28, height: 28, borderRadius: "50%", bgcolor: "secondary.main", color: "#fff" }}><Icon name="check" size={15} strokeWidth={2.5} /></Box>}
      <Typography variant="h3" component="h2" sx={{ mt: "26px", fontSize: 18, fontWeight: 600, letterSpacing: ".04em" }}>
        {/* Stretched over the card so that a click anywhere selects the room. */}
        <Box component="button" type="button" aria-pressed={selected} onClick={onSelect} sx={{ all: "unset", cursor: "pointer", "&::after": { content: '""', position: "absolute", inset: 0, top: { xs: 205, md: 262 }, borderRadius: "16px" }, "&:focus-visible": { outline: "2px solid #1553a8" } }}>{room.name}</Box>
      </Typography>
      <Box component="ul" sx={{ display: "flex", flexWrap: "wrap", gap: "10px", mt: "22px", fontSize: { xs: 14, md: 16 } }}>
        {specs.map((spec) => <Box component="li" key={spec.label} sx={{ display: "flex", alignItems: "center", gap: "10px", height: { xs: 36, md: 42 }, px: "14px", border: "1px solid", borderColor: "#e4e8ee", borderRadius: 21, "& svg": { color: "secondary.main" } }}><Icon name={spec.icon} size={18} strokeWidth={1.3} />{spec.label}</Box>)}
      </Box>
      <Typography sx={{ mt: "24px", minHeight: { sm: 45 }, opacity: 0.75 }}>{room.description}</Typography>
      <Typography sx={{ mt: "20px" }}><strong>{formatPrice(room.price)}</strong> / per night</Typography>
      <Box component={Link} href={`/rooms/${room.slug}`} aria-label={`See details: ${room.name}`} sx={{ position: "relative", zIndex: 1, display: "inline-block", mt: "17px", typography: "button", fontWeight: 600, letterSpacing: ".06em", color: "secondary.main", borderBottom: "1px solid" }}>See details</Box>
    </Box>
  );
}
