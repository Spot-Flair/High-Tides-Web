import type { StaticImageData } from "next/image";
import type { IconName } from "@/components/ui/Icon";
import { beach, boat, cafe, couple, cruiseWide, golf, poolDrink, resort, serviceBar, serviceCafe, servicePool, serviceRestaurant, swimmer, wedding } from "@/assets/images";

export const features: { icon: IconName; title: string; text: string }[] = [
  { icon: "cocktail", title: "Fine Dining", text: "Enjoy elegant ambiance and service that make every meal a memorable experience." },
  { icon: "beach", title: "Beach Resorts", text: "Enjoy world-class amenities, water sports, and stunning ocean views, all set in a beautiful coast." },
  { icon: "mask", title: "Local Events", text: "From festivals and markets to concerts and art shows, there’s always something exciting." },
  { icon: "sail", title: "Cruise", text: "Set sail on a captivating cruise along the stunning views of Mediterranean coastline in Europe." },
  { icon: "compass", title: "Explore", text: "Discover the beauty and history of the region with our guided sightseeing tours." },
  { icon: "tent", title: "Camping", text: "Whether you prefer a tent or a cozy cabin, our campsite provides a perfect blend of adventure." },
];

export const venues: { title: string; text: string; image: StaticImageData }[] = [
  { title: "Local Farms", image: poolDrink, text: "Savor the flavors of the Mediterranean at our world-class restaurants. Delight in light bites and refreshing beverages in a serene garden setting." },
  { title: "Swimming Contest", image: swimmer, text: "Discover nearby islands, hidden bays, and historic landmarks with our day excursions. Perfect for families and groups." },
  { title: "Sail - Cruise", image: cruiseWide, text: "Learn the art of sailing with our professional instructors. Whether you’re a beginner or looking to refine your skills, our lessons offer expert guidance." },
];

export const roomPerks = [
  ["Air Conditioning", "In Room Safe", "Hair Dryer"],
  ["Coffee Maker", "Fitness Center", "Luxury Bedding"],
  ["Room Service", "Flat Screen TV", "Room Service"],
  ["Wi-Fi", "Pet Friendly", "Parking"],
];

export const testimonials = [
  { title: "We can’t wait to return to paradise", name: "David", text: "Our stay at Paradise Hotel was absolutely magical. The private yacht charter was the highlight of our trip, offering stunning views." },
  { title: "Everything exceeded our expectations", name: "Samantha", text: "Paradise Hotel made our honeymoon a dream come true. The sunset cruise was breathtaking, and the level of service was impeccable." },
  { title: "The entire experience was absolutely fun", name: "Emily", text: "We had the best time learning to sail at Paradise Hotel. The instructors were incredibly knowledgeable and made us feel at ease on the water." },
];

export const story = [
  { title: "About us", text: "Our hotel is dedicated to providing an exceptional experience for every guest. Nestled in the heart of Dubai, we offer a perfect blend of modern amenities and timeless elegance. Our team is committed to ensuring your stay is memorable, whether you’re here for business or leisure." },
  { title: "Why Paradise?", text: "From gourmet dining to relaxing spa treatments, we offer a variety of activities designed to delight and inspire. Explore the local culture with our curated tours, unwind by our infinity pool, or enjoy a private beach picnic. Every moment is crafted to create lasting memories." },
  { title: "Our History", text: "Our rich history is reflected in our elegant architecture and timeless decor. Over the years, we have welcomed countless guests, each leaving with cherished memories of their stay. Our commitment to excellence has remained unwavering, making us a preferred choice for discerning travelers." },
  { title: "Awards", text: "Our dedication to providing outstanding service and exceptional experiences has been recognized by industry leaders and guests alike. Some of our recent awards include:" },
];
export const awards = ["Best Luxury Hotel - 2022", "Top Spa Resort - 2021", "Excellence in Hospitality - 2021"];

