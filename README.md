# Elewell Sales Funnel

React + Vite + TypeScript checkout funnel for Elewell GLP-1 weight-loss treatments. Guides patients through intake, payment, and order confirmation.

## Features

- Landing page and health questionnaire
- Semaglutide and Tirzepatide product catalog
- Coupon code validation
- Payment checkout with shipping address and Google Places autocomplete
- Order submission and thank-you page
- Legal pages (Terms, Privacy, CCPA, Telehealth Consent, Returns)
- FAQ page

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 18 |
| Build tool | Vite 5 |
| Language | TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| Routing | React Router v6 (`basename`: `/v1`) |
| HTTP | Axios |
| Forms | React Hook Form + Zod |
| Data fetching | TanStack React Query |

## Prerequisites

- Node.js 18 or later
- npm

## Getting Started

```bash
git clone https://github.com/shiv-dev-01/elewell00.git
cd elewell00
npm install
npm run dev
```

The dev server runs at `http://localhost:8080` by default.

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run build:dev` | Development-mode build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── components/     # UI components (shadcn/ui, layout, forms)
├── hooks/          # Custom React hooks
├── lib/            # Utilities and helpers
├── pages/          # Route pages (Questionnaire, Payment, ThankYou, etc.)
├── App.tsx         # Router and providers
└── main.tsx        # App entry point
```

## API Configuration

Backend API base URL:

```
https://panel.whitelabelmd.com/elewell
```

Key endpoints used by the app:

| Endpoint | Purpose |
|----------|---------|
| `/api/get_all_sema` | Fetch Semaglutide products |
| `/api/get_all_tirz` | Fetch Tirzepatide products |
| `/api/member_view` | Member pricing lookup |
| `/wlmdbackend/api/check_coupons_v3` | Validate coupon codes |
| `/api/createOrder_test` | Submit order after payment |

Additional third-party services: Google Maps Places (address autocomplete), Countries Now API (US states list).

## Production Build

```bash
npm run build
```

Deploy the contents of the `dist/` folder to your static host. The app is configured with `base: "/v1/"` in `vite.config.ts`.

## Environment Variables

Create a `.env` file locally (never commit it):

| Variable | Description |
|----------|-------------|
| `VITE_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key for payments |
