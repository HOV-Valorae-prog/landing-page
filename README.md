# Valorae — company website

Valorae's website. It leads with brides, then boutiques, then investors:
top of page, proof strip, for brides, for boutiques, for investors, founder,
and a contact form. Each button opens the form with the right option selected
(links like `#contact-bride`, `#contact-boutique`, `#contact-investor`).

Messages from the contact form appear in the Bridal Profile `/admin` under
**Feedback → From Valorae website**. With `DATABASE_URL` set (the same Neon
database as the Bridal Profile app) they are saved directly; without it they
are forwarded to the Bridal Profile app's feedback API.

## Settings (Railway → Variables, all optional)

| Variable | Default |
|---|---|
| `NEXT_PUBLIC_BRAND` | `Valorae` |
| `NEXT_PUBLIC_CALCULATOR_URL` | `https://bridal-profile-production.up.railway.app` |
| `NEXT_PUBLIC_INSTAGRAM_HANDLE` | `hov_valorae` |
| `DATABASE_URL` | (optional; same value as the Bridal Profile app) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | (none; shown in Contact if set) |
| `NEXT_PUBLIC_WHATSAPP` | (none; digits like `923001234567`. Shows the "Ask on WhatsApp" button) |

`NEXT_PUBLIC_*` values are built into the page, so redeploy after changing them.
Page text lives in `app/page.tsx`. Facts that are still to be confirmed
(brides served, introductions, orders, market size, amount raising, reply time,
founder story and photo, boutique quote, hero photo) live in `FACTS` in
`lib/site.ts`. Any left empty are hidden on the page.

## Run locally

```bash
npm install
npm run dev
```
