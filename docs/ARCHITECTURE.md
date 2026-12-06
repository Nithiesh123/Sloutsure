# SlotSure — System Architecture, Database Schema & API Plan

SlotSure is a multi-tenant SaaS appointment booking, CRM, and payment collection platform for Indian service businesses (`INR ₹`, `Asia/Kolkata`).

---

## 1. System Architecture

- **Frontend (Client SPA)**: Pure HTML5, Tailwind CSS v4, Vanilla JavaScript ES Modules, Chart.js, and Lucide Icons. Zero frontend framework overhead (no React, Angular, or Vue). Uses History API client routing (`/` through `/privacy`) backed by Express SPA fallback.
- **Backend (REST API & SSR Shell)**: Node.js + Express.js (`server.ts` mounting Vite in development and serving `/dist` in production) with modular `server/` layers: `config/`, `models/`, `middleware/`, `validators/`, `services/`, `controllers/`, `routes/`, `utils/`.
- **Persistence & Multi-Tenancy**: MongoDB + Mongoose with `businessId` tenant scoping enforced at the middleware and repository/query layer on every tenant-owned collection.
- **Dual-Flow Payment Architecture (Razorpay)**:
  1. **SaaS Subscription Billing (`SlotSure <- Business`)**: Razorpay Subscriptions & Plan Billing (`Starter ₹299/mo` with 7-day free trial, `Growth ₹599/mo` and `Business ₹1,199/mo` direct paid billing, annual 20% discount).
  2. **Customer Booking Payments (`Business <- Customer`)**: Separate merchant/Route settlement flow (`linkedAccountId` / business-owned Razorpay merchant configuration) so customer booking revenue never mixes with SlotSure SaaS subscription revenue.
- **Security Layer**: HTTP-only `SameSite=Lax` JWT cookies, bcrypt (cost 12), RBAC (`OWNER`, `MANAGER`, `STAFF`, `CUSTOMER`, `SUPER_ADMIN`), rate limiting, Helmet CSP/headers, Mongoose sanitize, HMAC-SHA256 Razorpay signature & idempotent webhook verification (`WebhookEvent`), and `AuditLog` ledger.

---

## 2. Database Schema (14 Mongoose Collections)

| Collection | Key Fields & Relationships | Indexes & Policies |
|---|---|---|
| `User` | `fullName`, `email`, `phone`, `passwordHash`, `role`, `isEmailVerified`, `status` (`ACTIVE`/`SUSPENDED`/`DELETED`), `resetTokenHash` | Unique: `email`, `phone` |
| `Business` | `ownerId` -> `User`, `name`, `slug`, `category`, `timezone` (`Asia/Kolkata`), `currency` (`INR`), `logoUrl`, `razorpayLinkedAccountId`, `status` | Unique: `slug`; Index: `ownerId` |
| `BusinessMembership` | `businessId` -> `Business`, `userId` -> `User`, `role` (`OWNER`/`MANAGER`/`STAFF`), `permissions[]`, `invitedBy` | Unique Compound: `(businessId, userId)` |
| `Service` | `businessId`, `name`, `description`, `durationMinutes`, `priceInr`, `depositType` (`FULL`/`PARTIAL`/`NONE`), `depositAmountInr`, `isActive` | Compound: `(businessId, isActive)` |
| `Staff` | `businessId`, `userId` -> `User`, `displayName`, `specialization`, `serviceIds[]`, `isBookable` | Compound: `(businessId, isBookable)` |
| `Availability` | `businessId`, `staffId` (nullable for business-wide), `weeklySchedule[]`, `holidays[]`, `advanceBookingHours`, `cancellationWindowHours` | Compound: `(businessId, staffId)` |
| `Customer` | `businessId`, `userId` (optional), `name`, `email`, `phone`, `totalBookings`, `totalSpentInr`, `lastAppointmentAt`, `internalNotes` | Unique Compound: `(businessId, phone)` |
| `Booking` | `businessId`, `customerId`, `serviceId`, `staffId`, `startTimeUtc`, `endTimeUtc`, `status` (`Pending`/`Confirmed`/`Completed`/`Cancelled`/`No-show`/`Refund pending`/`Refunded`), `paymentStatus`, `totalAmountInr`, `paidAmountInr` | Unique Partial/Slot Guard: `(businessId, staffId, startTimeUtc)` for active bookings |
| `SubscriptionPlan` | `code` (`STARTER`/`GROWTH`/`BUSINESS`), `name`, `monthlyPriceInr`, `annualPriceInr`, `trialDays` (`7` for Starter, `0` for Growth/Business), `entitlements{}` | Unique: `code` |
| `Subscription` | `businessId`, `planId`, `billingCycle` (`MONTHLY`/`ANNUAL`), `status` (`TRIALING`/`ACTIVE`/`PAST_DUE`/`GRACE`/`CANCELLED`/`EXPIRED`), `trialEndsAt`, `currentPeriodEnd`, `graceEndsAt`, `razorpaySubscriptionId` | Unique: `businessId`; Index: `status` |
| `Payment` | `businessId`, `flowType` (`SAAS_SUBSCRIPTION`/`BOOKING_PAYMENT`), `bookingId` (nullable), `subscriptionId` (nullable), `amountInr`, `status`, `gatewayOrderId`, `gatewayPaymentId`, `gatewaySignatureVerified`, `refundId` | Unique: `gatewayPaymentId` (sparse); Compound: `(businessId, flowType, createdAt)` |
| `Notification` | `businessId`, `channel` (`EMAIL`/`WHATSAPP`), `eventType`, `recipient`, `providerMessageId`, `status` (`QUEUED`/`SENT`/`FAILED`), `errorMessage` | Compound: `(businessId, createdAt)` |
| `AuditLog` | `businessId` (nullable for platform), `actorUserId`, `actorRole`, `action`, `targetModel`, `targetId`, `metadata`, `ipAddress` | Compound: `(businessId, createdAt)` |
| `WebhookEvent` | `provider` (`RAZORPAY`), `eventId`, `eventType`, `signatureValid`, `payloadHash`, `processedAt`, `status` | Unique: `(provider, eventId)` (Idempotency guard) |

