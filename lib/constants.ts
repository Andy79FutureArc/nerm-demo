import { SECTION_GRADIENT_FALLBACKS } from "./design-tokens";

/**
 * Single source of truth for copy, dates, pricing, lineup, routes, clubs, and
 * media configuration. All unconfirmed items are clearly marked as placeholders.
 */

export const EVENT_NAME = "THROTTLE FEST";
export const EVENT_SHORT_TOP = "THROTTLE";
export const EVENT_SHORT_BOTTOM = "FEST";
export const EVENT_TAGLINE =
  "A HIGH-ALTITUDE CELEBRATION OF MOTORCYCLES, RIDERSHIP, CULTURE AND FREEDOM";
export const EVENT_PITCH = "Three days. One mountain. Every rider.";

/** [PLACEHOLDER] Dates, venue, and start timestamp have not been confirmed by client. */
export const EVENT_DATES = "[DATES TBC]";
export const EVENT_VENUE = "[VENUE TBC]";
/**
 * [PLACEHOLDER] Replace "[DATE TBC]" with a confirmed ISO timestamp
 * (e.g. "2026-12-26T17:00:00+05:30") to activate the live numeric countdown.
 */
export const EVENT_START_DATE = "[DATE TBC]";

/** [PLACEHOLDER] Number of days a ticket reservation may be held before payment. */
export const RESERVATION_DAYS = 15;

/**
 * Frame sequence toggle.
 * Keep USE_FRAMES = false and FRAME_COUNT = 0 until extracted WebP frames
 * exist in /public/frames/d and /public/frames/m.
 */
export const USE_FRAMES = true;
export const FRAME_COUNT = 251;

export type SectionId =
  | "hero"
  | "festival"
  | "experiences"
  | "routes"
  | "camp"
  | "tickets"
  | "info";

export interface SectionBackgroundConfig {
  id: SectionId;
  title: string;
  imagePath: string;
  fallbackGradient: string;
  usesVideoFrames: boolean;
}

export const SECTION_BACKGROUNDS: SectionBackgroundConfig[] = [
  {
    id: "hero",
    title: "HERO",
    imagePath: "/assets/bg/hero.webp",
    fallbackGradient: SECTION_GRADIENT_FALLBACKS.hero,
    usesVideoFrames: true,
  },
  {
    id: "festival",
    title: "THE FESTIVAL",
    imagePath: "/assets/bg/festival.webp",
    fallbackGradient: SECTION_GRADIENT_FALLBACKS.festival,
    usesVideoFrames: true,
  },
  {
    id: "experiences",
    title: "EXPERIENCES",
    imagePath: "/assets/bg/experiences.webp",
    fallbackGradient: SECTION_GRADIENT_FALLBACKS.experiences,
    usesVideoFrames: true,
  },
  {
    id: "routes",
    title: "RIDE ROUTES",
    imagePath: "/assets/bg/routes.webp",
    fallbackGradient: SECTION_GRADIENT_FALLBACKS.routes,
    usesVideoFrames: false,
  },
  {
    id: "camp",
    title: "CAMP & STAY",
    imagePath: "/assets/bg/camp.webp",
    fallbackGradient: SECTION_GRADIENT_FALLBACKS.camp,
    usesVideoFrames: false,
  },
  {
    id: "tickets",
    title: "FESTIVAL PASSES",
    imagePath: "/assets/bg/tickets.webp",
    fallbackGradient: SECTION_GRADIENT_FALLBACKS.tickets,
    usesVideoFrames: false,
  },
  {
    id: "info",
    title: "INFO",
    imagePath: "/assets/bg/info.webp",
    fallbackGradient: SECTION_GRADIENT_FALLBACKS.info,
    usesVideoFrames: false,
  },
];

export interface NavItem {
  label: string;
  sectionId: SectionId;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "THE FESTIVAL", sectionId: "festival" },
  { label: "EXPERIENCES", sectionId: "experiences" },
  { label: "RIDE ROUTES", sectionId: "routes" },
  { label: "CAMP & STAY", sectionId: "camp" },
  { label: "INFO", sectionId: "info" },
];

export interface StatTile {
  value: string;
  label: string;
  accent: "teal" | "magenta" | "amber";
}

