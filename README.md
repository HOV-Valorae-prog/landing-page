# HOV Valorae — landing page

The brand's landing page: About us, Vision & mission, Partners, and a feedback
form. Feedback is sent to the Bridal Profile app and appears in its `/admin`
under **Feedback → From landing page**.

## Settings (Railway → Variables, all optional)

| Variable | Default |
|---|---|
| `NEXT_PUBLIC_BRAND` | `HOV Valorae` |
| `NEXT_PUBLIC_CALCULATOR_URL` | `https://bridal-profile-production.up.railway.app` |
| `NEXT_PUBLIC_INSTAGRAM_HANDLE` | `hov_valorae` |

`NEXT_PUBLIC_*` values are built into the page, so redeploy after changing them.
Partner names and descriptions live in `lib/site.ts`.

## Run locally

```bash
npm install
npm run dev
```
