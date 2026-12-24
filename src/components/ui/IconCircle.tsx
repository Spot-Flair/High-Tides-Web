import Box from "@mui/material/Box";

type Props = { children: React.ReactNode; size?: number; pulse?: boolean };

/** Orange round badge behind an icon, optionally with a pulsing ring. */
export default function IconCircle({ children, size = 35, pulse = false }: Props) {
  return (
    <Box
      component="span"
      sx={{
        position: "relative", display: "inline-grid", placeItems: "center", flexShrink: 0, width: size, height: size, borderRadius: "50%", bgcolor: "secondary.main", color: "#fff",
        transition: "background-color .3s", ":hover > &, &:hover": { bgcolor: "primary.main" },
        ...(pulse && {
          "@keyframes ring": { from: { transform: "scale(1)", opacity: 0.5 }, to: { transform: "scale(1.5)", opacity: 0 } },
          "&::before": { content: '""', position: "absolute", inset: 0, borderRadius: "50%", border: "1px solid", borderColor: "secondary.main", animation: "ring 1.8s ease-out infinite" },
        }),
      }}
    >
      {children}
    </Box>
  );
}
