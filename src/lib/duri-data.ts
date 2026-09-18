/**
 * INTEGRATION BOUNDARY — MOCK DATA ONLY.
 * Everything in this file is illustrative demonstration content used to build
 * and review the UI. None of it represents real ride availability, bookings,
 * verification status, payments, tracking or notifications. Replace each export
 * with a real API/backend call before production use.
 */

export type Ride = {
  id: string;
  from: string;
  to: string;
  date: string;
  departTime: string;
  arriveTime: string;
  seatsAvailable: number;
  seatsTotal: number;
  farePerSeat: number;
  host: { name: string; initials: string; verified: boolean; ridesHosted: number; phone: string };
  vehicle: string;
  acceptance: "Instant book" | "Host approval";
  preferences: string[];
  returnRide: boolean;
  liveTracking: boolean;
  durationLabel: string;
};

export const mockRides: Ride[] = [
  {
    id: "DR-48211",
    from: "Hyderabad",
    to: "Vijayawada",
    date: "Sat, 15 Aug",
    departTime: "06:30",
    arriveTime: "11:15",
    seatsAvailable: 3,
    seatsTotal: 4,
    farePerSeat: 750,
    host: {
      name: "Ravi K.",
      initials: "RK",
      verified: true,
      ridesHosted: 42,
      phone: "+91 98490 11223",
    },
    vehicle: "Maruti Ciaz · Sedan",
    acceptance: "Instant book",
    preferences: ["No smoking", "Music ok", "2 bags"],
    returnRide: true,
    liveTracking: true,
    durationLabel: "~4h 45m",
  },
  {
    id: "DR-48307",
    from: "Hyderabad",
    to: "Vijayawada",
    date: "Sat, 15 Aug",
    departTime: "09:00",
    arriveTime: "14:00",
    seatsAvailable: 2,
    seatsTotal: 4,
    farePerSeat: 690,
    host: {
      name: "Sneha P.",
      initials: "SP",
      verified: true,
      ridesHosted: 18,
      phone: "+91 90000 45678",
    },
    vehicle: "Hyundai Creta · SUV",
    acceptance: "Host approval",
    preferences: ["Women co-travellers preferred", "No smoking"],
    returnRide: false,
    liveTracking: true,
    durationLabel: "~5h",
  },
  {
    id: "DR-48440",
    from: "Hyderabad",
    to: "Vijayawada",
    date: "Sat, 15 Aug",
    departTime: "16:45",
    arriveTime: "21:30",
    seatsAvailable: 1,
    seatsTotal: 3,
    farePerSeat: 820,
    host: {
      name: "Imran S.",
      initials: "IS",
      verified: false,
      ridesHosted: 3,
      phone: "+91 78100 99887",
    },
    vehicle: "Honda City · Sedan",
    acceptance: "Host approval",
    preferences: ["1 bag", "Pickup on ORR"],
    returnRide: true,
    liveTracking: false,
    durationLabel: "~4h 45m",
  },
];

export type PopularRoute = {
  slug: string;
  from: string;
  to: string;
  kind: "intercity" | "commute";
  distanceKm?: number;
  highway?: string;
  typicalDuration?: string;
};

export const popularRoutes: PopularRoute[] = [
  { slug: "hyderabad-to-vijayawada", from: "Hyderabad", to: "Vijayawada", kind: "intercity" },
  { slug: "hyderabad-to-guntur", from: "Hyderabad", to: "Guntur", kind: "intercity" },
  { slug: "hyderabad-to-khammam", from: "Hyderabad", to: "Khammam", kind: "intercity" },
  { slug: "hyderabad-to-bengaluru", from: "Hyderabad", to: "Bengaluru", kind: "intercity" },
  {
    slug: "vijayawada-to-visakhapatnam",
    from: "Vijayawada",
    to: "Visakhapatnam",
    kind: "intercity",
  },
  { slug: "vijayawada-to-guntur", from: "Vijayawada", to: "Guntur", kind: "intercity" },
  { slug: "vijayawada-to-nellore", from: "Vijayawada", to: "Nellore", kind: "intercity" },
  { slug: "nellore-to-chennai", from: "Nellore", to: "Chennai", kind: "intercity" },
  { slug: "nellore-to-tirupati", from: "Nellore", to: "Tirupati", kind: "intercity" },
  { slug: "chennai-to-tirupati", from: "Chennai", to: "Tirupati", kind: "intercity" },
  { slug: "bengaluru-to-chittoor", from: "Bengaluru", to: "Chittoor", kind: "intercity" },
  { slug: "kondapur-to-hitec-city", from: "Kondapur", to: "HITEC City", kind: "commute" },
  { slug: "gachibowli-to-madhapur", from: "Gachibowli", to: "Madhapur", kind: "commute" },
  { slug: "uppal-to-gachibowli", from: "Uppal", to: "Gachibowli", kind: "commute" },
  { slug: "benz-circle-to-auto-nagar", from: "Benz Circle", to: "Auto Nagar", kind: "commute" },
  {
    slug: "whitefield-to-electronic-city",
    from: "Whitefield",
    to: "Electronic City",
    kind: "commute",
  },
  { slug: "omr-to-guindy", from: "OMR", to: "Guindy", kind: "commute" },
];

export const intercityRoutes = popularRoutes.filter((r) => r.kind === "intercity");
export const commuteRoutes = popularRoutes.filter((r) => r.kind === "commute");

export const commuteCities = [
  {
    slug: "hyderabad",
    name: "Hyderabad",
    corridors: ["Gachibowli", "HITEC City", "Kondapur", "Uppal"],
  },
  {
    slug: "vijayawada",
    name: "Vijayawada",
    corridors: ["Benz Circle", "Gannavaram", "Auto Nagar"],
  },
  { slug: "bangalore", name: "Bangalore", corridors: ["Whitefield", "Electronic City", "ORR"] },
  { slug: "chennai", name: "Chennai", corridors: ["OMR", "Guindy", "Ambattur"] },
];

export const homeFaqs = [
  {
    q: "What is Duri?",
    a: "Duri is the community mobility network that unlocks unused transportation capacity. Hosts share empty seats on journeys they already make, and trusted Guests join as co-travellers so everyone can share to save.",
  },
  {
    q: "How does Duri ridesharing work?",
    a: "A Host publishes a ride with route, date, time, seats and a cost contribution. Guests search that route, review the ride details and Host verification status, and book a seat. Trip communication and alerts happen in the Duri app.",
  },
  {
    q: "What is the difference between a Guest and a Host?",
    a: "A Guest is a ride seeker or co-traveller looking for a seat. A Host is a vehicle owner or ride provider sharing empty seats on their own journey.",
  },
  {
    q: "Can I book a Duri ride from the website?",
    a: "Yes. Searching rides, viewing ride details and completing a web-supported booking work in the browser. The app is recommended for push notifications, live trip communication and app-first Host actions.",
  },
  {
    q: "Is Duri a taxi service?",
    a: "No. Duri supports private cost sharing between co-travellers, not commercial hire or profit-making transport.",
  },
  {
    q: "How does Duri daily commute work?",
    a: "You set your home and office locations, departure and return times, and a weekly schedule once. Duri then matches recurring trips with commuters on the same corridor.",
  },
];

export const APP_DOWNLOAD_NOTE =
  "The Duri app is used for push notifications, ride alerts, live trip communication and app-first Host actions.";