export const amenityLists = [
  ["Spa Center", "Fine Dining", "Rooftop Bar", "Concierge Service", "Event Space"],
  ["Fitness Center", "Swimming Pool", "Outdoor Pool", "Wellness Center", "Event Space"],
  ["Wedding", "Special Occassions", "Party", "Ballroom", "Events"],
];
export const resortCards = [
  { title: "Cafe Bistro", image: cafe }, { title: "Beach Resort", image: beach },
  { title: "Special Days", image: wedding }, { title: "Restaurant", image: couple },
];

export type PackageItem = { image: StaticImageData; badge: string; title: string; text: string };
const dinner = "A private, 3-course dinner on your balcony or the beach.";
export const amenityPackages: PackageItem[] = [
  { image: swimmer, badge: "30% off", title: "Sail Package", text: dinner },
  { image: poolDrink, badge: "3 days, 2 nights", title: "Romantic Getaway", text: dinner },
];
export const packages: (PackageItem & { pill: string; heading: string; copy: string })[] = [
  { image: boat, badge: "3 days, 2 nights", title: "Sail Package", text: dinner, pill: "Coastal Cruising", heading: "Scenic Cruising", copy: "From exploring ancient ruins to sailing the crystal-clear waters, ParadiseHotel offers a variety of activities that showcase the best of the Mediterranean." },
  { image: golf, badge: "$99 per person", title: "Golf Event", text: dinner, pill: "A Journey in Rome", heading: "Teaching Golf", copy: "Our expert sommelier will guide you through the tasting, sharing insights into the unique characteristics and stories behind each wine. Perfect for wine enthusiasts and those looking to expand their palate." },
  { image: resort, badge: "$99 per person", title: "Hiking", text: dinner, pill: "Set Sail", heading: "Advanture Awaits", copy: "Learn to prepare a three-course meal using fresh, local ingredients, and enjoy your culinary creations paired with fine wines. This hands-on experience is ideal for food lovers and aspiring chefs." },
];
export const services: { label: string; image: StaticImageData }[] = [
  { label: "Restaurant", image: serviceRestaurant }, { label: "Golf Resort", image: golf }, { label: "Pool", image: servicePool },
  { label: "Bar", image: serviceBar }, { label: "Cafe Bistro", image: serviceCafe },
];

export const activities: { icon: IconName; label: string }[] = [
  { icon: "tent", label: "Camp" }, { icon: "fire", label: "Celebrate" }, { icon: "beach", label: "Sunbath" },
  { icon: "ball", label: "Play" }, { icon: "pocketCompass", label: "Explore" }, { icon: "grill", label: "Eat Well" },
];
export const rules = [
  "Check-in time: 2 pm, Check-out time: 11 am. Early check-in or late check-out requests may incur additional charges depending on room availability.",
  "The rooms are cleaned every day by our cleaning team. You can make the job of our cleaning staff easier by keeping your personal belongings organized.",
];
export const suiteAmenities = ["High-speed Internet for seamless connectivity.", "Flat-screen TV with international channels.", "In-room minibar with a selection of snacks and beverages.", "Spacious work desk with ergonomic chair.", "Air conditioning with adjustable thermostat.", "Room service available 24/7."];

export const hotelHighlights = [
  ["Luxurious Accommodations", "Gourmet Dining", "State-of-the-Art Fitness Center"],
  ["Relaxing Spa Services", "Infinity Pool", "Business Facilities"],
  ["Luxurious Accommodations", "Gourmet Dining", "Fitness Center"],
  ["Concierge Services", "Family-Friendly Amenities", "Prime Location"],
];
export const experienceItems = [
  { title: "Dream Weddings", text: "Celebrate your special day in our elegant venues, with customized packages to make your wedding unforgettable." },
  { title: "Professional Gatherings", text: "Host your next event at HotelHub, where our elegant venues and exceptional service come together to create unforgettable experiences." },
  { title: "Memorable Social Events", text: "Whether you’re planning a corporate meeting or a grand celebration, we have the perfect space for you." },
];
export const quotes = [
  { name: "Sarah L.", text: "An amazing experience! The staff was incredibly attentive, and the amenities were top-notch." },
  { name: "John D.", text: "The perfect getaway. The rooms were luxurious, and the dining options were fantastic." },
  { name: "Emily R.", text: "I felt right at home. The service was impeccable, and the location was ideal for exploring the city." },
];
