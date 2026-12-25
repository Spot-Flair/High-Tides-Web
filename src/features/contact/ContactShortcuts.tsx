import Box from "@mui/material/Box";
import BookRoomButton from "@/components/ui/BookRoomButton";
import Icon from "@/components/ui/Icon";
import Link from "@/components/ui/Link";
import PageContainer from "@/components/ui/PageContainer";

const row = {
  display: "flex", flexDirection: { xs: "column-reverse", sm: "row" }, alignItems: "center", justifyContent: "space-between", gap: "14px", width: { xs: 1, sm: 312 }, py: { xs: "19px", sm: 0 },
  typography: "h4", color: "text.secondary", transition: "color .3s", "&:hover": { color: "secondary.main" }, "& svg": { color: "primary.main" },
} as const;

export default function ContactShortcuts() {
  return (
    <PageContainer component="nav" aria-label="Contact shortcuts" sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: { sm: "40px", md: "48px" }, pt: { xs: "50px", sm: 0 }, minHeight: { sm: 100 }, borderBottom: "1px solid", borderColor: "divider", alignItems: "center" }}>
      <BookRoomButton sx={row}>Book a room<Icon name="calendar" size={31} strokeWidth={1.1} /></BookRoomButton>
      <Box component="a" href="#contact" sx={row}>Contact us<Icon name="phoneChat" size={31} strokeWidth={1.1} /></Box>
      <Box component={Link} href="/booking" sx={row}>Check availability<Icon name="person" size={31} strokeWidth={1.1} /></Box>
    </PageContainer>
  );
}
