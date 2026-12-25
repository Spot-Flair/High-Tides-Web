import type { StaticImageData } from "next/image";
import type { IconName } from "@/components/ui/Icon";
import { aerial, beach, coast, exterior, kingCanopy, lounge, pantry, stairs, surfer, terraceEvening, terraceTable, wave } from "@/assets/images";

// Facts come from the guesthouse's Booking.com, Airbnb, Agoda, Google Maps and Instagram pages.

type Fact = { icon: IconName; label: string };

export const features: { icon: IconName; title: string; text: string }[] = [
  { icon: "cocktail", title: "Community Terrace", text: "Slow down on the shared terrace, with comfy seating and palm trees all around." },
  { icon: "beach", title: "Weligama Beach", text: "The sand is just 50 m from the house, so you can check the waves before breakfast." },
  { icon: "mask", title: "Swim & Sunbathe", text: "Weligama Beach is a popular spot for surfing, swimming and lying in the sun." },
  { icon: "sail", title: "Surf & Stay", text: "The house is made for surfers, with indoor racks for your boards and a Surf & Stay package." },
  { icon: "compass", title: "Explore", text: "Hire a bike and discover the south coast. Mirissa Beach is about 5 km away." },
  { icon: "tent", title: "Private Rooms", text: "Six rooms, each with air conditioning, its own bathroom and fast fiber WiFi." },
];

export const venues: { title: string; text: string; image: StaticImageData; facts: Fact[] }[] = [
  { title: "Weligama Beach", image: beach, text: "Surf, swim or sunbathe on one of the south coast’s best-known beaches, a few steps from the house.", facts: [{ icon: "locate", label: "50 m" }, { icon: "person", label: "On foot" }] },
  { title: "Weligama Town", image: aerial, text: "Cafes, rotti shops and the railway station are all within a short walk of Samaraweera Place.", facts: [{ icon: "locate", label: "100 m" }, { icon: "person", label: "On foot" }] },
  { title: "The South Coast", image: coast, text: "Abimanagama, Midigama and Mirissa beaches are all within about 5 km, close enough for a day trip.", facts: [{ icon: "locate", label: "3.6 - 5 km" }, { icon: "navigation", label: "Bike hire" }] },
];

export const roomPerks = [
  ["Air Conditioning", "Private Bathroom", "Shower"],
  ["Wardrobe", "Fresh Towels", "Bed Linen"],
  ["Daily Housekeeping", "Shared Pantry", "Free Tea & Coffee"],
  ["Fiber Wi-Fi", "Surf Racks", "Free Parking"],
];

export const hosts: { icon: IconName; title: string; text: string; name: string }[] = [
  { icon: "person", title: "An architect who loves to surf", name: "Claudia, host", text: "Claudia is an Italian architect and interior designer. She loves travel, surfing, nature and beautiful design, and it shows in every room." },
  { icon: "star", title: "Meet the founders", name: "Kla & Vik", text: "High Tides is the project of Kla and Vik. The guesthouse opened its doors in Weligama in December 2026." },
  { icon: "guest", title: "Feel at home here", name: "The High Tides team", text: "Come to explore, relax, surf or simply slow down. We speak English, Italian and Portuguese." },
];

export const story = [
  { title: "About us", text: "High Tides is a small guesthouse at 18 Samaraweera Place, about 50 m from Weligama Beach and 100 m from the town centre. It opened in December 2026 with six private rooms, a shared pantry and a community terrace." },
  { title: "Why High Tides?", text: "The house is made for surfers and beach lovers. Rooms come with new furnishings, air conditioning and a private bathroom. Boards go on the indoor racks, tea and coffee are free, and self check-in lets you arrive at your own pace." },
  { title: "Our Hosts", text: "Your host is Claudia, an Italian architect and interior designer who loves travel, surfing and nature. Having been a guest in many places, she wants yours to feel like more than somewhere to sleep." },
  { title: "Our Rooms", text: "Our six rooms are named after the numbers one to six in Sinhala. You will find the name beside each door:" },
];
export const roomNames = ["Eka & Deka - one and two", "Tuna & Hathara - three and four", "Paha & Haya - five and six"];

