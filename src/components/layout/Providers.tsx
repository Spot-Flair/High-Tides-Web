"use client";

import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import BookingProvider from "@/features/booking/BookingProvider";
import theme from "@/theme";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BookingProvider>{children}</BookingProvider>
    </ThemeProvider>
  );
}
