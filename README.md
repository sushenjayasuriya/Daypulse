# Daypulse — Live World Calendar & Special Events

Daypulse is an interactive live world calendar and special events explorer built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion. Select any country to watch its local time tick live with time-of-day atmospheric visuals, explore national holidays and observances, track global awareness & astronomical events, export `.ics` calendar invites, and save personal reminders locally.

## Features
- **Live Country Clock & Time-of-Day Atmosphere**: Real-time rolling odometer clock synced to the selected country's IANA timezone, 3D WebGL Earth globe (`cobe`), Solar Cycle progress bar, and dynamic `dawn`, `day`, `sunset`, and `night` aurora gradients.
- **Full-Screen Live Clock Mode (`F`)**: Dedicated full-screen cinema/desk clock display with `12H/24H`, seconds, and 3D globe toggles.
- **Google Crawl & Search Console Tools**: Includes `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, dynamic Schema.org `WebApplication` + `Event` JSON-LD, `?country=XX` deep-links, and an in-app Search Console diagnostic drawer.
- **Searchable Country Picker (`⌘K` / `Ctrl+K`)**: Quick picks, region filtering, keyboard navigation, and crisp country flags.
- **Interactive Monthly Calendar & Year Matrix**: Respects country-specific week start (`Sunday` vs `Monday`), highlights the selected country's local `Today`, and color-codes Public Holidays, Observances, Global Days, Astronomical Events, and Personal Reminders.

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
