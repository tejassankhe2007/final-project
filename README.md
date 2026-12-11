# InteractUp — 3D Digital Campus Platform

A full-stack, mobile-first (`320px–1920px`) 3D redesign of **InteractUp** (`interactup.in`), transforming the public speaking, debate, leadership, and live-projects ecosystem into an interactive Three.js / React Three Fiber digital campus powered by an Express + SQLite backend.

---

## Architecture & Project Structure

```text
├── client/                  # React 18 + TypeScript + Vite + Tailwind + Three.js
│   ├── src/
│   │   ├── components/
│   │   │   ├── home/        # 3D Hero, 7 Campus Zones, 13 Initiatives, Live Projects, FAQ/Portal
│   │   │   ├── layout/      # Floating Glass Navbar, Footer, AppShell
│   │   │   ├── three/       # ParticleField3D, CampusHero3D, BoothStage3D, ImmersionStage3D, CommitteeOrbit3D
│   │   │   └── ui/          # TiltCard3D, Button, Badge, Modal, SectionHeader, StateFeedback
│   │   ├── context/         # ThemeContext (Dark/Light), AuthContext (JWT)
│   │   ├── data/            # Authentic InteractUp initiatives, immersion, gallery, matchmaker, events
│   │   ├── hooks/           # useDevicePerformance, usePrefersReducedMotion
│   │   ├── pages/           # All campus pages, Student Dashboard, Admin Console, Login/Signup
│   │   ├── services/api.ts  # Typed API client
│   │   └── utils/           # Speak Booth semantic coherence & WPM/filler engine
├── server/                  # Express + TypeScript + Node built-in SQLite (node:sqlite)
│   ├── src/
│   │   ├── db/              # Schema, scrypt password hashing, seedData.ts
│   │   ├── middleware/      # JWT auth & strict admin role guards
│   │   ├── app.ts           # REST API + production static SPA serving
│   │   └── index.ts
│   └── tests/api.test.ts    # Backend API & auth integration suite
├── .env.example             # Environment variable template
├── .gitignore
└── package.json             # Root workspace scripts
```

---

## Key Features Preserved & Redesigned

- **3D Digital Campus Homepage (`/`):** Interactive WebGL campus globe with 7 explorable Campus Zones, Hologram Prompt switcher, 8 impact pillars, 6 Pan-India Live Project tracks, all 13 Initiatives with category filters & modals, Campus Partnerships slider, FAQ, and Centralized Application Portal.
- **30-Second Speaker Booth (`/booth`):** Audio-reactive 3D acoustic stage, live microphone waveform & Web Speech API transcription, Practice Text fallback mode, semantic anti-parroting coherence engine, WPM & filler scorecard, and backend score persistence.
- **University Immersion (`/immersion`):** New Delhi Immersion Core, 10 filterable Mind Games, Delhi landmarks + expandable circuit, flexible 2–7+ day itinerary, and interactive Cohort Budget Estimator.
- **Circle Matchmaker & Readiness Quiz (`/matchmaker`):** 3-step profile/priority/commitment matchmaker, 90-second 5-question Readiness Quiz with backend score persistence, and rotating Live Peers directory.
- **Streak Arena (`/streak`):** 6-tier Certificate Streak ladder (`Bronze 2` → `Gold 1`) with Reclaim Shield mechanic + 5-template LinkedIn Post Formatter.
- **Event Gallery (`/gallery`), Events & Announcements (`/announcements`), Core Committee & Benefits (`/committee`, `/committee-benefits`), Startup Launchpad (`/startup`), Mind Nutrients & 3D Wellness Soundboard (`/nutrients`), Impact Showcase (`/impact`).**
- **Student/Member Dashboard (`/dashboard`) & Master Admin Console (`/admin`):** JWT authentication, leaderboard, tasks & claims, peer ratings, accountability policy, Career Vault & offer letter requests, member credential provisioning, and event/task CRUD.

---

## Local Setup

### Prerequisites
- **Node.js v22+** (`node:sqlite` built-in SQLite support)
- **npm 10+**

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Configure Environment
Copy `.env.example` to `.env` inside `server/` (or root):
```bash
cp .env.example server/.env
```
Update `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` before production deployment.

### 3. Run Development Servers (Frontend + Backend)
- Backend API (`http://localhost:4000`):
  ```bash
  npm run dev:server
  ```
- Frontend Vite (`http://localhost:5173`, proxies `/api` to `:4000`):
  ```bash
  npm run dev:client
  ```
Or run both together:
```bash
npm run dev
```

### 4. Typecheck, Test & Production Build
```bash
npm run typecheck
npm test
npm run build
```

### 5. Run Production Build Locally
After `npm run build`, the Express server automatically serves `client/dist` alongside `/api/*`:
```bash
npm start
```

---

## Production Deployment Guide (Render / Railway / VPS)

1. Push the repository to GitHub (`.env` and `*.db` are excluded via `.gitignore`).
2. Configure a Node.js web service (Node `>= 22.0.0`):
   - **Build Command:** `npm run install:all && npm run build`
   - **Start Command:** `npm start`
3. Set Environment Variables on your hosting platform:
   - `NODE_ENV=production`
   - `PORT=4000` (or platform-assigned `PORT`)
   - `JWT_SECRET=<strong-random-secret>`
   - `DATABASE_PATH=/data/interactup.db` (mount a persistent disk at `/data` so SQLite records persist across deploys)
   - `ADMIN_EMAIL=<your-admin-email>`
   - `ADMIN_PASSWORD=<strong-admin-password>`
   - `CORS_ORIGIN=https://your-domain.com`
