# pickletsclub.com

Public site for Picklets Club (pickleball bookings + coaching enquiries).

## Frontend

```bash
cd frontend
npm install
cp .env.example .env.local   # then fill in values
npm run dev
```

### Environment variables

| Variable | Required | Notes |
| --- | --- | --- |
| `SPORTSHUB_PARTNER_API_KEY` | For live bookings | Server-only SportsHub partner key. Without it, the home page shows sample sessions. |
| `NEXT_PUBLIC_FORMSPREE_ID` | For coaching form | Public Formspree form ID. Create a free form at [formspree.io](https://formspree.io), set the destination email in the Formspree dashboard, then put the ID from `https://formspree.io/f/<ID>` here. |

Copy `frontend/.env.example` to `frontend/.env.local` for local development. On Vercel (or similar), add the same keys in the project environment settings.

Coaching enquiries are delivered by Formspree’s free tier only — no CRM.
