import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCloud,
  faDroplet,
  faEye,
  faGaugeHigh,
  faMoon,
  faSun,
  faUmbrella,
  faWind,
} from "@fortawesome/free-solid-svg-icons";
import { formatLocalTime, formatWindDirection } from "../../utils/format";

export default function WeatherDetails({ weather }) {
  const { visibility } = weather;

  const metrics = [
    ["Wind", `${Math.round(weather.windSpeed)} km/h ${formatWindDirection(weather.windDirection)}`, faWind, "bg-teal-500"],
    ["Humidity", `${weather.humidity}%`, faDroplet, "bg-sky-500"],
    ["UV index (max)", weather.uvIndex == null ? "-" : Math.round(weather.uvIndex), faUmbrella, "bg-violet-500"],
    ["Pressure", `${Math.round(weather.pressure)} hPa`, faGaugeHigh, "bg-rose-500"],
    ["Visibility", visibility == null ? "-" : `${(visibility / 1000).toFixed(1)} km`, faEye, "bg-emerald-500"],
    ["Cloud cover", `${weather.cloudCover}%`, faCloud, "bg-slate-500"],
    ["Sunrise", formatLocalTime(weather.sunrise), faSun, "bg-amber-500"],
    ["Sunset", formatLocalTime(weather.sunset), faMoon, "bg-indigo-500"],
  ];

  return (
    <dl className="grid grid-cols-2 gap-3">
      {metrics.map(([label, value, icon, color], index) => (
        <div
          key={label}
          className="card card-hover flex flex-col justify-center p-4 motion-safe:animate-rise"
          style={{ animationDelay: `${200 + index * 40}ms` }}
        >
          <dt className="flex items-center gap-2 text-sm text-slate-500">
            <span className={`flex h-6 w-6 items-center justify-center rounded-lg text-xs text-white ${color}`}>
              <FontAwesomeIcon icon={icon} />
            </span>
            {label}
          </dt>
          <dd className="mt-1 text-xl font-semibold tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
