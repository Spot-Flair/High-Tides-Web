export const eventDetail = {
  pill: "Ultimate Yacht Experience",
  title: "Yacht Tour",
  paragraphs: [
    "Embark on a Journey of Luxury: Set sail on a luxurious yacht tour where elegance meets adventure. Whether you’re looking to explore hidden coves, experience breathtaking sunsets, or simply unwind in the lap of luxury, our tailored yacht tours offer an unparalleled experience.",
    "Exclusive Destinations: Cruise through pristine waters and visit exclusive destinations that only a yacht can reach. From secluded beaches to vibrant coastal towns, each stop is a chance to create unforgettable memories.",
    "Unmatched Comfort: Enjoy world-class amenities onboard, including gourmet dining, private cabins, and a professional crew dedicated to making your journey perfect. Every detail is designed to ensure your comfort and satisfaction.",
  ],
  facts: ["Departure Location: Marina", "Departure Time: 10am", "Return Time: 11am", "3 days, 2 nights"],
  summary: "Don’t just dream about it—live it. Book your yacht tour today and start your journey towards an unforgettable experience on the open sea.",
  price: "$199 per person",
  date: "Aug 11, 2024",
  location: "Santorini, Greece",
} as const;

const itinerary = [
  "Guests arrive at the marina, where they are greeted with a champagne reception. A brief introduction to the crew and a tour of the yacht.",
  "Depart from the marina and enjoy a leisurely cruise along the coastline.",
  "As the sun sets, enjoy a gourmet dinner on deck, featuring fresh seafood and local specialties.",
  "Anchor in a peaceful bay for an overnight stay.",
];

// Only day 1 was visible in the reference; days 2 and 3 reuse its copy until real itineraries exist.
export const eventDays = ["Day 1", "Day 2", "Day 3"].map((label) => ({ label, itinerary }));

export const eventSchedule = [
  { time: "Day 1 - 07:30", title: "Sunrise Yoga by the Lake" },
  { time: "Day 1 - 09:30", title: "Hearty Breakfast in the Lodge" },
  { time: "Day 1 - 11:30", title: "Guided Nature Hike" },
  { time: "Day 2, 12:30", title: "Kayaking on the Lake" },
  { time: "Day 2, 15:00", title: "Relaxation Time" },
];
