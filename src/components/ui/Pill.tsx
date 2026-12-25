import Box from "@mui/material/Box";

export default function Pill({ children }: { children: React.ReactNode }) {
  return (
    <Box
      component="p"
      data-reveal
      sx={{ display: "inline-flex", alignItems: "center", width: "fit-content", height: { xs: 32, sm: 36 }, px: { xs: "10.5px", sm: "11.5px" }, m: 0, borderRadius: 18, bgcolor: "rgba(27,63,63,.12)", fontFamily: "var(--font-script)", fontWeight: 600, fontSize: { xs: 11.7, sm: 13 }, lineHeight: 1, whiteSpace: "nowrap" }}
    >
      {children}
    </Box>
  );
}