---

## 3. REST API Route Plan

### Public & Health
- `GET /api/health` — Service status & uptime check
- `POST /api/public/contact` — Contact form inquiry submission
- `GET /api/public/book/:slug` — Business public booking profile, services, staff
- `GET /api/public/book/:slug/slots` — Available slots for `serviceId`, `staffId`, `date` (IST)
- `POST /api/public/book/:slug` — Create booking + Razorpay booking order (transactional)

### Auth & Account (`/api/auth`)
- `POST /api/auth/register` — Create owner account + isolated Business workspace + Subscription (7-day trial on Starter ₹299 only)
- `POST /api/auth/login` — Issue HTTP-only JWT cookies
- `POST /api/auth/logout` — Clear session cookies
- `POST /api/auth/verify-email` — Verify email token
- `POST /api/auth/forgot-password` & `POST /api/auth/reset-password`
- `GET /api/auth/me`, `PATCH /api/auth/profile`, `PATCH /api/auth/password`, `DELETE /api/auth/account`

### Tenant Workspace (`/api/tenant/...` — protected by `requireAuth`, `requireTenant`, `requireRole`, `requireEntitlement`)
- `GET /api/tenant/dashboard/summary?range=today|week|month|custom` — Real aggregated KPIs + Chart.js series
- `CRUD /api/tenant/services`, `/api/tenant/staff`, `/api/tenant/availability`
- `CRUD /api/tenant/bookings` (`PATCH /:id/status`, `PATCH /:id/reschedule`, `POST /:id/cancel`)
- `CRUD /api/tenant/customers` + `GET /api/tenant/customers/export.csv` + `POST /:id/notes`
- `GET /api/tenant/subscription`, `POST /api/tenant/subscription/checkout`, `POST /api/tenant/subscription/change-plan`, `POST /api/tenant/subscription/cancel`
- `GET /api/tenant/payments`, `POST /api/tenant/payments/verify-booking`, `POST /api/tenant/payments/:id/refund`

### Webhooks & Super Admin
- `POST /api/webhooks/razorpay` — Raw-body HMAC verification + idempotent `WebhookEvent` handling
- `/api/admin/*` (`SUPER_ADMIN` only): `GET /overview`, `GET/PATCH /businesses`, `GET/PATCH /users`, `GET/PATCH /plans`, `GET /payments`, `GET /audit-logs`

---

## 4. Project Folder Structure

```text
/
├── index.html                  # HTML5 entry shell
├── server.ts                   # Express + Vite middleware / production static server
├── src/
│   ├── css/app.css             # Tailwind v4 + custom design tokens & typography
│   ├── assets/images/          # Generated local visual assets
│   ├── js/
│   │   ├── main.js             # Router, layout mounting, Lucide icon hydration
│   │   ├── data/               # Pricing plans, industry showcases, FAQ & demo preview datasets
│   │   ├── components/         # Navbar, Footer, DashboardPreview (Chart.js), PricingSection, FaqSection
│   │   ├── pages/              # Home, Features, Pricing, About, Contact, Auth pages, Legal pages
│   │   └── utils/              # Formatting (INR/IST), validation rules & unit tests
├── server/                     # Backend modules (config, models, controllers, routes, middleware, services)
└── docs/ARCHITECTURE.md
```