/** Stats taken verbatim from Festival mockup & PRD (placeholder figures). */
export const FESTIVAL_STATS: StatTile[] = [
  { value: "5,000+", label: "RIDERS", accent: "teal" },
  { value: "40+", label: "CLUBS", accent: "magenta" },
  { value: "3", label: "DAYS", accent: "teal" },
];

export interface ArtistSlot {
  id: string;
  name: string;
  stage: string;
  time: string;
  accent: "teal" | "magenta";
  silhouette: "guitarist" | "vocalist" | "drummer" | "bassist" | "frontman";
}

export interface LineupDay {
  id: "day1" | "day2" | "day3";
  label: string;
  artists: ArtistSlot[];
}

/**
 * [PLACEHOLDER] Day 1 artists, stages, and times match the approved Festival mockup
 * and PRD; Day 2 & Day 3 slots are TBC placeholders until client confirms lineup.
 */
export const LINEUP_DAYS: LineupDay[] = [
  {
    id: "day1",
    label: "DAY 1",
    artists: [
      {
        id: "d1-highway-notes",
        name: "THE HIGHWAY NOTES",
        stage: "MAIN STAGE",
        time: "5:00 PM – 6:00 PM",
        accent: "teal",
        silhouette: "guitarist",
      },
      {
        id: "d1-mountain-echoes",
        name: "MOUNTAIN ECHOES",
        stage: "RIDERS' STAGE",
        time: "6:30 PM – 7:30 PM",
        accent: "magenta",
        silhouette: "vocalist",
      },
      {
        id: "d1-night-riders",
        name: "THE NIGHT RIDERS",
        stage: "MAIN STAGE",
        time: "8:00 PM – 9:00 PM",
        accent: "teal",
        silhouette: "drummer",
      },
      {
        id: "d1-velvet-dynamo",
        name: "VELVET DYNAMO",
        stage: "HILLTOP STAGE",
        time: "9:30 PM – 10:30 PM",
        accent: "magenta",
        silhouette: "bassist",
      },
      {
        id: "d1-higher-state",
        name: "HIGHER STATE",
        stage: "MAIN STAGE",
        time: "11:00 PM – 12:00 AM",
        accent: "teal",
        silhouette: "frontman",
      },
    ],
  },
  {
    id: "day2",
    label: "DAY 2",
    artists: [
      { id: "d2-tbc-1", name: "DAY 2 ACT 1 [TBC]", stage: "[STAGE TBC]", time: "[TIME TBC]", accent: "magenta", silhouette: "guitarist" },
      { id: "d2-tbc-2", name: "DAY 2 ACT 2 [TBC]", stage: "[STAGE TBC]", time: "[TIME TBC]", accent: "teal", silhouette: "vocalist" },
      { id: "d2-tbc-3", name: "DAY 2 ACT 3 [TBC]", stage: "[STAGE TBC]", time: "[TIME TBC]", accent: "magenta", silhouette: "drummer" },
      { id: "d2-tbc-4", name: "DAY 2 ACT 4 [TBC]", stage: "[STAGE TBC]", time: "[TIME TBC]", accent: "teal", silhouette: "bassist" },
      { id: "d2-tbc-5", name: "DAY 2 ACT 5 [TBC]", stage: "[STAGE TBC]", time: "[TIME TBC]", accent: "magenta", silhouette: "frontman" },
    ],
  },
  {
    id: "day3",
    label: "DAY 3",
    artists: [
      { id: "d3-tbc-1", name: "DAY 3 ACT 1 [TBC]", stage: "[STAGE TBC]", time: "[TIME TBC]", accent: "teal", silhouette: "vocalist" },
      { id: "d3-tbc-2", name: "DAY 3 ACT 2 [TBC]", stage: "[STAGE TBC]", time: "[TIME TBC]", accent: "magenta", silhouette: "guitarist" },
      { id: "d3-tbc-3", name: "DAY 3 ACT 3 [TBC]", stage: "[STAGE TBC]", time: "[TIME TBC]", accent: "teal", silhouette: "drummer" },
      { id: "d3-tbc-4", name: "DAY 3 ACT 4 [TBC]", stage: "[STAGE TBC]", time: "[TIME TBC]", accent: "magenta", silhouette: "bassist" },
      { id: "d3-tbc-5", name: "DAY 3 ACT 5 [TBC]", stage: "[STAGE TBC]", time: "[TIME TBC]", accent: "teal", silhouette: "frontman" },
    ],
  },
];

