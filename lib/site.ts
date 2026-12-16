// Site settings & content. Text comes from the Valorae company brief.
export const BRAND = process.env.NEXT_PUBLIC_BRAND || "Valorae";
export const CALC_URL = (process.env.NEXT_PUBLIC_CALCULATOR_URL || "https://bridal-profile-production.up.railway.app").replace(/\/$/, "");
export const FEEDBACK_API = `${CALC_URL}/api/feedback`;
export const HANDLE = (process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || "hov_valorae").replace(/^@/, "");
export const IG_URL = `https://instagram.com/${HANDLE}`;
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "houseofvalestra@gmail.com";

// Optional: a WhatsApp number (e.g. 923001234567) shows "Ask on WhatsApp" buttons.
export const WHATSAPP = (process.env.NEXT_PUBLIC_WHATSAPP || "").replace(/[^\d]/g, "");
export const waLink = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
export const REPLY_TIME = process.env.NEXT_PUBLIC_REPLY_TIME || "24 hours";

// Proof and investor facts. Leave a value empty ("") to hide it until it's confirmed.
export const FACTS = {
  boutiques: "3",
  brides: process.env.NEXT_PUBLIC_BRIDES_COUNT || "",
  introductions: process.env.NEXT_PUBLIC_INTRODUCTIONS || "",
  orders: process.env.NEXT_PUBLIC_ORDERS || "",
  market: process.env.NEXT_PUBLIC_MARKET || "",
  raising: process.env.NEXT_PUBLIC_RAISING || "",
};
