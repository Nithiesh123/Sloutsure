# SlotSure

Multi-tenant appointment booking, customer CRM, and Razorpay payment collection SaaS built for service businesses in India (`INR ₹`, `Asia/Kolkata`).

## Tech Stack
- **Frontend**: HTML5, Tailwind CSS v4, Vanilla JavaScript (ES Modules), Chart.js, Lucide Icons (no React/Angular/Vue).
- **Backend**: Node.js, Express.js (with Vite middleware in dev).
- **Planned Persistence & Payments (Phases 2–8)**: MongoDB + Mongoose, JWT HTTP-only cookies, Razorpay Dual-Flow Payments, Nodemailer + WhatsApp Business API.

## Development Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts
- `npm run dev` — Start Express + Vite dev server on port 3000
- `npm run build` — Build frontend bundle into `dist/`
- `npm test` — Run unit tests (`node:test` via `tsx`)
- `npm run lint` — TypeScript check

See `docs/ARCHITECTURE.md` for the full database schema, multi-tenant architecture, and REST API route specification.
