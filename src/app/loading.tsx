import Box from "@mui/material/Box";

/** The reference site shows a blank page between screens; content then fades in. */
export default function Loading() {
  return <Box role="status" aria-label="Loading" sx={{ minHeight: "100vh", bgcolor: "background.default" }} />;
}
