// Import's
import React, { useState, useEffect } from 'react';
import ApiService, { INDIAN_STATES } from '../Services/ApiService';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCompass, faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import './WeatherPage.css';
import WeatherCard from './WeatherCard';
import WeatherAtmosphereBg from './WeatherAtmosphereBg';

// Weather Page functional component which fetch's particular city weather data and render's weather card.
const WeatherPage = () => {
  // Fetching params & search params
  const { lat, lon } = useParams();
  const [searchParams] = useSearchParams();

  const cityName = searchParams.get('name') || '';
  const countryName = searchParams.get('country') || '';
  const countryCode = searchParams.get('countryCode') || '';
  const admin1 = searchParams.get('admin1') || '';

  // Determine formatted location name
  let locationName = cityName;
  if (countryCode === 'IN' || (countryName && countryName.toLowerCase() === 'india')) {
    const stateName = INDIAN_STATES[admin1] || admin1;
    if (stateName && cityName) {
      locationName = `${cityName}, ${stateName}, India`;
    } else if (cityName) {
      locationName = `${cityName}, India`;
    }
  } else if (countryName && cityName) {
    locationName = `${cityName}, ${countryName}`;
  }

  // State's
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Side Effect's
  useEffect(() => {
    // Calling API here to fetch weather for a particular city.
    const fetchWeatherData = async () => {
      setLoading(true);
      try {
        const data = await ApiService.fetchWeather(lat, lon);
        if (data) {
          data.name = locationName || data.name || 'Weather Forecast';
        }
        // Setting state after fetching data
        setWeatherData(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching weather data:', error);
        setLoading(false);
      }
    };
    fetchWeatherData();
  }, [lat, lon, locationName]);

  const currentCondition = weatherData?.weather[0]?.description || '';

  // Returning JSX
  return (
    <WeatherAtmosphereBg condition={currentCondition}>
      <div className="min-h-screen">
        {loading ? (
          /* SLEEK UN-BOXED LIQUID GLASS METEOROLOGICAL LOADER */
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 animate-fade-in-up pb-16">
            {/* Header Action Skeleton */}
            <div className="flex items-center justify-between mb-8">
              <div className="w-40 h-10 rounded-xl liquid-glass-card animate-pulse"></div>
              <div className="w-32 h-10 rounded-xl liquid-glass-card animate-pulse"></div>
            </div>

            {/* Un-boxed Hero Title & Compass Radar Center */}
            <div className="text-center max-w-2xl mx-auto my-6 sm:my-10">
              <div className="relative inline-flex items-center justify-center mb-4">
                <div className="w-20 h-20 rounded-2xl bg-blue-500/20 animate-ping absolute"></div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 z-10">
                  <FontAwesomeIcon icon={faCompass} className="text-3xl animate-spin" />
                </div>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight mb-2 drop-shadow-2xs">
                {locationName || 'Loading Weather...'}
              </h1>
              <p className="text-xs sm:text-sm font-mono-code font-bold text-slate-700 uppercase tracking-widest">
                Fetching live temperature & forecast details...
              </p>

              {/* Temperature Placeholder */}
              <div className="w-36 h-20 mx-auto rounded-3xl liquid-glass-card animate-pulse my-6"></div>
            </div>

            {/* Metric Tiles Floating Liquid Glass Skeleton Grid */}
            <div className="mt-12">
              <div className="w-40 h-4 rounded-md liquid-glass-card animate-pulse mb-4"></div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="h-28 rounded-2xl liquid-glass-card animate-pulse"></div>
                ))}
              </div>
            </div>
          </div>
        ) : weatherData ? (
          <WeatherCard data={weatherData} />
        ) : (
          <div className="max-w-md mx-auto mt-20 text-center p-8 bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200 shadow-xl">
            <p className="font-bold text-lg text-slate-900 mb-2">Weather Telemetry Unavailable</p>
            <p className="text-xs text-slate-500 mb-4">Could not retrieve atmospheric data for these coordinates.</p>
            <Link to="/" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-950 text-white text-xs font-bold">
              <FontAwesomeIcon icon={faArrowLeft} />
              <span>Return to Directory</span>
            </Link>
          </div>
        )}
      </div>
    </WeatherAtmosphereBg>
  );
};

// Exporting WeatherPage
export default WeatherPage;
