"use client";

import { useEffect } from "react";
import Typography from "@mui/material/Typography";
import LiquidButton from "@/components/ui/LiquidButton";
import PageContainer from "@/components/ui/PageContainer";
import Pill from "@/components/ui/Pill";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);

  return (
    <PageContainer sx={{ pt: "184px", pb: "140px" }}>
      <Pill>Error</Pill>
      <Typography variant="intro" component="h1" color="textSecondary" sx={{ mt: "25px", mb: "30px" }}>Something went wrong</Typography>
      <LiquidButton onClick={() => retry()}>Try again</LiquidButton>
    </PageContainer>
  );
}
