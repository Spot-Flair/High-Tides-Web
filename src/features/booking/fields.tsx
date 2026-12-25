"use client";

import { useState, type ReactNode } from "react";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Popover from "@mui/material/Popover";
import Calendar from "@/components/ui/Calendar";
import Icon, { type IconName } from "@/components/ui/Icon";
import Stepper from "@/components/ui/Stepper";
import { plural } from "@/data/rooms";
import { formatDate, type ISODate } from "@/lib/dates";
import { MAX_ROOMS } from "./useStay";

/** "stacked": label above value. "row": label left, value right. */
type Layout = "stacked" | "row";

type FieldProps = { icon: IconName; label: string; value: string; layout: Layout; children: (close: () => void) => ReactNode };

function PopoverField({ icon, label, value, layout, children }: FieldProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const close = () => setAnchor(null);
  const row = layout === "row";
  return (
    <>
      <ButtonBase
        aria-haspopup="dialog"
        aria-expanded={!!anchor}
        aria-label={`${label}: ${value}`}
        onClick={(event) => setAnchor(event.currentTarget)}
        sx={{ width: 1, height: row ? 50 : 70, justifyContent: "flex-start", textAlign: "left", gap: "11px" }}
      >
        {row ? (
          <>
            <Icon name={icon} size={16} strokeWidth={1.2} />
            <Box component="span" sx={{ flex: 1 }}>{label}</Box>
            <span>{value}</span>
          </>
        ) : (
          <Box component="span" sx={{ flex: 1 }}>
            <Box component="span" sx={{ display: "flex", alignItems: "center", gap: "10px", typography: "button", color: "primary.main" }}>
              <Icon name={icon} size={13} strokeWidth={1.4} />
              {label}
            </Box>
            <Box component="span" sx={{ display: "block", mt: "4px", fontSize: 14, lineHeight: "20px", opacity: 0.55 }}>{value}</Box>
          </Box>
        )}
        <Icon name="chevronDown" size={14} strokeWidth={2} />
      </ButtonBase>
      <Popover
        open={!!anchor}
        anchorEl={anchor}
        onClose={close}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        slotProps={{ paper: { "aria-label": label, sx: { borderRadius: "5px", boxShadow: "0 20px 50px rgba(27,63,63,.18)" } } }}
      >
        {children(close)}
      </Popover>
    </>
  );
}

type DateFieldProps = { label: string; value: ISODate | null; min?: ISODate | null; layout?: Layout; onChange: (day: ISODate) => void };

export function DateField({ label, value, min, layout = "stacked", onChange }: DateFieldProps) {
  return (
    <PopoverField icon="calendar" label={label} layout={layout} value={value ? formatDate(value) : "Select Date"}>
      {(close) => (
        <Calendar selected={value ? [value] : []} min={min} onSelect={(day) => { onChange(day); close(); }} />
      )}
    </PopoverField>
  );
}

/** Leave `rooms` out when the guest is booking one specific room. */
type Guests = { adults: number; rooms?: number };
type GuestsFieldProps = Guests & { layout?: Layout; onChange: (guests: Partial<Guests>) => void };

export const guestsLabel = ({ adults, rooms = 1 }: Guests) => `${plural(adults, "Adult")}, ${plural(rooms, "Room")}`;

export function GuestsField({ adults, rooms, layout = "stacked", onChange }: GuestsFieldProps) {
  const text = guestsLabel({ adults, rooms });
  return (
    <PopoverField icon="guest" label="Guests" layout={layout} value={text}>
      {() => (
        <Box sx={{ width: 240, p: "10px 20px" }}>
          <StepperRow label="Adult" value={adults} min={1} max={rooms ? MAX_ROOMS * 2 : 2} onChange={(value) => onChange({ adults: value })} />
          {rooms && <StepperRow label="Room" value={rooms} min={Math.ceil(adults / 2)} max={MAX_ROOMS} onChange={(value) => onChange({ rooms: value })} />}
        </Box>
      )}
    </PopoverField>
  );
}

type StepperRowProps = { label: string; icon?: IconName; value: number; min?: number; max?: number; height?: number; onChange: (value: number) => void };

export function StepperRow({ label, icon, value, min, max, height = 50, onChange }: StepperRowProps) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: "10px", height, typography: "button" }}>
      {icon && <Icon name={icon} size={13} strokeWidth={1.4} />}
      <Box component="span" sx={{ flex: 1 }}>{label}</Box>
      <Stepper label={label} value={value} min={min} max={max} onChange={onChange} />
    </Box>
  );
}