export interface ExperienceActivity {
  id: string;
  label: string;
  iconName: "Bike" | "Flame" | "Tent" | "Utensils" | "Music";
  accent: "teal" | "magenta";
}

export const EXPERIENCES_ACTIVITIES: ExperienceActivity[] = [
  { id: "rideouts", label: "RIDEOUTS", iconName: "Bike", accent: "teal" },
  { id: "stunt-show", label: "STUNT SHOW", iconName: "Flame", accent: "magenta" },
  { id: "camping", label: "CAMPING", iconName: "Tent", accent: "teal" },
  { id: "food-street", label: "FOOD STREET", iconName: "Utensils", accent: "teal" },
  { id: "live-music", label: "LIVE MUSIC", iconName: "Music", accent: "magenta" },
];

export interface ClubPatch {
  id: string;
  name: string;
  shortCode: string;
  motif: string;
  ringColor: string;
  accentColor: string;
}

/**
 * [PLACEHOLDER] 12 visual patch motifs from the Experiences mockup;
 * club names are TBC placeholders until real partner clubs are confirmed.
 */
export const CLUB_PATCHES: ClubPatch[] = [
  { id: "club-01", name: "Club 01 [Name TBC]", shortCode: "C01", motif: "mountain-bike", ringColor: "#FFB347", accentColor: "#2EE6D6" },
  { id: "club-02", name: "Club 02 [Name TBC]", shortCode: "C02", motif: "winged-helmet", ringColor: "#FF2E88", accentColor: "#FFB347" },
  { id: "club-03", name: "Club 03 [Name TBC]", shortCode: "C03", motif: "prayer-peaks", ringColor: "#2EE6D6", accentColor: "#FF2E88" },
  { id: "club-04", name: "Club 04 [Name TBC]", shortCode: "C04", motif: "sunset-rider", ringColor: "#FFB347", accentColor: "#FF2E88" },
  { id: "club-05", name: "Club 05 [Name TBC]", shortCode: "C05", motif: "compass", ringColor: "#CBD5E1", accentColor: "#FFB347" },
  { id: "club-06", name: "Club 06 [Name TBC]", shortCode: "C06", motif: "bloom", ringColor: "#FF2E88", accentColor: "#2EE6D6" },
  { id: "club-07", name: "Club 07 [Name TBC]", shortCode: "C07", motif: "pistons", ringColor: "#FF2E88", accentColor: "#E2E8F0" },
  { id: "club-08", name: "Club 08 [Name TBC]", shortCode: "C08", motif: "campfire", ringColor: "#FFB347", accentColor: "#2EE6D6" },
  { id: "club-09", name: "Club 09 [Name TBC]", shortCode: "C09", motif: "switchback", ringColor: "#2EE6D6", accentColor: "#FFB347" },
  { id: "club-10", name: "Club 10 [Name TBC]", shortCode: "C10", motif: "skull-goggles", ringColor: "#FFB347", accentColor: "#FF2E88" },
  { id: "club-11", name: "Club 11 [Name TBC]", shortCode: "C11", motif: "winged-wheel", ringColor: "#FFB347", accentColor: "#E2E8F0" },
  { id: "club-12", name: "Club 12 [Name TBC]", shortCode: "C12", motif: "bridge-peaks", ringColor: "#2EE6D6", accentColor: "#FFB347" },
];

export interface MerchItem {
  id: string;
  name: string;
  priceInr: number;
  priceLabel: string;
  variant: "tshirt" | "patch" | "cap";
  accent: "teal" | "magenta";
}

/** [PLACEHOLDER] Merch names and prices match Experiences mockup & PRD Open Items. */
export const MERCH_ITEMS: MerchItem[] = [
  {
    id: "merch-tshirt",
    name: "FESTIVAL T-SHIRT",
    priceInr: 1299,
    priceLabel: "₹1,299",
    variant: "tshirt",
    accent: "magenta",
  },
  {
    id: "merch-patch",
    name: "FESTIVAL PATCH",
    priceInr: 299,
    priceLabel: "₹299",
    variant: "patch",
    accent: "teal",
  },
  {
    id: "merch-cap",
    name: "FESTIVAL CAP",
    priceInr: 899,
    priceLabel: "₹899",
    variant: "cap",
    accent: "magenta",
  },
];

