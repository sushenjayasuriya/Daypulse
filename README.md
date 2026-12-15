# Daypulse — Live World Calendar & Special Events

Daypulse is an interactive live world calendar and special events explorer built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion. Select any country to watch its local time tick live with time-of-day atmospheric visuals, explore national holidays and observances, track global awareness & astronomical events, export `.ics` calendar invites, and save personal reminders locally.

## Features
- **Live Country Clock, Weather & Moon Phase**: Real-time rolling odometer clock synced to the selected country's IANA timezone, live Open-Meteo weather (`°C`/`°F`), Sunrise/Sunset solar progress bar, lunar phase illumination, and dynamic `dawn`, `day`, `sunset`, and `night` aurora gradients.
- **Multi-Beacon 3D WebGL Earth (`cobe`)**: Displays all pinned World Pulse hubs simultaneously on an interactive drag-to-orbit 3D globe with smooth fly-to transitions.
- **Global Meeting & Timezone Overlap Radar (`M`)**: 24-hour interactive time scrubber across 2–6 countries highlighting overlapping working hours and copying formatted invite times.
- **Full-Screen Desk Mode (`F`)**: Switchable clock styles (`Neon`, `Flip`, `Zen`), built-in Pomodoro/Focus timer with completion chime, and procedural Web Audio ambient soundscapes (`Rain`, `Brown`, `Space`).
- **Calendar, Year Matrix, `.ics` & PNG Countdown Cards**: Single-event and full-year `.ics` exports, downloadable 1200×630 PNG countdown cards, local personal reminders, and offline-ready PWA support.

## Google Search Console Verification
Set the environment variable `VITE_GOOGLE_SITE_VERIFICATION=<your-token>` in Vercel (or `.env`) before building to automatically inject `<meta name="google-site-verification" ... />` into `index.html`, or place Google's verification HTML file into `public/`.

## Tech Stack
- **Frontend**: React 19, TypeScript, Vite
- **Styling & Animation**: Tailwind CSS v4, Framer Motion, Lucide React, Canvas Confetti
- **Data Sources**:
  - [Nager.Date Public Holidays API (`v3`)](https://date.nager.at) with in-memory & `localStorage` caching
  - Curated country holiday calendar fallback & global/astronomical events dataset
  - Browser `Intl.DateTimeFormat` API for timezone-accurate local time and dates

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```
