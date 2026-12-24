"use client";

import ButtonBase, { type ButtonBaseProps } from "@mui/material/ButtonBase";
import { useBookingDialog } from "@/features/booking/BookingProvider";

/** Unstyled button that opens the booking dialog. */
export default function BookRoomButton(props: Omit<ButtonBaseProps, "onClick">) {
  const openBooking = useBookingDialog();
  return <ButtonBase {...props} onClick={openBooking} />;
}
