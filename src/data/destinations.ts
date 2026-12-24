export type DestinationRegion =
  | "Middle East"
  | "Asia"
  | "Europe";

export interface DestinationItem {
  slug: string;
  name: string;
  country: string;
  region: DestinationRegion;
  lat: number;
  lon: number;
  image: string;
  description: string;
  attractions: string[];
  highlights: string[];
  suggestedDuration: string;
  bestTimeToVisit: string;
  seoTitle: string;
  seoDescription: string;
}

export const REGIONS: ("All" | DestinationRegion)[] = [
  "All",
  "Middle East",
  "Asia",
  "Europe",
];

export const DESTINATIONS: DestinationItem[] = [
  {
    slug: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    region: "Middle East",
    lat: 25.2048,
    lon: 55.2708,
    image: "/images/dest-dubai.jpg",
    description:
      "A dazzling global hub where futuristic skyscrapers, luxury shopping and Arabian desert traditions meet.",
    attractions: [
      "Burj Khalifa",
      "Palm Jumeirah",
      "Dubai Marina",
      "Old Dubai & Gold Souk",
    ],
    highlights: [
      "Desert safari evenings",
      "Waterfront dining",
      "Iconic skyline views",
    ],
    suggestedDuration: "4–6 Days",
    bestTimeToVisit: "November – March",
    seoTitle: "Dubai Travel Packages | AMAR Tours & Travels",
    seoDescription:
      "Plan your Dubai holiday with AMAR Tours & Travels. Customised itineraries, flights and visa assistance.",
  },
  {
    slug: "maldives",
    name: "Maldives",
    country: "Maldives",
    region: "Asia",
    lat: 4.1755,
    lon: 73.5093,
    image: "/images/dest-maldives.jpg",
    description:
      "Turquoise lagoons, powdery white sands and secluded overwater villas crafted for unforgettable serenity.",
    attractions: [
      "Private Island Resorts",
      "Coral Reef Lagoons",
      "Malé",
      "Sunset Cruises",
    ],
    highlights: [
      "Overwater villa stays",
      "Romantic escapes",
      "Crystal-clear waters",
    ],
    suggestedDuration: "3–5 Days",
    bestTimeToVisit: "November – April",
    seoTitle: "Maldives Luxury Holidays | AMAR Tours & Travels",
    seoDescription:
      "Plan a serene Maldives escape with AMAR Tours & Travels.",
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    country: "Switzerland",
    region: "Europe",
    lat: 46.8182,
    lon: 8.2275,
    image: "/images/dest-switzerland.jpg",
    description:
      "Crystal-clear lakes, snow-dusted alpine peaks and panoramic scenic trains winding through storybook villages.",
    attractions: ["Jungfraujoch", "Interlaken", "Lucerne", "Zermatt"],
    highlights: [
      "Panoramic rail journeys",
      "Alpine excursions",
      "Lakeside promenades",
    ],
    suggestedDuration: "5–7 Days",
    bestTimeToVisit: "May – October / December – February",
    seoTitle: "Switzerland Holiday Packages | AMAR Tours & Travels",
    seoDescription:
      "Customised Switzerland tours from AMAR Tours & Travels.",
  },
  {
    slug: "turkey",
    name: "Turkey",
    country: "Turkey",
    region: "Europe",
    lat: 41.0082,
    lon: 28.9784,
    image: "/images/dest-turkey.jpg",
    description:
      "Magnificent Ottoman mosques, Bosphorus cruises and surreal hot-air balloon valleys in Cappadocia.",
    attractions: ["Hagia Sophia", "Blue Mosque", "Cappadocia", "Pamukkale"],
    highlights: [
      "Historic bazaars",
      "Bosphorus sunset sails",
      "Cultural heritage",
    ],
    suggestedDuration: "6–8 Days",
    bestTimeToVisit: "April – October",
    seoTitle: "Turkey Holiday Packages | AMAR Tours & Travels",
    seoDescription:
      "Discover Istanbul and Cappadocia with AMAR Tours & Travels.",
  },
  {
    slug: "singapore",
    name: "Singapore",
    country: "Singapore",
    region: "Asia",
    lat: 1.3521,
    lon: 103.8198,
    image: "/images/dest-singapore.jpg",
    description:
      "A vibrant garden city famous for futuristic architecture, spotless avenues, diverse cuisine and family attractions.",
    attractions: [
      "Marina Bay Sands",
      "Gardens by the Bay",
      "Merlion Park",
      "Sentosa Island",
    ],
    highlights: [
      "Family entertainment",
      "Cultural districts",
      "Lush botanical domes",
    ],
    suggestedDuration: "4–5 Days",
    bestTimeToVisit: "Year-round",
    seoTitle: "Singapore Holiday Packages | AMAR Tours & Travels",
    seoDescription:
      "Explore Singapore with customised family and leisure packages.",
  },
  {
    slug: "bali",
    name: "Bali",
    country: "Indonesia",
    region: "Asia",
    lat: -8.3405,
    lon: 115.092,
    image: "/images/dest-bali.jpg",
    description:
      "Tranquil rice terraces, sacred temples, boutique villas and warm hospitality designed for restorative escapes.",
    attractions: [
      "Tegallalang Rice Terraces",
      "Tanah Lot",
      "Ubud Art Market",
      "Seminyak Beach",
    ],
    highlights: [
      "Honeymoon villas",
      "Sunrise temple visits",
      "Wellness retreats",
    ],
    suggestedDuration: "5–6 Days",
    bestTimeToVisit: "April – October",
    seoTitle: "Bali Honeymoon & Holiday Packages | AMAR Tours & Travels",
    seoDescription:
      "Customised Bali holiday packages from AMAR Tours & Travels.",
  },
  {
    slug: "france",
    name: "France",
    country: "France",
    region: "Europe",
    lat: 46.2276,
    lon: 2.2137,
    image: "/images/dest-france.jpg",
    description:
      "Timeless art, grand boulevards, the glowing Eiffel Tower at sunset and coastal charm along the French Riviera.",
    attractions: [
      "Eiffel Tower",
      "Louvre Museum",
      "Palace of Versailles",
      "French Riviera",
    ],
    highlights: [
      "Romantic city breaks",
      "Fine art & museums",
      "Scenic countryside",
    ],
    suggestedDuration: "6–8 Days",
    bestTimeToVisit: "April – October",
    seoTitle: "France Travel Packages | AMAR Tours & Travels",
    seoDescription: "Explore Paris and France with AMAR Tours & Travels.",
  },
  {
    slug: "qatar",
    name: "Qatar",
    country: "Qatar",
    region: "Middle East",
    lat: 25.3548,
    lon: 51.1839,
    image: "/images/dest-qatar.jpg",
    description:
      "A refined Arabian Peninsula destination blending contemporary art museums, Doha's illuminated skyline and historic souks.",
    attractions: [
      "Museum of Islamic Art",
      "Souq Waqif",
      "The Pearl-Qatar",
      "Doha Corniche",
    ],
    highlights: [
      "Doha skyline cruises",
      "Art & architecture",
      "Inland Sea desert excursions",
    ],
    suggestedDuration: "3–4 Days",
    bestTimeToVisit: "November – April",
    seoTitle: "Qatar Holidays | AMAR Tours & Travels",
    seoDescription: "Discover Doha and Qatar with AMAR Tours & Travels.",
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    country: "Malaysia",
    region: "Asia",
    lat: 4.2105,
    lon: 101.9758,
    image: "/images/dest-malaysia.jpg",
    description:
      "A harmonious blend of Kuala Lumpur's illuminated Petronas Twin Towers, lush highlands, tropical islands and rich culinary heritage.",
    attractions: [
      "Petronas Twin Towers",
      "Batu Caves",
      "Langkawi",
      "Penang",
    ],
    highlights: [
      "City & island combos",
      "Scenic cable cars",
      "Diverse food culture",
    ],
    suggestedDuration: "5–7 Days",
    bestTimeToVisit: "December – April",
    seoTitle: "Malaysia Tour Packages | AMAR Tours & Travels",
    seoDescription:
      "Discover Kuala Lumpur, Langkawi and more with AMAR Tours & Travels.",
  },
];

export function getDestinationBySlug(
  slug: string
): DestinationItem | undefined {
  return DESTINATIONS.find((d) => d.slug === slug);
}
