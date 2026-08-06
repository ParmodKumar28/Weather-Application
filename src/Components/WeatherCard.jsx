// Import's
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faTint, faWind, faCloud, faThermometerHalf, faEye, faCloudSun, 
  faSun, faArrowLeft, faLocationArrow, faCopy, faCheck 
} from '@fortawesome/free-solid-svg-icons';

const WeatherCard = ({ data }) => {
  const [copied, setCopied] = useState(false);

  if (!data) {
    return null;
  }

  // Convert temperature from Kelvin to Celsius
  const temperature = Math.round(data.main?.temp - 273.15);
  const feelsLike = Math.round(data.main?.feels_like - 273.15);
  const minTemp = Math.round(data.main?.temp_min - 273.15);
  const maxTemp = Math.round(data.main?.temp_max - 273.15);
  const description = data.weather[0]?.description || 'Clear Sky';
  const humidity = data.main?.humidity;
  const windSpeed = data.wind?.speed;
  const weatherIcon = `https://openweathermap.org/img/wn/${data.weather[0]?.icon || '01d'}@4x.png`;

  // Format sunrise / sunset safely
  const sunriseTime = data.sys?.sunrise ? new Date(data.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-';
  const sunsetTime = data.sys?.sunset ? new Date(data.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-';

  // Calculate percentage position for temperature range bar
  const tempRangeSpan = Math.max(maxTemp - minTemp, 1);
  const currentTempPosPercent = Math.min(Math.max(((temperature - minTemp) / tempRangeSpan) * 100, 5), 95);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Card component for displaying floating colorful weather metrics
  const MetricTile = ({ title, value, icon, cardBg, iconBg, iconColor, textColor, subtitle }) => (
    <div className={`${cardBg} liquid-glass-card rounded-2xl p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 font-sans">{title}</span>
        <div className={`w-9 h-9 rounded-xl ${iconBg} border border-white/80 shadow-2xs flex items-center justify-center ${iconColor}`}>
          <FontAwesomeIcon icon={icon} className="text-base" />
        </div>
      </div>
      <div>
        <div className={`text-2xl font-black ${textColor} tracking-tight font-mono-code mb-1`}>{value}</div>
        {subtitle && <div className="text-[11px] text-slate-600 font-semibold">{subtitle}</div>}
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 animate-fade-in-up pb-16">
      {/* Floating Action Header Bar */}
      <div className="flex items-center justify-between mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/90 text-slate-900 hover:bg-white hover:border-blue-300 text-xs font-bold transition-all shadow-2xs group"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="group-hover:-translate-x-1 transition-transform text-slate-600" />
          <span>Back to Directory</span>
        </Link>

        <div className="flex items-center gap-3">
          {data.coord?.lat && (
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/90 text-slate-700 text-xs font-mono-code font-bold shadow-2xs">
              <FontAwesomeIcon icon={faLocationArrow} className="text-blue-600 text-[10px]" />
              <span>{`${data.coord.lat.toFixed(2)}° N, ${data.coord.lon.toFixed(2)}° E`}</span>
            </span>
          )}

          <button
            onClick={handleCopyLink}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/90 text-slate-900 hover:bg-white hover:border-blue-300 text-xs font-bold transition-all shadow-2xs"
          >
            <FontAwesomeIcon icon={copied ? faCheck : faCopy} className={copied ? "text-emerald-600" : "text-slate-600"} />
            <span>{copied ? "Link Copied!" : "Share Location"}</span>
          </button>
        </div>
      </div>

      {/* UN-BOXED FLOATING HERO WEATHER DISPLAY */}
      <div className="text-center max-w-3xl mx-auto my-4 sm:my-8">
        {/* City Title */}
        <h1 className="text-4xl sm:text-6xl font-black text-slate-950 tracking-tight mb-1 drop-shadow-2xs">
          {data.name}
        </h1>

        {/* Condition & Icon */}
        <div className="flex items-center justify-center gap-3 mb-1">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
            <img src={weatherIcon} alt={description} className="w-20 h-20 sm:w-28 sm:h-28 filter drop-shadow-md relative z-10 hover:scale-105 transition-transform" />
          </div>
          <div className="text-left">
            <div className="capitalize text-xl sm:text-3xl font-extrabold text-blue-700 tracking-wide">
              {description}
            </div>
            <span className="text-xs font-mono-code text-slate-600 font-bold uppercase tracking-wider">
              {data.timezone || 'Asia/Kolkata'}
            </span>
          </div>
        </div>

        {/* Gigantic Temperature Floating Display */}
        <div className="text-7xl sm:text-9xl font-black text-slate-950 font-mono-code tracking-tighter my-1 drop-shadow-xs">
          {temperature}°C
        </div>

        {/* REFINED SLEEK TEMPERATURE RANGE CARD */}
        <div className="max-w-md mx-auto bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all my-6">
          {/* Top Metrics Header Row */}
          <div className="flex items-center justify-between text-xs font-mono-code font-bold mb-2.5">
            <span className="text-blue-700 font-extrabold">Low: {minTemp}°C</span>
            
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200/90 text-amber-800 text-[11px] font-bold">
              Feels {feelsLike}°C
            </span>

            <span className="text-rose-600 font-extrabold">High: {maxTemp}°C</span>
          </div>

          {/* Spectrum Bar Track */}
          <div className="relative w-full h-2.5 bg-slate-200/90 rounded-full border border-slate-300/50 my-2 flex items-center">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-sky-400 via-amber-400 to-rose-500 rounded-full opacity-95"></div>
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-slate-950 border-2 border-white ring-4 ring-blue-500/25 shadow-md -ml-2 transition-all duration-500 z-10"
              style={{ left: `${currentTempPosPercent}%` }}
              title={`Current: ${temperature}°C`}
            ></div>
          </div>

          {/* Clean Sub-caption */}
          <div className="text-center text-[10px] text-slate-500 font-mono-code font-bold uppercase tracking-widest mt-2">
            Today's Temperature Range
          </div>
        </div>
      </div>

      {/* FLOATING GLASS METRICS GRID */}
      <div className="mt-10">
        <h3 className="text-xs font-mono-code uppercase font-bold tracking-widest text-slate-600 mb-4 text-center sm:text-left px-1">
          Weather Details
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          <MetricTile title="Feels Like" value={`${feelsLike}°C`} icon={faThermometerHalf} cardBg="bg-amber-50/85 border-amber-200/90" iconBg="bg-amber-100" iconColor="text-amber-700" textColor="text-amber-950" subtitle="Apparent temp" />
          <MetricTile title="Min Temp" value={`${minTemp}°C`} icon={faThermometerHalf} cardBg="bg-sky-50/85 border-sky-200/90" iconBg="bg-sky-100" iconColor="text-sky-700" textColor="text-sky-950" subtitle="Today's Low" />
          <MetricTile title="Max Temp" value={`${maxTemp}°C`} icon={faThermometerHalf} cardBg="bg-rose-50/85 border-rose-200/90" iconBg="bg-rose-100" iconColor="text-rose-700" textColor="text-rose-950" subtitle="Today's High" />
          <MetricTile title="Humidity" value={`${humidity}%`} icon={faTint} cardBg="bg-cyan-50/85 border-cyan-200/90" iconBg="bg-cyan-100" iconColor="text-cyan-700" textColor="text-cyan-950" subtitle="Air moisture" />
          <MetricTile title="Wind Speed" value={`${windSpeed} m/s`} icon={faWind} cardBg="bg-emerald-50/85 border-emerald-200/90" iconBg="bg-emerald-100" iconColor="text-emerald-700" textColor="text-emerald-950" subtitle="Wind velocity" />

          <MetricTile title="Cloud Cover" value={`${data.clouds?.all || 0}%`} icon={faCloud} cardBg="bg-indigo-50/85 border-indigo-200/90" iconBg="bg-indigo-100" iconColor="text-indigo-700" textColor="text-indigo-950" subtitle="Sky cloudiness" />
          <MetricTile title="Pressure" value={`${data.main?.pressure} hPa`} icon={faCloudSun} cardBg="bg-purple-50/85 border-purple-200/90" iconBg="bg-purple-100" iconColor="text-purple-700" textColor="text-purple-950" subtitle="Sea level pressure" />
          <MetricTile title="Visibility" value={`${((data.visibility || 10000) / 1000).toFixed(1)} km`} icon={faEye} cardBg="bg-teal-50/85 border-teal-200/90" iconBg="bg-teal-100" iconColor="text-teal-700" textColor="text-teal-950" subtitle="Clear distance" />
          <MetricTile title="Sunrise" value={sunriseTime} icon={faSun} cardBg="bg-amber-50/85 border-amber-200/90" iconBg="bg-amber-100" iconColor="text-amber-700" textColor="text-amber-950" subtitle="Morning sunrise" />
          <MetricTile title="Sunset" value={sunsetTime} icon={faSun} cardBg="bg-orange-50/85 border-orange-200/90" iconBg="bg-orange-100" iconColor="text-orange-700" textColor="text-orange-950" subtitle="Evening sunset" />
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;










