export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.ozmogyms.com").replace(/\/$/, "");

export const site = {
  name: "OZMO Gym",
  legalName: "OZMO Gym & Spa",
  hours: "5 a.m - 11 p.m (Mon - Sun)",
  openingHours: "Mo-Su 05:00-23:00",
  email: "ozmocare@gmail.com",
  /** Main number (South City head office). Google Ads verifies it against the site, so it must match the ads. */
  phone: "+91 98888 89301",
  address: "D Block, South City, Ayali Khurd, Ludhiana, Punjab 142027",
  foundedYears: 12,
  // OZMO's own profile URLs. Leave a value empty ("") to hide that icon.
  // TODO: fill in from OZMO (e.g. "https://www.instagram.com/<handle>/").
  socials: {
    x: "",
    instagram: "",
    linkedin: "",
    youtube: "",
  },
};

export const serviceLinks = [
  { label: "Gym", href: "/services/gym" },
  { label: "Yoga", href: "/services/yoga" },
  { label: "Kickfit", href: "/services/kickfit" },
  { label: "Swimming", href: "/services/swimming" },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
  { label: "Franchise", href: "/franchise" },
  { label: "Contact", href: "/contact" },
];

/* ------------------------------------------------------------------ */
/* Locations                                                          */
/* ------------------------------------------------------------------ */

export type Location = {
  slug: string;
  /** Neighbourhood or town shown as the location name, e.g. "Dugri" */
  area: string;
  city: string;
  status: "open" | "soon";
  /** Brand line for this branch, e.g. "OZMO Gym & Spa" */
  brand?: string;
  /** Street address without city/state. Missing = details not supplied yet. */
  street?: string;
  postalCode?: string;
  phone?: string;
  image?: string;
};

// Branches with a street address get their own page at /locations/[slug].
// Still missing: Pakhowal Road photo, Jagraon phone number.
// TODO: confirm with OZMO — Haibowal and Field Ganj currently share +91 98153 83875.
export const locations: Location[] = [
  {
    slug: "south-city",
    area: "South City",
    city: "Ludhiana",
    status: "open",
    brand: "OZMO Gym Luxe",
    street: "D Block, South City, Ayali Khurd",
    postalCode: "142027",
    phone: site.phone,
    image: "/images/luxe-logo-wall.jpg",
  },
  {
    slug: "dugri",
    area: "Dugri",
    city: "Ludhiana",
    status: "open",
    brand: "OZMO Gym & Spa",
    street: "SCO 62-63, 2nd Floor, near Maharaja Palazzo, Phase 2, Urban Estate Dugri",
    postalCode: "141001",
    phone: "+91 99155 52700",
    image: "/images/branch-dugri.jpg",
  },
  {
    slug: "rajguru-nagar",
    area: "Rajguru Nagar",
    city: "Ludhiana",
    status: "open",
    brand: "OZMO Gym & Spa",
    street: "Sindhi Bakery Market, SCO 1-2-3, Rajguru Nagar",
    postalCode: "141012",
    phone: "+91 96460 00727",
    image: "/images/branch-rajguru.jpg",
  },
  {
    slug: "model-town",
    area: "Model Town",
    city: "Ludhiana",
    status: "open",
    brand: "OZMO Gym",
    street: "SCF 6 & 7, Model Town Extension Road, D-Block, Atam Nagar, Model Town",
    postalCode: "141002",
    phone: "+91 96153 90001",
    image: "/images/branch-modeltown.jpg",
  },
  {
    slug: "haibowal",
    area: "Haibowal",
    city: "Ludhiana",
    status: "open",
    brand: "OZMO Gym & Spa",
    street: "Uppal Plaza, Main Road, Shakti Vihar, Badi Haibowal Kalan",
    postalCode: "141001",
    phone: "+91 98153 83875",
    image: "/images/branch-haibowal.jpg",
  },
  {
    slug: "field-ganj",
    area: "Field Ganj",
    city: "Ludhiana",
    status: "open",
    brand: "OZMO Gym",
    street: "Main Market, SCO 23-24, opposite Civil Hospital, CMC Campus",
    postalCode: "141008",
    phone: "+91 98153 83875",
    image: "/images/branch-fieldganj.jpg",
  },
  // Jalandhar Bypass, Pakhowal Road and Jagraon details are from their Google Business Profiles (Nov 2026).
  {
    slug: "jalandhar-bypass",
    area: "Jalandhar Bypass",
    city: "Ludhiana",
    status: "open",
    brand: "OZMO Luxe Gym & Spa",
    street: "6th Floor, Global Business Park, near Jalandhar Bypass Chowk, Sarop Nagar",
    postalCode: "141008",
    phone: "+91 98889 89301",
    image: "/images/branch-jalandhar-bypass.jpg",
  },
  {
    slug: "pakhowal-road",
    area: "Pakhowal Road",
    city: "Ludhiana",
    status: "open",
    brand: "OZMO Gym",
    street: "Glamton Plaza, opposite Omaxe Flats, Pakhowal Road",
    postalCode: "142022",
    phone: "+91 98558 86565",
  },
  {
    slug: "jagraon",
    area: "Jagraon",
    city: "Jagraon",
    status: "open",
    brand: "OZMO Gym & Spa",
    street: "Dr Hari Singh Road, Atma Nagar, Karnail Gate Muhalla",
    postalCode: "142026",
    image: "/images/branch-jagraon.jpg",
  },

  { slug: "chandigarh-road", area: "Chandigarh Road", city: "Ludhiana", status: "soon" },
  { slug: "gill-road", area: "Gill Road", city: "Ludhiana", status: "soon" },
  { slug: "sahnewal", area: "Sahnewal", city: "Sahnewal", status: "soon" },
  { slug: "khanna", area: "Khanna", city: "Khanna", status: "soon" },
  { slug: "moga", area: "Moga", city: "Moga", status: "soon" },
];