export interface RideRoute {
  id: string;
  title: string;
  waypointLabel: string;
  distanceLabel: string;
  durationLabel: string;
  difficulty: "MODERATE" | "CHALLENGING" | "EXPERT";
  difficultyBars: 2 | 3 | 4;
  accent: "magenta" | "teal";
  elevationPoints: number[];
  yLabels?: string[];
  xLabels?: string[];
  featured?: boolean;
}

/** [PLACEHOLDER] Distances, durations, labels, and elevation shapes match Ride Routes mockup & PRD. */
export const RIDE_ROUTES: RideRoute[] = [
  {
    id: "route-day1",
    title: "DAY 1 RIDEOUT",
    waypointLabel: "DAY 1 START",
    distanceLabel: "120 KM",
    durationLabel: "4 HRS",
    difficulty: "MODERATE",
    difficultyBars: 2,
    accent: "magenta",
    elevationPoints: [18, 22, 26, 38, 32, 46, 56, 48, 66, 82, 72, 60],
    yLabels: ["2,000 m", "1,500 m", "1,000 m", "500 m"],
    xLabels: ["0 KM", "30 KM", "60 KM", "90 KM", "120 KM"],
    featured: true,
  },
  {
    id: "route-day2",
    title: "DAY 2 RIDEOUT",
    waypointLabel: "DAY 2 BASE CAMP",
    distanceLabel: "160 KM",
    durationLabel: "5 HRS",
    difficulty: "CHALLENGING",
    difficultyBars: 3,
    accent: "teal",
    elevationPoints: [20, 34, 48, 42, 64, 58, 72, 66, 84, 78, 90, 68],
  },
  {
    id: "route-day3",
    title: "DAY 3 RIDEOUT",
    waypointLabel: "DAY 3 SUMMIT",
    distanceLabel: "180 KM",
    durationLabel: "6 HRS",
    difficulty: "EXPERT",
    difficultyBars: 4,
    accent: "teal",
    elevationPoints: [24, 30, 44, 58, 52, 70, 62, 82, 95, 88, 76, 64],
  },
];

export const CAMP_FEATURES = [
  {
    id: "tents",
    title: "TENTS",
    description: "SPACIOUS, WEATHER-READY TENTS (SOLO & GROUP)",
    iconName: "Tent" as const,
  },
  {
    id: "showers",
    title: "HOT SHOWERS",
    description: "CLEAN, 24×7 HOT SHOWER FACILITIES AT THE CAMPGROUND",
    iconName: "ShowerHead" as const,
  },
  {
    id: "bonfire",
    title: "BONFIRE NIGHTS",
    description: "CAMPFIRE SESSIONS, LIVE JAMS AND RIDER MEET-UPS",
    iconName: "Flame" as const,
  },
];

export const STAY_OPTIONS = [
  {
    id: "homestays",
    title: "HOMESTAYS NEARBY",
    description: "EXPERIENCE LOCAL HOSPITALITY IN NEARBY VILLAGES.",
    accent: "teal" as const,
  },
  {
    id: "hotels",
    title: "HOTELS IN TOWN",
    description: "COMFORTABLE STAYS WITH EASY FESTIVAL ACCESS.",
    accent: "teal" as const,
  },
];

export type PassAudience = "Rider" | "Public";
export type PassDay = "Day 1" | "Day 2" | "Day 3";

export interface TicketTier {
  id: "rider" | "rider-camping" | "vip" | "public-day" | "public-three-day" | "public-camping";
  audience: PassAudience | "Everyone";
  name: string;
  priceInr: number;
  priceFormatted: string;
  badge?: string;
  popular: boolean;
  features: string[];
}

