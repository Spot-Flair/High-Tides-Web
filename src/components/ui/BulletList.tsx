import Box from "@mui/material/Box";

type Props = { items: readonly string[]; gap?: number; bold?: boolean };

export default function BulletList({ items, gap = 10, bold = false }: Props) {
  return (
    <Box component="ul" sx={{ display: "grid", gap: `${gap}px` }}>
      {items.map((item, i) => (
        <Box component="li" key={i} data-reveal sx={{ position: "relative", pl: "20px", fontWeight: bold ? 700 : 400, "&::before": { content: '""', position: "absolute", left: 0, top: "calc(50% - 2.5px)", width: 5, height: 5, borderRadius: "50%", bgcolor: "secondary.main" } }}>
          {item}
        </Box>
      ))}
    </Box>
  );
}
