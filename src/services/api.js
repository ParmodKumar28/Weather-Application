import { INDIAN_STATES } from "../constants/indianStates";
import { WEATHER_CODES } from "../constants/weatherCodes";
import { getCountryCode } from "../utils/country";

const CITIES_URL =
  "https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/geonames-all-cities-with-a-population-1000/records";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const GEOCODE_URL = "https://api.bigdatacloud.net/data/reverse-geocode-client";

export const CITY_LIMIT = 100;

const getJson = async (url, params, signal) => {
  const response = await fetch(`${url}?${new URLSearchParams(params)}`, { signal });
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
};

// A full state or country name lists its cities; anything else is a text search.
export const buildCityFilter = (term) => {
  const state = Object.entries(INDIAN_STATES).find(
    ([, name]) => name.toLowerCase() === term.toLowerCase()
  );
  if (state) {
    return `admin1_code="${state[0]}" and country_code="IN"`;
  }
  const countryCode = getCountryCode(term);
  if (countryCode) {
    return `country_code="${countryCode}"`;
  }
  return `search("${term.replace(/["\\]/g, " ")}")`;
};

export const fetchCities = async (searchTerm, signal) => {
  const params = { limit: CITY_LIMIT, order_by: "population desc" };
  const term = searchTerm.trim();
  if (term) params.where = buildCityFilter(term);

  const data = await getJson(CITIES_URL, params, signal);
  return { cities: data.results ?? [], total: data.total_count ?? 0 };
};

const HOURS_SHOWN = 24;

const describe = (code) => {
  const [description, icon] = WEATHER_CODES[code] ?? ["Unknown", "cloudy"];
  return { description, icon };
};

// Open-Meteo returns parallel arrays; these turn them into one object per hour or day.
const toHours = (hourly, now) => {
  const start = hourly.time.findIndex((time) => time.slice(0, 13) >= now.slice(0, 13));
  return hourly.time.slice(start, start + HOURS_SHOWN).map((time, offset) => {
    const i = start + offset;
    return {
      time,
      ...describe(hourly.weather_code[i]),
      isDay: Boolean(hourly.is_day[i]),
      temperature: hourly.temperature_2m[i],
      rainChance: hourly.precipitation_probability[i],
    };
  });
};

const toDays = (daily) =>
  daily.time.map((date, i) => ({
    date,
    ...describe(daily.weather_code[i]),
    minTemp: daily.temperature_2m_min[i],
    maxTemp: daily.temperature_2m_max[i],
    rainChance: daily.precipitation_probability_max[i],
  }));

export const fetchWeather = async (lat, lon, signal) => {
  const { current, hourly, daily, timezone } = await getJson(
    FORECAST_URL,
    {
      latitude: lat,
      longitude: lon,
      current:
        "temperature_2m,apparent_temperature,relative_humidity_2m,is_day,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,visibility",
      hourly: "temperature_2m,weather_code,is_day,precipitation_probability",
      daily:
        "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max",
      timezone: "auto",
      forecast_days: 7,
    },
    signal
  );

  return {
    ...describe(current.weather_code),
    isDay: Boolean(current.is_day),
    time: current.time,
    temperature: current.temperature_2m,
    feelsLike: current.apparent_temperature,
    humidity: current.relative_humidity_2m,
    pressure: current.pressure_msl,
    windSpeed: current.wind_speed_10m,
    windDirection: current.wind_direction_10m,
    cloudCover: current.cloud_cover,
    visibility: current.visibility,
    uvIndex: daily.uv_index_max[0],
    sunrise: daily.sunrise[0],
    sunset: daily.sunset[0],
    timezone,
    hours: toHours(hourly, current.time),
    days: toDays(daily),
  };
};

export const reverseGeocode = async (lat, lon) => {
  const data = await getJson(GEOCODE_URL, {
    latitude: lat,
    longitude: lon,
    localityLanguage: "en",
  });
  return {
    city: data.city || data.locality || "Current location",
    state: data.principalSubdivision || "",
    country: data.countryName || "",
  };
};
