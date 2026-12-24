import type { Metadata } from "next";
import { Suspense } from "react";
import Box from "@mui/material/Box";
import Image from "next/image";
import { town } from "@/assets/images";
import PageContainer from "@/components/ui/PageContainer";
import BookingFlow from "@/features/booking/BookingFlow";

export const metadata: Metadata = { title: "Booking", description: "Choose your room and request your stay." };

export default function BookingPage() {
  return (
    <Box sx={{ position: "relative", pt: { xs: "90px", md: "121px" }, pb: { xs: "80px", md: "110px" } }}>
      <Box sx={{ position: "absolute", insetInline: 0, top: 0, height: { xs: 700, md: 960 }, maskImage: "linear-gradient(#000 60%, transparent)" }}>
        <Image src={town} alt="" fill sizes="100vw" placeholder="blur" loading="eager" style={{ objectFit: "cover", objectPosition: "right top" }} />
      </Box>
      <PageContainer sx={{ position: "relative" }}>
        <Suspense fallback={<Box sx={{ minHeight: { xs: 2500, sm: 1500 }, bgcolor: "#fff", borderRadius: "8px" }} />}>
          <BookingFlow />
        </Suspense>
      </PageContainer>
    </Box>
  );
}
