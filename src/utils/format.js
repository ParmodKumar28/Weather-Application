export const formatPopulation = (value) => {
  if (!value) return "-";
  if (value >= 1e6) return `${(value / 1e6).toFixed(2)}M`;
  if (value >= 1e3) return `${Math.round(value / 1e3)}k`;
  return String(value);
};

export const formatCoordinates = (lat, lon) => {
  const latitude = Number(lat);
  const longitude = Number(lon);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return "";
  return `${Math.abs(latitude).toFixed(2)}° ${latitude >= 0 ? "N" : "S"}, ${Math.abs(longitude).toFixed(2)}° ${longitude >= 0 ? "E" : "W"}`;
};

// Open-Meteo returns the city's local time ("2026-01-01T06:30"), so read it as text
// to avoid converting it through the visitor's timezone.
export const formatLocalTime = (isoString) => isoString?.slice(11, 16) ?? "-";

const COMPASS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

export const formatWindDirection = (degrees) => COMPASS[Math.round(degrees / 45) % 8];

export const formatWeekday = (isoDate) =>
  new Date(`${isoDate}T00:00`).toLocaleDateString("en", { weekday: "short" });
