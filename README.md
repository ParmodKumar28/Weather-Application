# Dhoopchaon

**धूप-छाँव, "sunshine and shade".** A React weather app with current conditions, hourly and 7-day forecasts for cities in India and around the world.

Built as a personal learning project.

**Live demo:** https://dhoopchaon.netlify.app

![Home page with city search and results](docs/screenshots/home.png)

![Forecast page for Gurgaon](docs/screenshots/forecast.png)

## Features

- Search by city or country, or browse the cities of an Indian state
- Grid and sortable table views
- Forecast page with current conditions, the next 24 hours and 7 days, shareable by link
- Animated background that follows the weather and time of day
- "Use my location", asked for only when you click it
- Keyboard shortcuts: `/` focuses search, `Esc` clears it

## Technical notes

- Search is debounced, and outdated requests are cancelled so an older result can't overwrite a newer one.
- Forecast times are shown in the city's own timezone, not the visitor's.
- The search term is kept in the URL, so it survives navigating back from a forecast.
- Animations respect the system's reduce motion setting.
- A Content Security Policy and other security headers are set in `netlify.toml`.

## Stack

React 18, React Router 7, Vite, Tailwind CSS, Font Awesome, Vitest.

No API keys are needed. Data comes from [Open-Meteo](https://open-meteo.com/) (weather), [Opendatasoft GeoNames](https://public.opendatasoft.com/) (cities) and [BigDataCloud](https://www.bigdatacloud.com/) (reverse geocoding).

## Run locally

Requires Node 20.19 or newer.

```bash
npm install
npm start
```

The app runs at http://localhost:3000.

```bash
npm test        # unit tests
npm run build   # production build in build/
```

## Project structure

```
src/
  components/   UI, grouped by cities, weather and layout
  pages/        Home and forecast routes
  hooks/        City search, geolocation and card tilt
  services/     API calls
  constants/    Indian states and weather codes
  utils/        Formatting and URL helpers
```

## License

[MIT](LICENSE) © 2026 Parmod Kumar
