# Daypulse — Live World Calendar & Special Events

Daypulse is an interactive live world calendar and special events explorer built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion. Select any country to watch its local time tick live with time-of-day atmospheric visuals, explore national holidays and observances, track global awareness & astronomical events, export `.ics` calendar invites, and save personal reminders locally.

## Features
- **Live Country Clock & Time-of-Day Atmosphere**: Real-time rolling odometer clock synced to the selected country's IANA timezone (with multi-timezone switching for countries like the US, Canada, Australia, Brazil, Mexico, and Indonesia) and dynamic `dawn`, `day`, `sunset`, and `night` aurora gradients.
- **Searchable Country Picker (`⌘K` / `Ctrl+K`)**: Quick picks, region filtering, keyboard navigation, and crisp country flags.
- **Interactive Monthly Calendar**: Respects country-specific week start (`Sunday` vs `Monday`), highlights the selected country's local `Today`, and color-codes Public Holidays, Observances, Global Days, Astronomical Events, and Personal Reminders.
- **Special Events Explorer**: Search and filter events by category or upcoming horizon, inspect regional vs. nationwide details, trigger confetti celebrations, and download `.ics` files.
- **Light & Dark Mode + Local Personal Reminders**: Persisted automatically in `localStorage`.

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
