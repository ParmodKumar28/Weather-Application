import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faLocationArrow } from "@fortawesome/free-solid-svg-icons";
import { getWeatherPath } from "../../utils/location";

export default function LocationCard({ location, weather, locating, error, onDetect }) {
  if (!location) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={onDetect} disabled={locating} className="btn">
          <FontAwesomeIcon icon={faLocationArrow} className="text-blue-600" />
          {locating ? "Finding your location…" : "Use my location"}
        </button>
        {error && <p className="text-sm text-slate-500">{error}</p>}
      </div>
    );
  }

  const { lat, lon, city, state, country } = location;
  const path = getWeatherPath({ lat, lon, name: city, country, admin1: state });

  return (
    <Link to={path} className="card card-hover group flex items-center gap-4 p-4 motion-safe:animate-rise">
      <FontAwesomeIcon icon={faLocationArrow} className="text-blue-600" />
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold">{[city, state].filter(Boolean).join(", ")}</p>
        <p className="text-sm text-slate-500">
          {weather ? `Your location · ${weather.description}` : "Your location"}
        </p>
      </div>
      {weather && (
        <span className="text-2xl font-semibold tabular-nums">{Math.round(weather.temperature)}°</span>
      )}
      <FontAwesomeIcon
        icon={faArrowRight}
        className="text-slate-400 transition-transform duration-300 ease-spring group-hover:translate-x-1"
      />
    </Link>
  );
}
