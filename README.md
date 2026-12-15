# pickletsclub.com

Public site for Picklets Club (pickleball bookings + coaching enquiries).

## Frontend

```bash
cd frontend
npm install
cp .env.example .env.local   # optional — only needed for SportsHub bookings / Formspree override
npm run dev
```

### Environment variables

| Variable | Required | Notes |
| --- | --- | --- |
| `SPORTSHUB_PARTNER_API_KEY` | For live bookings | Server-only SportsHub partner key. Without it, the home page shows sample sessions. |
| `NEXT_PUBLIC_FORMSPREE_ID` | Optional override | Public Formspree form ID. If unset, the coaching form uses the hardcoded default `xwlbbnwl`. |

#### Coaching form (Formspree)

Endpoint: `https://formspree.io/f/xwlbbnwl`

The form ID **`xwlbbnwl` is hardcoded by design** in the coaching form so production works with no Vercel environment variable. You do **not** need to set `NEXT_PUBLIC_FORMSPREE_ID` on Vercel for the form to work.

Optional override (local or Vercel) if you need a different Formspree form:

```bash
NEXT_PUBLIC_FORMSPREE_ID=some-other-id
```

Destination email is configured in the [Formspree dashboard](https://formspree.io) for that form (not in this repo). After first submit, Formspree may require you to confirm the destination email before deliveries arrive.

Coaching enquiries are delivered by Formspree’s free tier only — no CRM.
