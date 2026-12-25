"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import { formatDate, fromISO, toISO, useToday, type ISODate } from "@/lib/dates";
import Icon from "./Icon";

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

type Props = {
  selected?: ISODate[];
  /** Earliest selectable day. Defaults to today. */
  min?: ISODate | null;
  onSelect: (day: ISODate) => void;
  /** "strike" crosses out unavailable days, as on the room pages. */
  variant?: "plain" | "strike";
};

/** Monday-first month grid. */
export default function Calendar({ selected = [], min, onSelect, variant = "plain" }: Props) {
  const today = useToday();
  // The month the visitor is looking at. Until they act, it follows the selection.
  const [view, setView] = useState<Date | null>(null);
  const strike = variant === "strike";
  // Room pages show a more compact calendar on phones.
  const cell = strike ? { xs: 28.6, sm: 32 } : 32;

  // The date is unknown while prerendering, so hold the space until hydration.
  if (!today) return <Box sx={{ width: 300, height: 318, bgcolor: "#fff" }} aria-hidden />;

  const earliest = min && min > today ? min : today;
  const base = view ?? fromISO(selected[0] ?? earliest);
  const month = new Date(base.getFullYear(), base.getMonth(), 1);
  const showMonth = (offset: number) => setView(new Date(month.getFullYear(), month.getMonth() + offset, 1));
  const leading = (month.getDay() + 6) % 7;
  const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const days = Array.from({ length: count }, (_, i) => toISO(new Date(month.getFullYear(), month.getMonth(), i + 1)));
  const canGoBack = toISO(month) > earliest;
  const [start, end] = selected;

  return (
    <Box sx={{ width: strike ? { xs: 270, sm: 300 } : 300, maxWidth: "100%", minHeight: strike ? { xs: 248, sm: 277 } : 318, p: "10px 14px", bgcolor: "#fff", borderRadius: "5px", border: strike ? "1px solid #ece5db" : 0 }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 32, fontSize: 15 }}>
        <ButtonBase aria-label="Previous month" disabled={!canGoBack} onClick={() => showMonth(-1)} sx={{ p: "8px", visibility: canGoBack ? "visible" : "hidden" }}><Icon name="chevronLeft" size={16} /></ButtonBase>
        <span aria-live="polite">
          {month.toLocaleString("en-US", { month: "long" })}, <Box component="span" sx={{ color: "text.disabled" }}>{month.getFullYear()}</Box>
        </span>
        <ButtonBase aria-label="Next month" onClick={() => showMonth(1)} sx={{ p: "8px" }}><Icon name="chevronRight" size={16} /></ButtonBase>
      </Box>
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", mt: "6px" }}>
        {WEEKDAYS.map((day) => (
          <Box key={day} sx={{ height: cell, display: "grid", placeItems: "center", typography: "button", fontSize: 11, fontWeight: strike ? 500 : 700, color: strike ? "text.primary" : "secondary.main" }}>{day}</Box>
        ))}
        {days.map((day, i) => {
          const isSelected = selected.includes(day);
          const inRange = !!start && !!end && day > start && day < end;
          return (
            <ButtonBase
              key={day}
              disabled={day < earliest}
              aria-label={formatDate(day, "long")}
              aria-pressed={isSelected}
              onClick={() => { setView(month); onSelect(day); }}
              sx={{
                gridColumnStart: i === 0 ? leading + 1 : undefined, height: cell, fontSize: 14, fontWeight: strike ? 400 : 700, borderRadius: "4px",
                color: day === today ? "secondary.main" : "text.primary",
                "&:hover": { bgcolor: "sky.main" },
                ...(inRange && { bgcolor: "#f3e4d4" }),
                ...(isSelected && { bgcolor: "secondary.main", color: "#fff", "&:hover": { bgcolor: "secondary.main" } }),
                "&.Mui-disabled": {
                  color: "text.disabled", fontWeight: 400,
                  ...(strike && { background: "linear-gradient(to bottom left, transparent calc(50% - .8px), #cf9a68 50%, transparent calc(50% + .8px)) center/70% 78% no-repeat" }),
                },
              }}
            >
              {fromISO(day).getDate()}
            </ButtonBase>
          );
        })}
      </Box>
    </Box>
  );
}
