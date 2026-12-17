import { INDIAN_STATES } from "../constants/indianStates";

// Region codes outside India are opaque ("08"), so only Indian states have a name.
export const getRegionName = (city) =>
  city.country_code === "IN" ? INDIAN_STATES[city.admin1_code] ?? "" : "";

export const getWeatherPath = ({ lat, lon, name, country, countryCode, admin1 }) => {
  const params = new URLSearchParams({
    name: name || "",
    country: country || "",
    countryCode: countryCode || "",
    admin1: admin1 || "",
  });
  return `/weather/${lat}/${lon}?${params}`;
};

export const getCityWeatherPath = (city) =>
  getWeatherPath({
    lat: city.coordinates.lat,
    lon: city.coordinates.lon,
    name: city.name,
    country: city.cou_name_en,
    countryCode: city.country_code,
    admin1: city.admin1_code,
  });

export const getLocationLabel = (searchParams) => {
  const name = searchParams.get("name");
  if (!name) return "Selected location";

  const country = searchParams.get("country");
  const admin1 = searchParams.get("admin1");
  const isIndia = searchParams.get("countryCode") === "IN" || country === "India";
  const state = isIndia ? INDIAN_STATES[admin1] ?? admin1 : "";

  return [name, state, isIndia ? "India" : country].filter(Boolean).join(", ");
};
