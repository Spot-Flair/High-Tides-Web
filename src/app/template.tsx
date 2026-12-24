import Box from "@mui/material/Box";

/** Remounts on every navigation, so each page fades in from the blank background. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <Box component="main" sx={{ "@keyframes page-in": { from: { opacity: 0.01 } }, animation: "page-in .6s ease-out" }}>
      {children}
    </Box>
  );
}
