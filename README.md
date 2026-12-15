# pickletsclub.com

Public site for Picklets Club (pickleball bookings + coaching enquiries).

## Frontend

```bash
cd frontend
npm install
cp .env.example .env.local   # then adjust values if needed
npm run dev
```

### Environment variables

| Variable | Required | Notes |
| --- | --- | --- |
| `SPORTSHUB_PARTNER_API_KEY` | For live bookings | Server-only SportsHub partner key. Without it, the home page shows sample sessions. |
| `NEXT_PUBLIC_FORMSPREE_ID` | For coaching form | Public Formspree form ID. Posts to `https://formspree.io/f/<ID>`. |

#### Coaching form (Formspree)

Testing form endpoint: `https://formspree.io/f/mdezzlww`

```bash
NEXT_PUBLIC_FORMSPREE_ID=mdezzlww
```

Destination email is configured in the [Formspree dashboard](https://formspree.io) for that form (not in this repo). After first submit, Formspree may require you to confirm the destination email before deliveries arrive.

**Vercel:** Project Settings → Environment Variables → add `NEXT_PUBLIC_FORMSPREE_ID` = `mdezzlww` for Preview and Production (and Development if you use `vercel dev`). Redeploy after saving so the client bundle picks it up.

Copy `frontend/.env.example` to `frontend/.env.local` for local development.

Coaching enquiries are delivered by Formspree’s free tier only — no CRM.
