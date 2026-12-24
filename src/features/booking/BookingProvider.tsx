"use client";

import { createContext, useCallback, useContext, useState } from "react";
import dynamic from "next/dynamic";

const BookingDialog = dynamic(() => import("./BookingDialog"), { ssr: false });
const BookingContext = createContext<() => void>(() => {});

/** Returns a function that opens the full-screen booking dialog. */
export const useBookingDialog = () => useContext(BookingContext);

export default function BookingProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  // The dialog's code is only downloaded the first time it is opened.
  const [loaded, setLoaded] = useState(false);

  const show = useCallback(() => {
    setLoaded(true);
    setOpen(true);
  }, []);

  return (
    <BookingContext.Provider value={show}>
      {children}
      {loaded && <BookingDialog open={open} onClose={() => setOpen(false)} />}
    </BookingContext.Provider>
  );
}
