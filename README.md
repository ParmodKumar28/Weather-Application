# 🌤️ AuraSky — Live Atmosphere & Weather Directory

**AuraSky** is a modern, responsive web application for exploring real-time weather forecasts, atmospheric metrics, and city telemetry across India and global destinations. Built with React, Tailwind CSS, and an iOS 18 Liquid Glassmorphic design system, AuraSky delivers condition-driven dynamic backgrounds, particle animations, and high-accuracy GPS geolocation.

---

## ✨ Key Features

- 📍 **GPS Geolocation & Reverse Geocoding**: Automatically detects your exact latitude & longitude with reverse geocoding to resolve your city, state, and country name.
- 🌊 **iOS 18 Liquid Glassmorphism**: Frosted glass cards, sticky nav bar blur (`backdrop-blur-2xl`), and un-boxed Apple Weather-style floating telemetry cards.
- 🌧️ **Dynamic Atmosphere Backgrounds**: Real-time condition-matched photography with animated CSS particle overlays:
  - 🌧️ **Rain & Drizzle**: Animated falling raindrops + stormy sky photography
  - ☀️ **Clear Sky**: Golden sunlight photography + warm bokeh glow
  - ☁️ **Cloudy & Fog**: Mountain cloudscape + animated drifting clouds
  - ⚡ **Thunderstorm**: Electric lightning flash pulses
  - ❄️ **Snow**: Falling snowflakes + winter photography
- 🇮🇳 **Indian States Directory & Metro Strip**: Quick 1-click filter strip for 36 Indian states (Maharashtra, Delhi, Punjab, Karnataka, etc.) and major metro highlights.
- 🔍 **Debounced City Search & Autocomplete**: Search global cities with 300ms input debounce and keyboard shortcuts (`/` to search, `Esc` to clear).
- 📊 **Grid & Table View Switcher**: Toggle between floating liquid glass grid cards and a sortable data table (by City, Population, Coordinates, Timezone).
- 🌡️ **Today's Temperature Range Bar**: Sleek temperature spectrum bar with glowing unclipped thumb indicator, low/high metrics, and feels-like badge.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, React Router v6
- **Styling**: Tailwind CSS, Custom Glassmorphic Tokens (`liquid-glass-card`, `liquid-glass-nav`)
- **Icons**: FontAwesome 6, React Feather
- **Weather API**: Open-Meteo Forecast API *(Keyless, High Precision)*
- **City Search API**: Opendatasoft GeoNames v2.1 API *(Keyless)*
- **Reverse Geocoding**: BigDataCloud Reverse Geocode API *(Keyless)*

---

## 🚀 Quick Start

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v14+ recommended) installed on your system.

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/ParmodKumar28/Weather-Application.git
   cd Weather-Application
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`.

---

## ⌨️ Keyboard Shortcuts

- <kbd>/</kbd> — Focus main search autocomplete input from anywhere on the page
- <kbd>Esc</kbd> — Clear search input or state filter

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
