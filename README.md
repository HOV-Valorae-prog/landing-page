# Valorae — company website

Valorae's company website for investors, government bodies and partners:
the opportunity, the 9-vertical ecosystem, national impact, business model,
what we're seeking, leadership & partners, and a contact form.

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

`NEXT_PUBLIC_*` values are built into the page, so redeploy after changing them.
All text (verticals, impact, revenue, partners) lives in `lib/site.ts` and `app/page.tsx`.

## Run locally

```bash
npm install
npm run dev
```