/** [PLACEHOLDER] Tiers and prices match Tickets mockup & PRD (unconfirmed for real build). */
export const TICKET_TIERS: TicketTier[] = [
  {
    id: "rider",
    audience: "Rider",
    popular: false,
    name: "RIDER",
    priceInr: 4999,
    priceFormatted: "₹ 4,999",
    features: [
      "FESTIVAL ENTRY (3 DAYS)",
      "RIDES & COMMUNITY EVENTS",
      "LIVE MUSIC ACCESS",
    ],
  },
  {
    id: "rider-camping",
    audience: "Rider",
    name: "RIDER + CAMPING",
    priceInr: 7999,
    priceFormatted: "₹ 7,999",
    badge: "MOST POPULAR",
    popular: true,
    features: [
      "FESTIVAL ENTRY (3 DAYS)",
      "DEDICATED CAMPING (3 NIGHTS)",
      "RIDES & COMMUNITY EVENTS",
    ],
  },
  {
    id: "vip",
    audience: "Everyone",
    popular: false,
    name: "VIP",
    priceInr: 12999,
    priceFormatted: "₹ 12,999",
    features: [
      "ALL FESTIVAL ACCESS (3 DAYS)",
      "PREMIUM CAMPING AREA",
      "VIP VIEWING (MAIN STAGE)",
    ],
  },
  // DEMO PRICING, confirm with client
  {
    id: "public-day",
    audience: "Public",
    name: "Day Pass",
    priceInr: 1499,
    priceFormatted: "₹ 1,499",
    popular: false,
    features: ["FESTIVAL GROUNDS (ONE DAY)", "LIVE MUSIC ACCESS"],
  },
  {
    id: "public-three-day",
    audience: "Public",
    name: "3-Day Pass",
    priceInr: 2999,
    priceFormatted: "₹ 2,999",
    badge: "MOST POPULAR",
    popular: true,
    features: ["FESTIVAL GROUNDS (3 DAYS)", "LIVE MUSIC ACCESS"],
  },
  {
    id: "public-camping",
    audience: "Public",
    name: "3-Day + Camping",
    priceInr: 5499,
    priceFormatted: "₹ 5,499",
    popular: false,
    features: ["FESTIVAL GROUNDS (3 DAYS)", "DEDICATED CAMPING (3 NIGHTS)", "LIVE MUSIC ACCESS"],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/** [PLACEHOLDER] Q1 text is mockup copy (distances/times unconfirmed); Q2–Q4 are TBC. */
export const FAQS: FaqItem[] = [
  {
    id: "reach-venue",
    question: "HOW DO I REACH THE VENUE?",
    answer:
      "[PLACEHOLDER] VENUE ACCESS DETAILS TBC — SAMPLE COPY: THE FESTIVAL VENUE WILL BE CONNECTED BY ROAD WITH SHUTTLE OPTIONS FROM NEARBY TRANSIT HUBS.",
  },
  {
    id: "refund-policy",
    question: "WHAT IS THE REFUND POLICY?",
    answer: "[PLACEHOLDER] REFUND AND PASS TRANSFER TERMS TO BE CONFIRMED.",
  },
  {
    id: "own-motorcycle",
    question: "CAN I BRING MY OWN MOTORCYCLE?",
    answer: "[PLACEHOLDER] OWN MOTORCYCLE ENTRY & PARKING DETAILS TO BE CONFIRMED.",
  },
  {
    id: "camping-included",
    question: "IS CAMPING INCLUDED?",
    answer:
      "[PLACEHOLDER] CAMPING IS INCLUDED WITH RIDER + CAMPING AND VIP PASSES; FINAL DETAILS TO BE CONFIRMED.",
  },
];

/** [PLACEHOLDER] Contact & venue text; replace with confirmed client details. */
export const CONTACT_INFO = {
  email: "HELLO@NORTHEASTRIDERFESTIVAL.COM",
  phone: "+91 80123 45678",
  whatsappHref: "https://wa.me/918012345678",
  venueTitle: "FESTIVAL VENUE",
  venueLocation: "[VENUE TBC]",
};

/** [PLACEHOLDER] 6 sponsor slots matching Info mockup icons; names TBC. */
export const SPONSORS = [
  { id: "sp-1", name: "Sponsor 1 [TBC]", icon: "mountains" as const },
  { id: "sp-2", name: "Sponsor 2 [TBC]", icon: "waves" as const },
  { id: "sp-3", name: "Sponsor 3 [TBC]", icon: "pines" as const },
  { id: "sp-4", name: "Sponsor 4 [TBC]", icon: "compass" as const },
  { id: "sp-5", name: "Sponsor 5 [TBC]", icon: "stripes" as const },
  { id: "sp-6", name: "Sponsor 6 [TBC]", icon: "gear" as const },
];
