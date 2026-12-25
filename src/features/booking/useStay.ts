"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { addDays, type ISODate } from "@/lib/dates";

export const MAX_ROOMS = 6;

export type Stay = { checkIn: ISODate | null; checkOut: ISODate | null; adults: number; rooms: number };

/** Dates and guests for a search, plus navigation to the booking page. */
export function useStay(initial?: Partial<Stay>) {
  const router = useRouter();
  const [stay, setStay] = useState<Stay>({ checkIn: null, checkOut: null, adults: 2, rooms: 1, ...initial });

  const update = (patch: Partial<Stay>) =>
    setStay((current) => {
      const next = { ...current, ...patch };
      // Moving check-in past check-out keeps the stay at least one night long.
      if (next.checkIn && next.checkOut && next.checkOut <= next.checkIn) next.checkOut = addDays(next.checkIn, 1);
      // Every room sleeps two.
      next.rooms = Math.min(MAX_ROOMS, Math.max(next.rooms, Math.ceil(next.adults / 2)));
      return next;
    });

  const goToBooking = (room?: string) => {
    const params = new URLSearchParams();
    if (stay.checkIn) params.set("in", stay.checkIn);
    if (stay.checkOut) params.set("out", stay.checkOut);
    params.set("adults", String(stay.adults));
    params.set("rooms", String(stay.rooms));
    if (room) params.set("room", room);
    router.push(`/booking?${params}`);
  };

  return { stay, update, goToBooking };
}
