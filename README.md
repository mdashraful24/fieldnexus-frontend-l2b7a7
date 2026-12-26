# Field Nexus — Frontend

<div align="center">
  <img height="500" src="https://drive.google.com/uc?export=view&id=1VUnNZWJokUwf-CcTH5PbyV-f20BeIp-z" alt="FixItNow" />
</div>

**Field Nexus** is a **B2B multi-vendor field service management platform**. It sits between a large enterprise that needs technicians dispatched to customer homes and offices, and the network of **subcontractor vendor companies** that employ those technicians.

The frontend is the complete web client for the platform: a public marketing site and vendor directory, a full authentication system, and four role-based dashboards that manage the lifecycle of a field service job — from a customer's service request, through admin approval and technician assignment, to completion, feedback, and **bKash** payment/refund.

> Instead of a company manually juggling hundreds of technicians with phone calls and paper files, Field Nexus provides a single hub where jobs are created, assigned, tracked, completed, and paid — end to end.

**Live backend API:** <https://fieldnexus-backend.vercel.app>

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Key Features](#key-features)
- [Dependencies](#dependencies)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Roles & Access Control](#roles--access-control)
- [Work Order Lifecycle](#work-order-lifecycle)
- [Metadata & SEO](#metadata--seo)
- [API Integration](#api-integration)
- [Deployment](#deployment)
- [Relevant Links](#relevant-links)

---

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | **Next.js 16** (App Router, static export) |
| UI Library | **React 19.2** + **React Compiler** enabled |
| Language | **TypeScript 5** (strict mode) |
| Styling | **Tailwind CSS v4** (CSS-first config) + `tw-animate-css` |
| Component System | **shadcn/ui** (`base-nova` style) on **Base UI** primitives |
| Server State | **TanStack Query v5** |
| Forms & Validation | **TanStack Form v1** + **Zod v4** |
| HTTP Client | **ofetch** (`credentials: "include"`, httpOnly cookie session) |
| Authentication | Email/password + **Google OAuth 2.0** (`@react-oauth/google`), OTP flows |
| Local Persistence | **Dexie** (IndexedDB) for offline queue support |
| Charts | **Recharts v3** (wrapped via shadcn `chart.tsx`) |
| Animation | **GSAP 3** |
| Carousel | **Embla Carousel** |
| Icons | **Lucide React** |
| Class Utilities | `cn` + **class-variance-authority** |
| Linting & Formatting | **Biome 2.4** |
| Package Manager | **Bun 1.4.2** |
| Deployment | Static export (`output: "export"`) → any static host |

---

## Key Features

### Public Site
- **Marketing landing page** — hero, stats, how-it-works, features, and CTA sections
- **About Us** — company story, values, roles, and an animated walkthrough
- **Vendor directory** — search, filter, and paginate approved vendors publicly
- **Vendor profile pages** — detailed public view per vendor
- **Legal pages** — Terms of Service, Privacy Policy, and Security overview with an in-page table of contents

### Authentication
- Customer registration with **6-digit email OTP verification** and resend-OTP support
- Login with **email/password** or **Google sign-in**
- Google sign-in uses a custom button to open Google's One Tap prompt; configure the frontend and backend client IDs to the same OAuth web client
- **Forgot password** → OTP → **reset password** flow, with resend-OTP support
- Technician job **application** form (public, with resume upload)
- Session handled via **httpOnly cookies**; no tokens in `localStorage`
- Current-user session resolved through a `["USER"]` TanStack Query with `retry: false`

### Customer Dashboard
- Overview with active work orders, status breakdown, and notifications
- **Book a service** — create work orders with category, priority, and scheduling
- **Payment history** — payments and refunds table with status badges
- Profile editing with Cloudinary-backed picture upload

### Technician Dashboard
- **Assigned jobs** list with accept / reject assignment actions
- Advance jobs through the status machine (`ACCEPTED → EN_ROUTE → IN_PROGRESS → COMPLETED`)
- **Service reports** — description, parts used, and hours worked
- Read-only **payments** view for assigned jobs
- In-app **notifications**

### Admin Dashboard
- **Overview KPIs** — totals and status distribution across customers, technicians, vendors, and work orders
- **User management** — tabbed tables, search, pagination, bulk actions, block / unblock / delete / **restore**
- **Vendor management** — create, update, status badges, soft delete & restore, and a **performance analytics** modal
- **Vendor teams** — add / remove / restore technician members
- **Technician approval** — review, approve, or reject technician applications
- **Work order management** — create, update, status transitions, technician assignment
- **Audit logs** — filterable trail by action and entity

### Super Admin Dashboard
- Full **admin account** management — create, block, unblock, delete, restore
- **Reset admin passwords** and **change admin emails** via popovers
- Combined with the Admin sidebar for platform-wide control

### Cross-Cutting
- **Role-aware navigation** — each role sees only its own sidebar routes
- **Optimistic locking** — work order status updates send the current `version` to prevent lost updates
- **Reusable data tables** — search with debounce, sorting, pagination, bulk selection, loading skeletons
- **Route-level error boundaries** on every admin surface with friendly recovery messaging
- **Suspense + skeleton loading states** across all data-heavy screens
- **Offline request queue** support using IndexedDB

---

## Dependencies

### `dependencies`

| Package | Version | Purpose |
|---------|---------|---------|
| `next` | `16.3.4` | App Router framework, static export |
| `react` / `react-dom` | `19.2.8` | UI runtime |
| `@base-ui/react` | `^1.8.0` | Unstyled accessible primitives (shadcn base) |
| `shadcn` | `^4.21.0` | shadcn/ui CLI + component registry |
| `class-variance-authority` | `^0.7.1` | Variant-based component styling |
| `cn` | `^0.2.6` | Conditional class name merging |
| `tw-animate-css` | `^1.4.0` | Tailwind animation utilities |
| `@tanstack/react-query` | `^5.102.8` | Server state, caching, mutations |
| `@tanstack/react-form` | `^1.33.5` | Form state management |
| `zod` | `^4.6.1` | Schema validation for forms |
| `ofetch` | `^1.5.1` | HTTP client for the backend API |
| `@react-oauth/google` | `^0.13.5` | Google Identity Services / One Tap |
| `dexie` | `^4.4.6` | IndexedDB persistence for offline features |
| `recharts` | `^3.10.1` | Chart primitives |
| `gsap` | `^3.15.0` | Animations |
| `embla-carousel-react` | `^8.6.0` | Carousel primitives |
| `embla-carousel-autoplay` | `^8.6.0` | Carousel autoplay |
| `input-otp` | `^1.5.0` | OTP / PIN input component |
| `lucide-react` | `^1.44.0` | Icon set |

### `devDependencies`

| Package | Version | Purpose |
|---------|---------|---------|
| `typescript` | `^5` | Type checking (`strict: true`) |
| `tailwindcss` + `@tailwindcss/postcss` | `^4` | Styling engine and PostCSS plugin |
| `@biomejs/biome` | `2.4.2` | Linter + formatter |
| `babel-plugin-react-compiler` | `1.0.0` | React Compiler transform |
| `@types/node`, `@types/react`, `@types/react-dom` | `^20`, `^19` | Type declarations |

---

## Getting Started

### Prerequisites

- **Node.js 20.9+** — <https://nodejs.org>
- **Bun 1.4.2** (recommended, this project's package manager) — <https://bun.sh>
- **The Field Nexus backend running locally** on port `5000` — see the [backend repo](https://github.com/mdashraful24/fieldnexus-backend-l2b7a6)

### 1. Clone the repository

```bash
git clone https://github.com/mdashraful24/fieldnexus-frontend-l2b7a7.git
cd fieldnexus-frontend-l2b7a7
```

### 2. Install dependencies

```bash
bun install
```

Note: `bun.lock` is the committed lockfile. Use Bun for installs and scripts.

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-oauth-client-id.apps.googleusercontent.com

# Optional: role-wise quick login buttons on /login (use test accounts only)
NEXT_PUBLIC_QUICK_LOGIN_SUPER_ADMIN_EMAIL=your-super-admin-email
NEXT_PUBLIC_QUICK_LOGIN_SUPER_ADMIN_PASSWORD=your-super-admin-password
NEXT_PUBLIC_QUICK_LOGIN_ADMIN_EMAIL=your-admin-email
NEXT_PUBLIC_QUICK_LOGIN_ADMIN_PASSWORD=your-admin-password
NEXT_PUBLIC_QUICK_LOGIN_TECHNICIAN_EMAIL=your-technician-email
NEXT_PUBLIC_QUICK_LOGIN_TECHNICIAN_PASSWORD=your-technician-password
NEXT_PUBLIC_QUICK_LOGIN_CUSTOMER_EMAIL=your-customer-email
NEXT_PUBLIC_QUICK_LOGIN_CUSTOMER_PASSWORD=your-customer-password
```

`NEXT_PUBLIC_API_URL` is required. Google sign-in requires `NEXT_PUBLIC_GOOGLE_CLIENT_ID` and a matching backend `GOOGLE_CLIENT_ID`; without the frontend ID, the Google button is not rendered. Quick-login buttons appear only when both the email and password for a role are set.

> **Security:** `NEXT_PUBLIC_*` values are included in browser code. Never place production credentials or secrets in these variables; quick-login values should only be test-account credentials.

### 4. Start the backend

Start the Field Nexus backend so it is reachable at `http://localhost:5000/api/v1`. See the [backend setup instructions](https://github.com/mdashraful24/fieldnexus-backend-l2b7a6).

### 5. Run the development server

```bash
bun run dev
```

Open <http://localhost:3000> in your browser.

### 6. Build for production

```bash
bun run build     # static export written to ./out
```

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_API_URL` | **Yes** | Backend API base URL, including the version segment (e.g. `http://localhost:5000/api/v1`). Read in `src/lib/apiClient.ts`. |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | No | Google OAuth web client ID. Enables the custom Google sign-in button and One Tap prompt. Must match backend `GOOGLE_CLIENT_ID`. |
| `NEXT_PUBLIC_QUICK_LOGIN_{ROLE}_EMAIL` / `_PASSWORD` | No | Optional test-account credentials for quick-login buttons (`SUPER_ADMIN`, `ADMIN`, `TECHNICIAN`, `CUSTOMER`). |
| `SUPER_ADMIN_NAME` / `_EMAIL` / `_PASSWORD` | Backend | Consumed by the backend seeder to create the initial Super Admin. |
| `FIELD_NEXUS_ADMIN_NAME` / `_EMAIL` / `_PASSWORD` | Backend | Consumed by the backend seeder to create the initial Admin. |
| `TESTER_TECHNICIAN_NAME` / `_EMAIL` / `_PASSWORD` | Backend | Consumed by the backend seeder to create a test Technician. |

The frontend reads `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_GOOGLE_CLIENT_ID`, and optional `NEXT_PUBLIC_QUICK_LOGIN_*` values. Other listed values are read by the backend, not the frontend. Keep backend secrets in the backend `.env` file and never commit either environment file.

---

## Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `bun run dev` | `next dev` | Start the dev server on port 3000 |
| `bun run build` | `next build` | Production static export to `./out` |
| `bun run start` | `serve out` | Serve the generated static export locally |
| `bun run lint` | `biome check` | Lint + format check across the project |
| `bun run format` | `biome format --write` | Auto-format files in place |

Build before running `bun run start`; `next start` is not used because the application is statically exported. Type checking is available with:

```bash
bunx tsc --noEmit
```

---

## Project Structure

```text
src/
├── api/          # Raw ofetch calls, one module per domain
├── app/          # Next.js App Router
│   ├── (public)/            # Marketing pages and authentication screens
│   │   ├── (marketing)/     # Public marketing routes
│   │   └── (authentication)/# Login, registration, and recovery routes
│   └── (dashboard)/         # Authenticated role dashboards
├── components/
│   ├── ui/                  # Shared shadcn/ui components on Base UI
│   ├── auth/                # Auth guards and shared authentication UI
│   ├── dashboard/           # Dashboard shell and navigation
│   ├── form/                # Shared forms
│   └── modules/             # Feature UI grouped by domain
├── hooks/        # TanStack Query hooks
├── lib/          # API client, errors, shared helpers, offline queue
├── providers/    # Query, Google OAuth, and other providers
├── routes/       # Per-role sidebar route config
├── types/        # TypeScript domain + API types
├── utils/        # Formatting helpers
└── validation/   # Zod schemas
```

**Data flow convention:** `api/` (HTTP) → `hooks/` (query + mutation) → feature components → pages. Pages stay thin and use Suspense/loading components for data-heavy screens.

**Path alias:** `@/*` → `./src/*`

---

## Roles & Access Control

Four roles, each with a dedicated dashboard and sidebar (`src/routes/*.routes.ts`):

| Role | Capabilities |
|------|--------------|
| **Super Admin** | Manages Admin accounts and has the highest platform privileges |
| **Admin** | Manages users, work orders, technician applications, vendors, and audit logs |
| **Technician** | Accepts/rejects assignments, updates job status, and submits service reports |
| **Customer** | Creates work orders, tracks jobs, submits feedback, and handles payments |

`AuthGuard` checks the session and `RoleGuard` applies client-side role access. The backend independently enforces authorization on every endpoint.

---

## Work Order Lifecycle

```text
PENDING → APPROVED → ASSIGNED → ACCEPTED → EN_ROUTE → IN_PROGRESS → COMPLETED
   └──────────────────────────────┴───────────────┴──→ CANCELLED | REASSIGNED | FAILED
```

- Work order numbers are auto-generated as `WO-YYYYMMDD-NNNN`
- Priorities: `LOW` · `MEDIUM` · `HIGH` · `URGENT`, each with an auto-calculated SLA deadline
- Every status transition sends the record's current `version` (**optimistic locking**); the API returns `409` on a conflict
- Payments are only possible once a work order is `COMPLETED`; only `PAID` payments are refundable

---

## Metadata & SEO

Per-page metadata is generated with the App Router Metadata API.

| Concern | Where | Notes |
|---------|-------|-------|
| Site config + helper | `src/lib/metadata.ts` | Site identity and `createMetadata(...)` helper |
| Root defaults | `src/app/layout.tsx` | Metadata defaults, Open Graph, Twitter card, manifest, viewport |
| Public pages | `src/app/(public)/(marketing)` | Page-specific metadata |
| Auth and dashboard pages | `src/app/` route groups | Private pages should not be indexed |
| `robots.txt` | `src/app/robots.ts` | Search crawler rules |
| `sitemap.xml` | `src/app/sitemap.ts` | Indexable public routes |
| PWA manifest | `src/app/manifest.ts` | Application metadata and shortcuts |

---

## API Integration

- **Base URL:** from `NEXT_PUBLIC_API_URL`
- **Client:** shared `ofetch` instance in `src/lib/apiClient.ts` with `credentials: "include"` for httpOnly cookie sessions
- **Envelope:** API responses use `{ success, statusCode, message, data, meta? }`, typed in `src/types/api.type.ts`
- **Errors:** `getApiErrorMessage(...)` in `src/lib/apiError.ts` unwraps API errors for user-facing messages
- **Offline support:** offline-aware fetch and queue utilities are in `src/lib/offline/`

---

## Deployment

`next.config.ts` sets **`output: "export"`**, so `bun run build` produces a static site in `./out`.

- Deploy the contents of `out/` to a static host such as Vercel, Netlify, Cloudflare Pages, GitHub Pages, or nginx
- `bun run start` serves the generated export locally; it is not `next start`
- Configure `NEXT_PUBLIC_API_URL` and, if needed, `NEXT_PUBLIC_GOOGLE_CLIENT_ID` at build time
- Configure the backend to allow the deployed frontend origin for credentialed requests

---

## Relevant Links

| Resource | Link |
|----------|------|
| Frontend repository | <https://github.com/mdashraful24/fieldnexus-frontend-l2b7a7> |
| Backend repository | <https://github.com/mdashraful24/fieldnexus-backend-l2b7a6> |
| Live backend API | <https://fieldnexus-backend.vercel.app> |
| Next.js documentation | <https://nextjs.org/docs> |
| shadcn/ui documentation | <https://ui.shadcn.com/docs> |
| Base UI documentation | <https://base-ui.com> |
| TanStack Query documentation | <https://tanstack.com/query/latest> |
| Biome documentation | <https://biomejs.dev> |
| Bun documentation | <https://bun.sh/docs> |

---

## License

ISC
