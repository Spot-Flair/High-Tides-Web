import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import BulletList from "@/components/ui/BulletList";
import Icon from "@/components/ui/Icon";
import { rules } from "@/data/content";
import AvailabilityCalendar from "./AvailabilityCalendar";

export function RulesBlock() {
  return (
    <>
      <Typography data-reveal variant="h3" component="h2" color="textSecondary" sx={{ mb: "28px" }}>Rules</Typography>
      <BulletList items={rules} gap={20} />
    </>
  );
}

export function FlexibleBooking() {
  return (
    <>
      <Typography data-reveal variant="h3" component="h2" color="textSecondary">Flexible booking</Typography>
      <Typography data-reveal sx={{ mt: "24px" }}>Enjoy peace of mind with our flexible cancellation policy. Cancel your reservation 3 days before your scheduled arrival and receive a full refund.</Typography>
      <Box data-reveal sx={{ display: "flex", gap: "16px", mt: "35px", mb: "58px" }}><Icon name="calendarCheck" size={22} />Free Cancellation: Cancel up to 3 days before your stay for a full refund.</Box>
      <AvailabilityCalendar />
    </>
  );
}
