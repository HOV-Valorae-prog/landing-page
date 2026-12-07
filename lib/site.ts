// Edit these in Railway Variables (or here) — no code changes needed.
export const BRAND = process.env.NEXT_PUBLIC_BRAND || "HOV Valorae";
export const CALC_URL = (process.env.NEXT_PUBLIC_CALCULATOR_URL || "https://bridal-profile-production.up.railway.app").replace(/\/$/, "");
export const FEEDBACK_API = `${CALC_URL}/api/feedback`;
export const HANDLE = (process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || "hov_valorae").replace(/^@/, "");
export const IG_URL = `https://instagram.com/${HANDLE}`;

export const PARTNERS = [
  {
    mono: "NC",
    name: "Naz Couture",
    role: "Couture partner",
    text: "Where your style plan becomes a made-for-you outfit — silhouettes, necklines and finishing crafted around you.",
  },
  {
    mono: "AM",
    name: "Azam Market",
    role: "Fabric & textile partner",
    text: "Lahore's legendary cloth market — the silks, tissues, laces and embellishments to bring your colour palette to life.",
  },
];
