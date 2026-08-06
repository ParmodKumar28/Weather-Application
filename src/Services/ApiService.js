// API'S and all API calls are managed here
export const INDIAN_STATES = {
  "01": "Andaman and Nicobar Islands",
  "02": "Andhra Pradesh",
  "03": "Assam",
  "05": "Chandigarh",
  "07": "Delhi",
  "09": "Gujarat",
  "10": "Haryana",
  "11": "Himachal Pradesh",
  "12": "Jammu and Kashmir",
  "13": "Kerala",
  "14": "Lakshadweep",
  "16": "Maharashtra",
  "17": "Manipur",
  "18": "Meghalaya",
  "19": "Karnataka",
  "20": "Nagaland",
  "21": "Odisha",
  "22": "Puducherry",
  "23": "Punjab",
  "24": "Rajasthan",
  "25": "Tamil Nadu",
  "26": "Tripura",
  "28": "West Bengal",
  "29": "Sikkim",
  "30": "Arunachal Pradesh",
  "31": "Mizoram",
  "33": "Goa",
  "34": "Bihar",
  "35": "Madhya Pradesh",
  "36": "Uttar Pradesh",
  "37": "Chhattisgarh",
  "38": "Jharkhand",
  "39": "Uttarakhand",
  "40": "Telangana",
  "41": "Ladakh",
  "52": "Dadra and Nagar Haveli and Daman and Diu"
};

const mapWmoToWeather = (code, isDay) => {
  const mapping = {
    0: { description: "Clear sky", icon: "01" },
    1: { description: "Mainly clear", icon: "02" },
    2: { description: "Partly cloudy", icon: "03" },
    3: { description: "Overcast", icon: "04" },
    45: { description: "Fog", icon: "50" },
    48: { description: "Depositing rime fog", icon: "50" },
    51: { description: "Light drizzle", icon: "09" },
    53: { description: "Moderate drizzle", icon: "09" },
    55: { description: "Dense drizzle", icon: "09" },
    56: { description: "Light freezing drizzle", icon: "09" },
    57: { description: "Dense freezing drizzle", icon: "09" },
    61: { description: "Slight rain", icon: "10" },
    63: { description: "Moderate rain", icon: "10" },
    65: { description: "Heavy rain", icon: "10" },
    66: { description: "Light freezing rain", icon: "10" },
    67: { description: "Heavy freezing rain", icon: "10" },
    71: { description: "Slight snow fall", icon: "13" },
    73: { description: "Moderate snow fall", icon: "13" },
    75: { description: "Heavy snow fall", icon: "13" },
    77: { description: "Snow grains", icon: "13" },
    80: { description: "Slight rain showers", icon: "09" },
    81: { description: "Moderate rain showers", icon: "09" },
    82: { description: "Violent rain showers", icon: "09" },
    85: { description: "Slight snow showers", icon: "13" },
    86: { description: "Heavy snow showers", icon: "13" },
    95: { description: "Thunderstorm", icon: "11" },
    96: { description: "Thunderstorm with slight hail", icon: "11" },
    99: { description: "Thunderstorm with heavy hail", icon: "11" }
  };

  const weather = mapping[code] || { description: "Unknown weather", icon: "03" };
  const suffix = isDay ? "d" : "n";
  return {
    description: weather.description,
    icon: `${weather.icon}${suffix}`
  };
};

const ApiService = {
  fetchAllCities: async (searchTerm, offset = 0, limit = 100) => {
    let url = `https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/geonames-all-cities-with-a-population-1000/records?offset=${offset}&limit=${limit}`;

    if (searchTerm && searchTerm.trim() !== '') {
      const cleanTerm = searchTerm.trim();
      
      // Check if user is searching for an Indian State name
      const stateEntry = Object.entries(INDIAN_STATES).find(
        ([code, name]) => name.toLowerCase() === cleanTerm.toLowerCase() || name.toLowerCase().includes(cleanTerm.toLowerCase())
      );

      if (stateEntry && cleanTerm.length >= 3) {
        url += `&where=admin1_code%3D%22${stateEntry[0]}%22%20and%20country_code%3D%22IN%22`;
      } else {
        url += `&where=search(%22${encodeURIComponent(cleanTerm)}%22)`;
      }
    }

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Failed to fetch cities");
      }
      const data = await response.json();
      return data.results || [];
    } catch (error) {
      console.error("Error fetching cities:", error);
      return [];
    }
  },
  fetchWeather: async (lat, lon) => {
    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`
      );
      if (!response.ok) {
        throw new Error("Failed to fetch weather data");
      }
      const data = await response.json();
      const current = data.current || {};
      const daily = data.daily || {};

      const weatherInfo = mapWmoToWeather(current.weather_code, current.is_day === 1);

      // Adapt Open-Meteo format to OpenWeatherMap shape expected by WeatherCard
      const adaptedData = {
        name: "Weather Forecast",
        main: {
          temp: (current.temperature_2m || 0) + 273.15,
          feels_like: (current.apparent_temperature || 0) + 273.15,
          temp_min: ((daily.temperature_2m_min && daily.temperature_2m_min[0]) || 0) + 273.15,
          temp_max: ((daily.temperature_2m_max && daily.temperature_2m_max[0]) || 0) + 273.15,
          humidity: current.relative_humidity_2m || 0,
          pressure: Math.round(current.pressure_msl || 1013),
        },
        weather: [
          {
            description: weatherInfo.description,
            icon: weatherInfo.icon,
          },
        ],
        wind: {
          // Open-Meteo wind speed is in km/h -> convert to m/s
          speed: current.wind_speed_10m ? +(current.wind_speed_10m / 3.6).toFixed(1) : 0,
        },
        clouds: {
          all: current.cloud_cover || 0,
        },
        visibility: 10000,
        sys: {
          sunrise: daily.sunrise && daily.sunrise[0] ? Math.floor(new Date(daily.sunrise[0]).getTime() / 1000) : 0,
          sunset: daily.sunset && daily.sunset[0] ? Math.floor(new Date(daily.sunset[0]).getTime() / 1000) : 0,
        },
      };

      return adaptedData;
    } catch (error) {
      console.error("Error fetching weather data:", error);
      throw error;
    }
  },
  reverseGeocode: async (lat, lon) => {
    try {
      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
      );
      if (!response.ok) return null;
      const data = await response.json();
      const city = data.city || data.locality || (data.localityInfo?.administrative && data.localityInfo.administrative[2]?.name) || (data.localityInfo?.administrative && data.localityInfo.administrative[1]?.name) || 'Current Location';
      const state = data.principalSubdivision || '';
      const country = data.countryName || '';
      return { city, state, country, formatted: `${city}${state ? `, ${state}` : ''}${country ? `, ${country}` : ''}` };
    } catch (e) {
      console.error("Reverse geocoding error:", e);
      return null;
    }
  },
};

export default ApiService;

