// Site settings & content. Text comes from the Valorae company brief.
export const BRAND = process.env.NEXT_PUBLIC_BRAND || "Valorae";
export const CALC_URL = (process.env.NEXT_PUBLIC_CALCULATOR_URL || "https://bridal-profile-production.up.railway.app").replace(/\/$/, "");
export const FEEDBACK_API = `${CALC_URL}/api/feedback`;
export const HANDLE = (process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || "hov_valorae").replace(/^@/, "");
export const IG_URL = `https://instagram.com/${HANDLE}`;
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "houseofvalestra@gmail.com";

export type Status = "Pilot" | "Live tool" | "In development" | "Initial rollout" | "Expansion" | "Future" | "Long-term";
export const PHASE: Record<Status, "now" | "next" | "later"> = {
  Pilot: "now", "Live tool": "now", "Initial rollout": "now",
  "In development": "next", Expansion: "next",
  Future: "later", "Long-term": "later",
};

export const VERTICALS: { name: string; text: string; status: Status; link?: string }[] = [
  { name: "Bridal Discovery & Matching", text: "Connects brides with suitable boutiques based on budget, outfit requirements, style and timeline.", status: "Pilot" },
  { name: "Retail & Business Enablement", text: "Helps traditional boutiques and bridal businesses improve digital visibility, customer acquisition and business connectivity.", status: "Initial rollout" },
  { name: "Style Guide Calculator", text: "Technology-assisted styling using body measurements, silhouette classification, flare recommendations and skin-tone analysis.", status: "Live tool", link: "__CALC__" },
  { name: "Bridal Profile", text: "A digital profile capturing a bride's preferences, requirements, measurements and shopping needs for more relevant recommendations.", status: "In development" },
  { name: "Couture & Designer Network", text: "Connects brides with established and emerging bridal designers and couture houses.", status: "Expansion" },
  { name: "Fabric Sourcing", text: "Connects customers and designers with fabric suppliers and textile businesses.", status: "Future" },
  { name: "Artisan Network", text: "Brings zardozi, dabka, naqshi, tilla and threadwork artisans into the wider digital ecosystem.", status: "Future" },
  { name: "Training & Skill Development", text: "Training to support artisan development, digital literacy, entrepreneurship and better business practices.", status: "Long-term" },
  { name: "Exports & International Reach", text: "Digital access to Pakistani bridal craftsmanship and couture for customers around the world.", status: "Long-term" },
];

export const IMPACT = [
  { k: "A", t: "Digital transformation of traditional businesses", d: "Bringing conventional bridal boutiques into a structured digital ecosystem, encouraging technology adoption and reducing the inefficiencies of fragmented discovery." },
  { k: "B", t: "Women-led entrepreneurship", d: "Supporting women-owned and women-led bridal businesses with wider customer reach, digital business tools and commercial networks." },
  { k: "C", t: "Artisan & craft preservation", d: "Creating digital visibility for traditional Pakistani craftsmanship and supporting the commercial sustainability of heritage embroidery and embellishment." },
  { k: "D", t: "SME development", d: "A structured channel for customer introductions that helps independent boutiques compete and adopt digital business practices." },
  { k: "E", t: "Export potential", d: "Building digital access for overseas customers and international visibility for Pakistani designers, artisans and textiles." },
  { k: "F", t: "Digital skills & capacity building", d: "Encouraging digital literacy among traditional businesses and exploring training for artisans and small-business owners." },
];

export const REVENUE = [
  { t: "Transaction commission", d: "Commission on orders generated through Valorae." },
  { t: "Select partner subscription", d: "Optional monthly partnership fee for select boutiques." },
  { t: "Emerging partner model", d: "Lead-based commercial arrangement for emerging businesses." },
  { t: "Premium business visibility", d: "Future paid promotional opportunities.", future: true },
  { t: "Digital services", d: "Future styling and technology-enabled services.", future: true },
];

export const SEEKING = [
  { t: "Startup incubation", d: "Institutional support, mentorship, technical guidance and access to the startup ecosystem." },
  { t: "Seed funding", d: "For technology development, product refinement, operational infrastructure and market expansion." },
  { t: "Strategic partnerships", d: "With bridal boutiques, designers, textile businesses, artisan networks and industry stakeholders." },
  { t: "Technical partnerships", d: "For AI integration, platform scalability, data infrastructure and digital product development." },
  { t: "Government collaboration", d: "Digitalisation, SME development and women-led entrepreneurship initiatives." },
];

export const PARTNERS = [
  { mono: "NC", name: "Naz Couture", role: "Official partner", text: "Bridal couture and boutique partner, with a 90-day pilot proposal.", link: "https://instagram.com/naz_couture_official", linkText: "@naz_couture_official" },
  { mono: "AM", name: "Azam Market, Lahore", role: "Industry network", text: "Boutique onboarding and industry network in one of Lahore's best-known textile markets." },
];
