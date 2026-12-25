import Box from "@mui/material/Box";

/**
 * Remounts on every navigation, so each page fades in from the blank background.
 * Sideways overflow is clipped so tilted or sliding entrance states never widen the page on phones.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <Box component="main" sx={{ overflowX: "clip", "@keyframes page-in": { from: { opacity: 0.01 } }, animation: "page-in .6s ease-out" }}>
      {children}
    </Box>
  );
}
