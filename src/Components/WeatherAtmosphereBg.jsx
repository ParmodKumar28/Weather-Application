// Curated High-Resolution Weather Photography Mapping
const WEATHER_BACKGROUND_IMAGES = {
  clear:
    "https://images.unsplash.com/photo-1601297183305-6df142704ea2?auto=format&fit=crop&w=2000&q=80", // Golden Sky & Sunlight
  rain: "https://images.unsplash.com/photo-1519692933481-e162a57d6721?auto=format&fit=crop&w=2000&q=80", // Atmospheric Rain Drops
  thunderstorm:
    "https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?auto=format&fit=crop&w=2000&q=80", // Electric Storm Sky
  clouds:
    "https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=2000&q=80", // Dramatic Soft Clouds
  snow: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=2000&q=80", // Frosty Winter Landscape
};

// Dynamic Full-Screen Weather Background Canvas Overlay Component
const WeatherAtmosphereBg = ({ condition = "", children }) => {
  const cond = condition.toLowerCase();

  const isThunderstorm =
    cond.includes("thunderstorm") || cond.includes("lightning");
  const isRain =
    cond.includes("rain") ||
    cond.includes("drizzle") ||
    cond.includes("shower");
  const isSnow =
    cond.includes("snow") || cond.includes("sleet") || cond.includes("ice");
  const isCloud =
    cond.includes("cloud") ||
    cond.includes("overcast") ||
    cond.includes("mist") ||
    cond.includes("fog") ||
    cond.includes("haze");
  const isClear = !isThunderstorm && !isRain && !isSnow && !isCloud;

  // Determine current image URL
  let bgImageUrl = WEATHER_BACKGROUND_IMAGES.clear;
  if (isThunderstorm) {
    bgImageUrl = WEATHER_BACKGROUND_IMAGES.thunderstorm;
  } else if (isRain) {
    bgImageUrl = WEATHER_BACKGROUND_IMAGES.rain;
  } else if (isSnow) {
    bgImageUrl = WEATHER_BACKGROUND_IMAGES.snow;
  } else if (isCloud) {
    bgImageUrl = WEATHER_BACKGROUND_IMAGES.clouds;
  }

  // Fallback Background Gradient
  let bgGradientClass = "from-sky-50 via-blue-50 to-slate-100";
  if (isThunderstorm) {
    bgGradientClass = "from-slate-900 via-indigo-950 to-slate-900";
  } else if (isRain) {
    bgGradientClass = "from-slate-200 via-sky-100 to-indigo-200";
  } else if (isSnow) {
    bgGradientClass = "from-slate-100 via-blue-50 to-indigo-100";
  } else if (isCloud) {
    bgGradientClass = "from-slate-100 via-sky-100/60 to-slate-200";
  }

  return (
    <div
      className={`relative pb-12 h-full w-full bg-gradient-to-b ${bgGradientClass} overflow-hidden transition-colors duration-700`}
    >
      {/* 🖼️ HIGH-RES WEATHER PHOTOGRAPHY BACKGROUND LAYER */}
      <div
        className="fixed inset-0 z-0 transition-all duration-1000 scale-105 bg-center bg-cover pointer-events-none opacity-15 blur-xs"
        style={{ backgroundImage: `url(${bgImageUrl})` }}
      />
      <div className="fixed inset-0 z-0 pointer-events-none bg-white/70 backdrop-blur-xs"></div>

      {/* ⚡ THUNDERSTORM LIGHTNING FLASH OVERLAY */}
      {isThunderstorm && (
        <div className="fixed inset-0 z-0 pointer-events-none bg-sky-200/40 animate-lightning"></div>
      )}

      {/* 🌧️ ANIMATED RAIN OVERLAY */}
      {(isRain || isThunderstorm) && (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          {[...Array(45)].map((_, i) => {
            const left = `${(i * 2.2 + (i % 7) * 3) % 100}%`;
            const duration = `${0.8 + (i % 5) * 0.25}s`;
            const delay = `${(i % 10) * 0.15}s`;
            const opacity = 0.35 + (i % 4) * 0.15;
            const height = `${35 + (i % 6) * 15}px`;

            return (
              <div
                key={i}
                className="absolute bg-gradient-to-b from-transparent via-sky-500 to-blue-700 w-0.5 rounded-full animate-rain"
                style={{
                  left,
                  top: "-50px",
                  height,
                  animationDuration: duration,
                  animationDelay: delay,
                  opacity,
                }}
              />
            );
          })}
        </div>
      )}

      {/* ☁️ ANIMATED DRIFTING CLOUDS OVERLAY */}
      {isCloud && (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute rounded-full top-10 left-10 w-96 h-36 bg-white/40 blur-3xl animate-drift-cloud"></div>
          <div
            className="absolute h-48 rounded-full top-40 right-20 w-128 bg-slate-300/30 blur-3xl animate-drift-cloud"
            style={{ animationDelay: "-12s" }}
          ></div>
          <div
            className="absolute h-40 rounded-full bottom-20 left-1/3 w-96 bg-sky-200/40 blur-3xl animate-drift-cloud"
            style={{ animationDelay: "-20s" }}
          ></div>
        </div>
      )}

      {/* ☀️ ANIMATED SUNNY & BOKEH OVERLAY */}
      {isClear && (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute rounded-full -top-20 right-10 w-128 h-128 bg-gradient-to-tr from-amber-300/30 via-orange-300/20 to-sky-300/30 blur-3xl animate-float-glow"></div>
          <div
            className="absolute rounded-full top-1/3 left-10 w-80 h-80 bg-amber-200/30 blur-2xl animate-float-glow"
            style={{ animationDelay: "-3s" }}
          ></div>
          {/* Bokeh particles */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-amber-300/40 blur-xs animate-pulse"
              style={{
                left: `${10 + i * 8}%`,
                top: `${15 + ((i * 13) % 70)}%`,
                width: `${12 + (i % 4) * 8}px`,
                height: `${12 + (i % 4) * 8}px`,
                animationDuration: `${3 + (i % 3)}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* ❄️ ANIMATED SNOW OVERLAY */}
      {isSnow && (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full shadow-xs bg-white/80 animate-snow"
              style={{
                left: `${(i * 3.3) % 100}%`,
                top: "-20px",
                width: `${6 + (i % 3) * 4}px`,
                height: `${6 + (i % 3) * 4}px`,
                animationDuration: `${3 + (i % 4)}s`,
                animationDelay: `${(i % 5) * 0.6}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Page Content Container */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default WeatherAtmosphereBg;
