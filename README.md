# Dhoopchaon

A React app for checking the current weather in cities across India and the world.

## Features

- Search by city or country, or browse the cities of an Indian state
- Grid and sortable table views
- Forecast page with current conditions, the next 24 hours and 7 days, shareable by link
- "Use my location", asked for only when you click it
- Background that follows the current weather
- Keyboard shortcuts: `/` focuses search, `Esc` clears it

## Stack

React 18, React Router 7, Vite, Tailwind CSS, Font Awesome, Vitest.

No API keys are needed. Data comes from [Open-Meteo](https://open-meteo.com/) (weather), [Opendatasoft GeoNames](https://public.opendatasoft.com/) (cities) and [BigDataCloud](https://www.bigdatacloud.com/) (reverse geocoding).

## Run locally

```bash
npm install
npm start
```

The app runs at http://localhost:3000.

```bash
npm test        # unit tests
npm run build   # production build in build/
```

Requires Node 20.19 or newer.

## Project structure

```
src/
  components/   UI, grouped by cities, weather and layout
  pages/        Home and forecast routes
  hooks/        City search and geolocation
  services/     API calls
  constants/    Indian states and weather codes
  utils/        Formatting and URL helpers
```
