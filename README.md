# EXPLORE THE UNIVERSE
### Beyond Earth. Beyond Imagination.

A futuristic, interactive browser-based space exploration website built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS**, **Three.js**, and **satellite.js**.

## Key Pages & Features

- **`/` Homepage** — Full-screen 3D hero scene (`THE UNIVERSE IS YOURS TO EXPLORE`), global search (`Ctrl+K`), quick CTAs, and all 9 showcase sections (Solar System, Deep Space, Exoplanets, Live Tracking, Earth from Space, Missions, APOD preview, Verified Space News preview, and Interstellar Mission).
- **`/solar-system`** — Interactive 3D Solar System (Sun + 8 planets + asteroid belt) with orbital rings, click-to-inspect planet drawer, pause/resume, speed slider, and clear non-to-scale simulation notice.
- **`/planets` & `/planets/[slug]`** — All 8 planets, the Sun, 5 dwarf planets (Pluto, Ceres, Eris, Haumea, Makemake), and a searchable 24-moon directory. Individual planet pages feature interactive 3D procedural globes, NASA fact-sheet metrics, atmosphere/composition, gravity weight calculators, missions, discoveries, and moons.
- **`/deep-space`** — Stars, Galaxies, Black Holes, Nebulae, and Cosmology with interactive 3D procedural Three.js visuals (spinning accretion disks, spiral/elliptical/irregular galaxies, pulsing neutron stars/pulsars, glowing nebulae).
- **`/exoplanets`** — NASA Exoplanet Archive TAP API search, discovery method & planet class filters, temperate band SVG scatter chart, 3-planet comparison tray, and CSV export.
- **`/tracking`** — Live Space Tracking command center: 3D Earth globe, real-time ISS telemetry (`WhereTheISS.at`), searchable satellites & NORAD IDs (`CelesTrak` + SGP4 via `satellite.js`), deep-space reference missions (Voyager 1/2, JWST, Hubble, Parker, Mars rovers), and NASA NeoWs near-Earth asteroids.
- **`/earth`** — Interactive 3D Earth with live UTC solar day/night terminator, toggleable clouds & orbital grid, and live event pins from **NASA EONET v3** (wildfires, storms, volcanoes, sea ice) and **USGS** (earthquakes).
- **`/missions`** — Verified mission directory with interactive timelines (Apollo, Voyager, Mars Exploration, JWST, Hubble, Artemis, ISS, Parker Solar Probe, Europa Clipper).
- **`/apod`** — NASA Astronomy Picture of the Day gallery with date picker, prev/next day controls, credits, video support, and fullscreen lightbox.
- **`/news`** — Real space news headlines from Spaceflight News API v4 with NASA/ESA/SpaceX/Webb filters and original publisher links. Never generates fake news.
- **`/knowledge`** — 10-topic Space Knowledge Centre with Beginner / Intermediate / Advanced explanations, formulas, fun facts, and a 12-question interactive Space Quiz with saved high score.
- **`/interstellar`** — Original sci-fi experience (no copyrighted assets or character designs):
  - **ISV Meridian** interactive 3D exterior + toggleable Cockpit Interior HUD (Fuel, O₂, Energy, Hull, Mission Progress).
  - **Nyxel ("Nyx")** original 3D crystalline-hexapod alien companion with expressive moods, AI chat (`/api/alien-chat`), Harmonic Language Translator with Web Audio chimes, and optional Web Speech API voice input/output.
  - **Interstellar Mission Adventure** across 5 destinations (Tau Ceti, Proxima Centauri, TRAPPIST-1, Kepler-442b, Betelgeuse) with choices, XP, and unlocked discoveries persisted in `localStorage`.

## Data Transparency Badges

Every live or dynamic view displays an explicit badge:
- `LIVE` — Freshly retrieved from official external APIs.
- `PREDICTED` — Calculated orbital state (e.g., SGP4 propagation from CelesTrak TLEs).
- `LAST UPDATED` — Reference published telemetry snapshot (e.g., Voyager distance).
- `SIMULATED` — Artistic/non-to-scale 3D visualization.
- `CACHED` — Verified fallback archive snapshot when live APIs rate-limit or are offline.
- `FICTIONAL` — Original sci-fi entertainment content (`/interstellar`).
- `UNAVAILABLE` — Live source unreachable (live positions and news are never fabricated).

## Getting Started

1. Install **Node.js LTS** (18.18+ or 20+):
   ```powershell
   winget install OpenJS.NodeJS.LTS
   ```
2. Install packages and optionally copy `.env.example` to `.env.local`:
   ```powershell
   npm install
   Copy-Item .env.example .env.local
   ```
   Optional environment variables:
   - `NASA_API_KEY` (defaults to `DEMO_KEY`)
   - `GEMINI_API_KEY` or `OPENAI_API_KEY` (optional — Nyxel falls back cleanly to its built-in harmonic conversation engine when unset)
3. Start the dev server:
   ```powershell
   npm run dev
   ```
   Open `http://localhost:3000`.
4. Verify types and production build:
   ```powershell
   npm run typecheck
   npm run build
   ```