export const amenityLists = [
  ["Air Conditioning", "Private Bathrooms", "Fiber Wi-Fi", "Daily Housekeeping", "Free Parking"],
  ["Community Terrace", "Shared Pantry", "Free Tea & Coffee", "Surf Racks", "Luggage Storage"],
  ["Self Check-in", "Bike Hire", "Bicycle Parking", "Paid Shuttle", "Smoke-free Rooms"],
];
export const houseCards = [
  { title: "Terrace", image: terraceTable }, { title: "Lounge", image: lounge },
  { title: "Pantry", image: pantry }, { title: "Garden Stairs", image: stairs },
];

export type PackageItem = { image: StaticImageData; badge: string; title: string; text: string };
export const amenityPackages: PackageItem[] = [
  { image: wave, badge: "Package", title: "Surf & Stay", text: "Your room plus surfing in Weligama. Message us for details and rates." },
  { image: beach, badge: "50 m away", title: "Weligama Beach", text: "Surfing, swimming and sunbathing, a few steps from the house." },
];
export const packages: (PackageItem & { pill: string; heading: string; copy: string })[] = [
  { image: wave, badge: "Ask for rates", title: "Surf & Stay", text: "Your room plus surfing in Weligama. Message us for details and rates.", pill: "For Surfers", heading: "Surf & Stay", copy: "Combine your room with surfing in Weligama. The beach is 50 m away and there are indoor racks for your boards. Message us on Instagram for what is included and current rates." },
  { image: coast, badge: "Bike hire", title: "South Coast", text: "Abimanagama, Midigama and Mirissa beaches are within about 5 km.", pill: "Get Around", heading: "Explore by Bike", copy: "Hire a bike and follow the coast. Abimanagama Beach is 3.6 km from the house, Midigama Beach 4.9 km and Mirissa Beach 5 km. Bicycles can be parked at the guesthouse." },
  { image: exterior, badge: "Paid shuttle", title: "Easy Arrival", text: "Shuttle on request, free parking and self check-in.", pill: "Getting Here", heading: "Easy Arrival", copy: "Weligama Railway Station is about 300 m from the house and Koggala Airport is 15 km away. We offer a paid shuttle, free parking on site and a lockbox, so you can check yourself in." },
];
export const services: { label: string; image: StaticImageData }[] = [
  { label: "Terrace", image: terraceEvening }, { label: "Surf Racks", image: surfer }, { label: "Pantry", image: pantry },
  { label: "Lounge", image: lounge }, { label: "Rooms", image: kingCanopy },
];

export const activities: { icon: IconName; label: string }[] = [
  { icon: "tent", label: "Stay" }, { icon: "sail", label: "Surf" }, { icon: "beach", label: "Sunbathe" },
  { icon: "mask", label: "Swim" }, { icon: "pocketCompass", label: "Explore" }, { icon: "cocktail", label: "Unwind" },
];
export const rules = [
  "Check-in is from 14:00 to 23:00 and check-out from 09:00 to 10:00. A lockbox lets you check yourself in.",
  "High Tides is for adults only. Pets, parties and smoking in the rooms are not allowed.",
  "Please keep quiet between 22:00 and 07:00. The rooms are cleaned every day by our housekeeping team.",
];
export const roomAmenities = ["Air conditioning.", "Private bathroom with shower, toilet and towels.", "Free fiber WiFi.", "Wardrobe or closet and bed linen.", "Daily housekeeping.", "Use of the shared pantry, with free tea and coffee and a fridge."];

export const houseHighlights = [
  ["Air-conditioned Rooms", "Private Bathrooms", "Fast Fiber Wi-Fi"],
  ["Community Terrace", "Shared Pantry", "Free Tea & Coffee"],
  ["Indoor Surf Racks", "Bike Hire", "Luggage Storage"],
  ["Free Parking", "Self Check-in", "50 m to the Beach"],
];
export const experienceItems = [
  { title: "Surf Weligama", text: "Weligama Beach is about 50 m from the house. Keep your board on our indoor racks, or ask us about the Surf & Stay package." },
  { title: "Beaches Nearby", text: "Abimanagama Beach is 3.6 km away, Midigama Beach 4.9 km and Mirissa Beach 5 km. You can hire a bike to get there." },
  { title: "Sights & History", text: "The Kushtarajagala rock carving is 1.5 km from the house, and Matara Fort is 16 km along the coast." },
];
/** The guesthouse's own lines from Instagram and Airbnb. */
export const taglines = [
  { source: "Welcome home", text: "Your little tropical escape." },
  { source: "South coast vibes", text: "Your home, away from home." },
  { source: "High Tides Weligama", text: "Come for the waves, stay for the vibes!" },
];
