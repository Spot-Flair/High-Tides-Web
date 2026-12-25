import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import AcUnit from "@mui/icons-material/AcUnit";
import Bathtub from "@mui/icons-material/Bathtub";
import Bed from "@mui/icons-material/Bed";
import Checkroom from "@mui/icons-material/Checkroom";
import CleaningServices from "@mui/icons-material/CleaningServices";
import DryCleaning from "@mui/icons-material/DryCleaning";
import Kitchen from "@mui/icons-material/Kitchen";
import LocalParking from "@mui/icons-material/LocalParking";
import Shower from "@mui/icons-material/Shower";
import Soap from "@mui/icons-material/Soap";
import Wifi from "@mui/icons-material/Wifi";
import Reveal from "@/components/animation/Reveal";
import Icon from "@/components/ui/Icon";
import IconCircle from "@/components/ui/IconCircle";
import LiquidButton from "@/components/ui/LiquidButton";
import PageContainer from "@/components/ui/PageContainer";
import Pill from "@/components/ui/Pill";
import { roomFacts } from "@/components/ui/RoomFacts";
import SectionTabs from "@/components/ui/SectionTabs";
import { formatPrice, type Room } from "@/data/rooms";
import TerracePhoto from "./TerracePhoto";
import { FlexibleBooking, RulesBlock } from "./FlexibleBooking";
import RoomGallery from "./RoomGallery";

const tabs = [{ id: "details", label: "Details" }, { id: "amenities", label: "Amenities" }, { id: "rules", label: "Rules" }, { id: "availability", label: "Availability" }];

const amenities = [
  [[AcUnit, "Air Conditioning"], [Bathtub, "Private Bathroom"], [Shower, "Shower"], [Checkroom, "Wardrobe"], [Bed, "Bed Linen"], [DryCleaning, "Towels"]],
  [[Soap, "Toiletries"], [CleaningServices, "Daily Cleaning"], [Kitchen, "Shared Pantry"], [LocalParking, "Free Parking"], [Wifi, "WiFi"]],
] as const;

/** Room page with a sticky details card. */
export default function SidebarRoom({ room }: { room: Room }) {
  const facts = [...roomFacts(room), { icon: "bath" as const, label: "1 Bathroom" }];
  return (
    <>
      <Box sx={{ pt: { xs: "64px", md: "69px" } }} />
      <SectionTabs tabs={tabs} gap={216} />
      <PageContainer sx={{ pt: "50px", pb: { xs: "90px", md: "110px" }, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "654px 381px" }, justifyContent: "space-between", gap: "50px" }}>
        <Box sx={{ gridColumn: 1 }}>
          <section id="details">
            <RoomGallery images={room.gallery} label={room.name} height={{ xs: 250, sm: 420 }} sizes="(max-width: 767px) 92vw, (max-width: 1099px) 90vw, 654px" eager />
            <Reveal sx={{ pt: { xs: "45px", md: "57px" } }}>
              <Pill>Be our guest</Pill>
              <Typography data-reveal variant="h2" component="h1" color="textSecondary" sx={{ mt: "24px" }}>{room.name}</Typography>
              <Typography data-reveal sx={{ mt: "28px" }}>{room.details[0]}</Typography>
              <Typography data-reveal sx={{ mt: "30px", mb: { xs: "50px", md: "68px" } }}>{room.details[1]}</Typography>
              <TerracePhoto />
            </Reveal>
          </section>
          <Reveal component="section" id="amenities" stagger={0.05} sx={{ pt: "60px", scrollMarginTop: 80 }}>
            <Typography data-reveal variant="h3" component="h2" color="textSecondary">Amenities</Typography>
            <Typography data-reveal sx={{ mt: "24px", mb: "32px" }}>Everything below is included in your stay. The pantry, with a fridge and free tea and coffee, is shared with the other guests.</Typography>
            <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
              {amenities.map((column, i) => (
                <Box component="ul" key={i} sx={{ display: "grid", gap: "15px", alignContent: "start" }}>
                  {column.map(([Symbol, label]) => (
                    <Box component="li" key={label} data-reveal sx={{ display: "flex", alignItems: "center", gap: { xs: "12px", md: "18px" }, lineHeight: 1.2 }}><IconCircle size={50}><Symbol sx={{ fontSize: 24 }} /></IconCircle>{label}</Box>
                  ))}
                </Box>
              ))}
            </Box>
          </Reveal>
          <Reveal component="section" id="rules" sx={{ pt: "60px", scrollMarginTop: 80 }}><RulesBlock /></Reveal>
          <Reveal component="section" id="availability" sx={{ pt: "60px", scrollMarginTop: 80 }}><FlexibleBooking /></Reveal>
        </Box>
        <Box component="aside" sx={{ position: { md: "sticky" }, top: 141, alignSelf: "start", bgcolor: "#fff", borderRadius: "5px", boxShadow: "0 25px 60px rgba(27,63,63,.12)", p: { xs: "35px 28px", md: "47px 41px 50px" } }}>
          <Typography variant="h4" component="p" color="textSecondary">{formatPrice(room.price)}</Typography>
          <Typography variant="h3" component="h2" color="textSecondary" sx={{ mt: "22px" }}>Room details</Typography>
          <Typography sx={{ mt: "18px", mb: "26px" }}>{room.description} The rate is per night, before taxes.</Typography>
          <Box component="ul" sx={{ display: "grid", gap: "15px", mb: "32px" }}>
            {facts.map((fact) => <Box component="li" key={fact.label} sx={{ display: "flex", alignItems: "center", gap: "8px" }}><IconCircle size={34}><Icon name={fact.icon} size={14} strokeWidth={2} /></IconCircle>{fact.label}</Box>)}
          </Box>
          <LiquidButton tone="#f8f3ec" href={`/booking?room=${room.slug}`}>Book now</LiquidButton>
        </Box>
      </PageContainer>
    </>
  );
}
