import type { Metadata } from "next";
import Typography from "@mui/material/Typography";
import LiquidButton from "@/components/ui/LiquidButton";
import PageContainer from "@/components/ui/PageContainer";
import Pill from "@/components/ui/Pill";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageContainer sx={{ pt: "184px", pb: "140px" }}>
      <Pill>404</Pill>
      <Typography variant="intro" component="h1" color="textSecondary" sx={{ mt: "25px", mb: "30px" }}>Page not found</Typography>
      <LiquidButton href="/">Home</LiquidButton>
    </PageContainer>
  );
}
