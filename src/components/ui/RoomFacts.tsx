import Box from "@mui/material/Box";
import { plural, type Room } from "@/data/rooms";
import Icon, { type IconName } from "./Icon";

export function FactRow({ items, gap = 24, justify = "flex-start" }: { items: { icon: IconName; label: string }[]; gap?: number; justify?: string }) {
  return (
    <Box component="ul" sx={{ display: "flex", flexWrap: "wrap", justifyContent: justify, columnGap: `${gap}px`, rowGap: "8px" }}>
      {items.map((item) => (
        <Box component="li" key={item.label} sx={{ display: "flex", alignItems: "center", gap: "10px", whiteSpace: "nowrap" }}>
          <Icon name={item.icon} size={16} strokeWidth={1.8} />
          {item.label}
        </Box>
      ))}
    </Box>
  );
}

export const roomFacts = (room: Room): { icon: IconName; label: string }[] => [
  { icon: "person", label: plural(room.guests, "Guest") },
  { icon: "bed", label: plural(room.beds, "Bed") },
  { icon: "area", label: `${room.area} m²` },
];
