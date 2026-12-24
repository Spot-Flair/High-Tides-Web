import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { boat } from "@/assets/images";
import Reveal from "@/components/animation/Reveal";
import BulletList from "@/components/ui/BulletList";
import Icon from "@/components/ui/Icon";
import IconCircle from "@/components/ui/IconCircle";
import LiquidButton from "@/components/ui/LiquidButton";
import PageContainer from "@/components/ui/PageContainer";
import Pill from "@/components/ui/Pill";
import DayTabs from "@/features/events/DayTabs";
import Schedule from "@/features/events/Schedule";
import { eventDetail } from "@/data/event";

export const metadata: Metadata = { title: eventDetail.title, description: eventDetail.summary };

const facts = [{ icon: "dollar", label: eventDetail.price }, { icon: "calendarCheck", label: eventDetail.date }, { icon: "locate", label: eventDetail.location }] as const;

export default function EventDetailPage() {
  return (
    <PageContainer sx={{ pt: { xs: "85px", md: "121px" }, pb: { xs: "90px", md: "135px" }, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "698px 357px" }, justifyContent: "space-between", gap: "35px" }}>
      <div>
        <Box sx={{ position: "relative", height: { xs: 250, sm: 454 }, borderRadius: "10px", overflow: "hidden" }}>
          <Image src={boat} alt="Yacht crossing a green bay" fill sizes="(max-width: 1099px) 95vw, 698px" placeholder="blur" loading="eager" fetchPriority="high" style={{ objectFit: "cover" }} />
        </Box>
        <Reveal sx={{ pt: "36px" }}>
          <Pill>{eventDetail.pill}</Pill>
          <Typography data-reveal variant="h2" component="h1" color="textSecondary" sx={{ mt: "28px", mb: "16px" }}>{eventDetail.title}</Typography>
          <Box sx={{ display: "grid", gap: "15px", mb: "24px" }}>{eventDetail.paragraphs.map((text) => <Typography key={text} data-reveal>{text}</Typography>)}</Box>
          <BulletList items={eventDetail.facts} />
          <Box data-reveal sx={{ mt: "36px" }}><DayTabs /></Box>
        </Reveal>
        <Schedule />
      </div>
      <Box component="aside" sx={{ position: { md: "sticky" }, top: 121, alignSelf: "start", bgcolor: "#fff", borderRadius: "5px", overflow: "hidden", boxShadow: "0 25px 60px rgba(4,42,81,.08)" }}>
        <Box sx={{ p: { xs: "35px 28px", md: "44px 54px 57px" } }}>
          <Typography variant="h3" component="h2" color="textSecondary">Event details</Typography>
          <Typography sx={{ mt: "17px", mb: "41px" }}>{eventDetail.summary}</Typography>
          <Box component="ul" sx={{ display: "grid", gap: "21px" }}>
            {facts.map((fact) => <Box component="li" key={fact.label} sx={{ display: "flex", alignItems: "center", gap: "14px" }}><IconCircle><Icon name={fact.icon} size={14} /></IconCircle>{fact.label}</Box>)}
          </Box>
        </Box>
        <Box sx={{ display: "grid", placeItems: "center", bgcolor: "#f6f6f6", height: 106 }}><LiquidButton scale={1.16} href="/contact#contact">Get ticket</LiquidButton></Box>
      </Box>
    </PageContainer>
  );
}
