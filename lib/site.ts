// Site settings & content.
// Facts left empty ("") are hidden on the page until you fill them in.
export const BRAND = process.env.NEXT_PUBLIC_BRAND || "Valorae";
export const CALC_URL = (process.env.NEXT_PUBLIC_CALCULATOR_URL || "https://bridal-profile-production.up.railway.app").replace(/\/$/, "");
export const FEEDBACK_API = `${CALC_URL}/api/feedback`;
export const HANDLE = (process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || "hov_valorae").replace(/^@/, "");
export const IG_URL = `https://instagram.com/${HANDLE}`;
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "houseofvalestra@gmail.com";
// WhatsApp number in international format, digits only (e.g. 923001234567). Empty hides the WhatsApp button.
export const WHATSAPP = (process.env.NEXT_PUBLIC_WHATSAPP || "").replace(/\D/g, "");
export const WHATSAPP_URL = WHATSAPP ? `https://wa.me/${WHATSAPP}` : "";

// Facts still to be supplied. Leave a value empty and the line is left out, so nothing unconfirmed is shown.
export const FACTS = {
  boutiques: "3",
  brides: "",         // how many brides have used the style tool, e.g. "120"
  introductions: "",  // introductions made, e.g. "40"
  orders: "",         // orders placed through Valorae, e.g. "6"
  market: "",         // market size and source, e.g. "Rs. X bn a year (Source, 2025)"
  raising: "",        // e.g. "Rs. 10m to onboard 50 boutiques by June 2027"
  replyTime: "",      // e.g. "one working day"
  heroImage: "",      // a photo in /public, e.g. "/hero.jpg". Empty shows the ecosystem diagram.
  founderPhoto: "",   // e.g. "/namirah.jpg". Empty shows initials.
  founderStory: "",   // 3–4 sentences from Namirah on her background and the problem she saw
  boutiqueQuote: "",  // quote from a pilot boutique
  boutiqueQuoteBy: "",// e.g. "Name, Boutique"
};

export const FOUNDER = { name: "Namirah Islam", initials: "NI", role: "Founder & Chief Executive Officer" };

// Who the contact form is for. Each button on the page opens the form with one of these selected.
export const AUDIENCES = [
  { id: "bride", label: "I'm a bride" },
  { id: "boutique", label: "I own a boutique" },
  { id: "investor", label: "I'm an investor" },
  { id: "other", label: "Something else" },
] as const;
export type Audience = (typeof AUDIENCES)[number]["id"];
