import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import LocalBar from "@mui/icons-material/LocalBar";
import LocalMall from "@mui/icons-material/LocalMall";
import LunchDining from "@mui/icons-material/LunchDining";
import MeetingRoom from "@mui/icons-material/MeetingRoom";
import Toys from "@mui/icons-material/Toys";
import Pets from "@mui/icons-material/Pets";
import Phone from "@mui/icons-material/Phone";
import Spa from "@mui/icons-material/Spa";
import SportsVolleyball from "@mui/icons-material/SportsVolleyball";
import Tv from "@mui/icons-material/Tv";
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
import BalconyVideo from "./BalconyVideo";
import { FlexibleBooking, RulesBlock } from "./FlexibleBooking";
import RoomGallery from "./RoomGallery";

const tabs = [{ id: "details", label: "Details" }, { id: "amenities", label: "Amenities" }, { id: "rules", label: "Rules" }, { id: "availability", label: "Availability" }];

const amenities = [
  [[Toys, "Air Conditioner"], [MeetingRoom, "Private Balcony"], [Tv, "Flat Screen TV"], [Pets, "Pet Friendly"], [Phone, "Telephone"], [LocalMall, "Concierge Services"]],
  [[LunchDining, "Breakfast"], [SportsVolleyball, "Fitness Center"], [LocalBar, "MiniBar"], [Spa, "Sauna"], [Wifi, "WiFi"]],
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
              <Typography data-reveal sx={{ mt: "28px" }}>Our {room.name} is designed to accommodate families with ease. With ample space and thoughtful amenities, this room provides a comfortable retreat for both parents and children. Enjoy the convenience of multiple beds, a sitting area, and plenty of space to relax after a day of exploration.</Typography>
              <Typography data-reveal sx={{ mt: "30px", mb: { xs: "50px", md: "68px" } }}>The {room.name} is tailored to meet the needs of traveling families. With ample space and thoughtful touches, this room provides a comfortable and convenient environment for everyone. Whether you&apos;re traveling with young children or teenagers, this room ensures that the whole family has the space to relax and enjoy.</Typography>
              <BalconyVideo />
            </Reveal>
          </section>
          <Reveal component="section" id="amenities" stagger={0.05} sx={{ pt: "60px", scrollMarginTop: 80 }}>
            <Typography data-reveal variant="h3" component="h2" color="textSecondary">Amenities</Typography>
            <Typography data-reveal sx={{ mt: "24px", mb: "32px" }}>We offer a wide range of enjoyable and relaxing amenities to ensure our guests have an unforgettable stay. You have many options to relax, have fun and pamper yourself during your holiday.</Typography>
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
        <Box component="aside" sx={{ position: { md: "sticky" }, top: 141, alignSelf: "start", bgcolor: "#fff", borderRadius: "5px", boxShadow: "0 25px 60px rgba(4,42,81,.12)", p: { xs: "35px 28px", md: "47px 41px 50px" } }}>
          <Typography variant="h4" component="p" color="textSecondary">{formatPrice(room.price)}</Typography>
          <Typography variant="h3" component="h2" color="textSecondary" sx={{ mt: "22px" }}>Room details</Typography>
          <Typography sx={{ mt: "18px", mb: "26px" }}>Step into the {room.name} and experience a higher level of comfort. With added space and upgraded amenities, this room is perfect for guests seeking a more luxurious stay.</Typography>
          <Box component="ul" sx={{ display: "grid", gap: "15px", mb: "32px" }}>
            {facts.map((fact) => <Box component="li" key={fact.label} sx={{ display: "flex", alignItems: "center", gap: "8px" }}><IconCircle size={34}><Icon name={fact.icon} size={14} strokeWidth={2} /></IconCircle>{fact.label}</Box>)}
          </Box>
          <LiquidButton tone="#f6f7fc" href={`/booking?room=${room.slug}`}>Book now</LiquidButton>
        </Box>
      </PageContainer>
    </>
  );
}
