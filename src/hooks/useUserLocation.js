import { useCallback, useEffect, useState } from "react";
import { fetchWeather, reverseGeocode } from "../services/api";

export default function useUserLocation() {
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState("");

  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Your browser does not support location detection.");
      return;
    }

    setLocating(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        const { latitude: lat, longitude: lon } = coords;
        // The name and weather are optional extras; the location is usable without them.
        const [place, forecast] = await Promise.allSettled([
          reverseGeocode(lat, lon),
          fetchWeather(lat, lon),
        ]);
        setLocation({ lat, lon, ...(place.value ?? { city: "Current location" }) });
        setWeather(forecast.value ?? null);
        setLocating(false);
      },
      () => {
        setError("Couldn't access your location. Check your browser permissions.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 5 * 60 * 1000 }
    );
  }, []);

  // Never prompt on page load; only reuse a permission the visitor already gave.
  useEffect(() => {
    navigator.permissions
      ?.query({ name: "geolocation" })
      .then(({ state }) => {
        if (state === "granted") detectLocation();
      })
      .catch(() => {});
  }, [detectLocation]);

  return { location, weather, locating, error, detectLocation };
}