export const openLocations = locations.filter((l) => l.status === "open");
export const soonLocations = locations.filter((l) => l.status === "soon");
/** Open branches with full details — these get a page at /locations/[slug]. */
export const detailedLocations = openLocations.filter((l) => l.street);

/** "Jagraon" rather than "Jagraon, Jagraon" when the branch area is the town itself. */
export const placeName = (l: Location) => (l.area === l.city ? l.area : `${l.area}, ${l.city}`);

export const locationTitle = (l: Location) =>
  l.area === l.city ? `OZMO Gym ${l.city}` : `OZMO Gym ${l.area}, ${l.city}`;
export const fullAddress = (l: Location) =>
  l.street ? `${l.street}, ${l.city}, Punjab ${l.postalCode ?? ""}`.trim() : `${l.area}, ${l.city}, Punjab`;
export const locationHref = (l: Location) => (l.street ? `/locations/${l.slug}` : "/locations");
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const mapSrc = (query: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`;
export const directionsHref = (l: Location) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    l.street ? `${l.brand ?? "OZMO Gym"} ${fullAddress(l)}` : `OZMO Gym ${l.area} ${l.city}`,
  )}`;

/* ------------------------------------------------------------------ */
/* Brand numbers                                                       */
/* ------------------------------------------------------------------ */

export const stats = [
  { value: 10000, suffix: "+", label: "Members trained" },
  { value: openLocations.length, suffix: "", label: "Gyms running" },
  { value: 50, suffix: "+", label: "Expert trainers" },
  { value: site.foundedYears, suffix: "+", label: "Years in fitness" },
];

export type Testimonial = { quote: string; name: string; role?: string; image?: string };

// Real member reviews only, in the member's own words and with their permission.
// The section is hidden while this list is empty; real transformations are shown instead.
export const testimonials: Testimonial[] = [];

export type Transformation = {
  /** Shown as the heading; leave out to show "Client transformation" (no names without consent). */
  name?: string;
  age?: number;
  duration?: string;
  weight: [number, number];
  bodyFat?: [number, number];
  before: string;
  after: string;
};

// Real OZMO client results only. Add more objects here as clients share photos and consent.
export const transformations: Transformation[] = [
  {
    weight: [90, 70],
    before: "/images/client-1-before.jpg",
    after: "/images/client-1-after.jpg",
  },
];

/* ------------------------------------------------------------------ */
/* FAQs                                                                */
/* ------------------------------------------------------------------ */

// Answers are drafts — review with OZMO before launch.
export const homeFaqs = [
  {
    q: "How much does an OZMO gym membership cost?",
    a: "Membership pricing depends on the branch, the services you choose and the plan duration. Call your nearest OZMO branch or send a membership enquiry and our team will walk you through the current plans.",
  },
  {
    q: "As a beginner, how can I find out which workout program is right for me?",
    a: "Every new member starts with a short assessment with one of our trainers. Based on your goals and fitness level they will recommend a program and show you how to use the equipment safely.",
  },
  {
    q: "Is my membership valid at all OZMO gyms?",
    a: `Memberships are issued by your home branch. Ask the front desk about multi-branch access across our ${openLocations.length} OZMO gyms.`,
  },
  {
    q: "What are OZMO's opening hours?",
    a: "All OZMO gyms are open from 5 a.m. to 11 p.m., Monday to Sunday.",
  },
  {
    q: "Does OZMO offer personal training?",
    a: "Yes. Personal training is available with our certified trainers, including tailored workout plans and progress tracking.",
  },
  {
    q: "Where are OZMO gyms located?",
    a: `We have ${openLocations.length} gyms running across Ludhiana and Jagraon — ${openLocations
      .map((l) => l.area)
      .join(", ")} — with new gyms opening soon in ${soonLocations.map((l) => l.area).join(", ")}.`,
  },
];

export const franchiseFaqs = [
  {
    q: "How much investment does an OZMO franchise need?",
    a: "Investment depends on the city, the size of the property and the format (gym, or gym & spa). Share your budget range in the form below and our franchise team will take you through the detailed financial model on a call.",
  },
  {
    q: "What is the expected return on investment?",
    a: "Returns depend on location, centre size, membership pricing and local demand. Use the calculator on this page to test your own numbers, then our team will walk you through the assumptions behind OZMO's model.",
  },
  {
    q: "Do I need a fitness background?",
    a: "No. We look for partners with business ownership drive, local market knowledge and commitment to member experience. OZMO trains your team and provides the operating playbook.",
  },
  {
    q: "What support will I receive before and after launch?",
    a: "Site selection, interior and equipment planning, staff hiring and training, launch marketing and grand-opening support — followed by ongoing audits, monthly business reviews and marketing campaigns.",
  },
  {
    q: "Will I need to hire my own staff?",
    a: "Yes, the team is employed by the franchise partner. We help you hire and we train and certify trainers to OZMO standards.",
  },
  {
    q: "What territory rights will I have?",
    a: "Territory is agreed before signing so partners are not competing with another OZMO in the same catchment. Our team will share the details for your city.",
  },
];

/* ------------------------------------------------------------------ */
/* Franchise                                                           */
/* ------------------------------------------------------------------ */

export const budgetRanges = ["Under ₹25 L", "₹25 L - ₹50 L", "₹50 L - ₹1 Cr", "Above ₹1 Cr"];

/**
 * Starting values for the franchise ROI calculator. These are illustrative
 * example inputs only — CONFIRM WITH OZMO before launch. Visitors can change all of them.
 */
export const roiDefaults = {
  investment: { value: 7500000, min: 3000000, max: 20000000, step: 500000 },
  members: { value: 400, min: 100, max: 1500, step: 25 },
  fee: { value: 2000, min: 800, max: 5000, step: 100 },
  costs: { value: 575000, min: 150000, max: 2000000, step: 25000 },
};

/* ------------------------------------------------------------------ */
/* Franchise terms                                                     */
/* ------------------------------------------------------------------ */
// DRAFT FIGURES — benchmarked against Punjab/North-India premium gym franchises.
// Every number below must be confirmed by OZMO before this page goes live.

export const franchiseGlance = [
  { label: "Business model", value: "FOFO", note: "Franchise owned, franchise operated" },
  { label: "Total investment", value: "₹50 L – ₹1.5 Cr", note: "Depends on format and city" },
  { label: "Area required", value: "3,000 – 10,000 sq ft", note: "Carpet area, commercial property" },
  { label: "Franchise fee", value: "₹5 L – ₹10 L", note: "One-time, by format" },
  { label: "Royalty", value: "5% of revenue", note: "Monthly, from month 4" },
  { label: "Expected payback", value: "24 – 36 months", note: "Indicative, not guaranteed" },
  { label: "Agreement term", value: "9 years", note: "Renewable" },
  { label: "Time to launch", value: "90 – 120 days", note: "From signing to opening" },
];

export const franchiseFormats = [
  {
    name: "OZMO Gym",
    tag: "Neighbourhood",
    area: "3,000 – 5,000 sq ft",
    investment: "₹50 L – ₹75 L",
    fee: "₹5 L",
    image: "/images/luxe-plate-rack.jpg",
    features: ["Strength & cardio floors", "Functional training zone", "Personal training", "Changing rooms & lockers"],
  },
  {
    name: "OZMO Gym & Spa",
    tag: "Most popular",
    area: "5,000 – 8,000 sq ft",
    investment: "₹75 L – ₹1.2 Cr",
    fee: "₹7.5 L",
    image: "/images/luxe-strength-floor.jpg",
    features: ["Everything in OZMO Gym", "Group class studio", "Steam & sauna", "Premium washrooms"],
  },
  {
    name: "OZMO Luxe",
    tag: "Flagship",
    area: "8,000 – 10,000+ sq ft",
    investment: "₹1.2 Cr – ₹1.5 Cr+",
    fee: "₹10 L",
    image: "/images/luxe-reception.jpg",
    features: ["Everything in Gym & Spa", "Luxury interiors & lounge", "Spa therapies", "Dedicated recovery zone"],
  },
];

/** Share of total investment, shown as a bar. */
export const investmentBreakdown = [
  { label: "Gym equipment", share: 40 },
  { label: "Interiors & fit-out", share: 30 },
  { label: "Franchise fee", share: 8 },
  { label: "Launch marketing", share: 7 },
  { label: "Working capital", share: 15 },
];

export const propertyChecklist = [
  "3,000+ sq ft carpet area on ground, first or second floor",
  "Main-road visibility with signage rights",
  "Parking for at least 25 cars and two-wheelers",
  "Clear ceiling height of 11 ft or more",
  "Dense residential or office catchment within 3 km",
  "Power load and water supply suitable for a gym & spa",
];

/** The three headline numbers in the franchise hero (DRAFT — confirm with OZMO). */
export const franchiseHighlights = [
  { value: "30–40%", label: "Return on investment", tone: "brand" },
  { value: "₹50 L", label: "Starting investment", tone: "dark" },
  { value: "100%", label: "Marketing support", tone: "brand" },
] as const;
