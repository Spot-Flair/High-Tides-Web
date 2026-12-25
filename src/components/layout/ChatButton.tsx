import Box from "@mui/material/Box";
import Icon from "@/components/ui/Icon";
import { site } from "@/data/site";

export default function ChatButton() {
  return (
    <Box
      component="a"
      href={site.links.instagramChat}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on Instagram"
      sx={{
        position: "fixed", zIndex: 25, right: { xs: 22, md: 50 }, bottom: { xs: 22, md: 50 }, width: { xs: 54, md: 60 }, height: { xs: 54, md: 60 }, borderRadius: "50%", bgcolor: "#c9dedb", color: "primary.main", display: "grid", placeItems: "center",
        "@keyframes chat-ring": { from: { transform: "scale(1)", opacity: 0.6 }, to: { transform: "scale(1.35)", opacity: 0 } },
        "&::before": { content: '""', position: "absolute", inset: 0, borderRadius: "50%", border: "2px solid #c9dedb", animation: "chat-ring 2s ease-out infinite" },
      }}
    >
      <Icon name="instagram" size={26} />
    </Box>
  );
}
