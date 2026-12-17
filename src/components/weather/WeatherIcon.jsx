import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCloud,
  faCloudBolt,
  faCloudMoon,
  faCloudRain,
  faCloudShowersHeavy,
  faCloudSun,
  faMoon,
  faSmog,
  faSnowflake,
  faSun,
} from "@fortawesome/free-solid-svg-icons";

// [day, night, colour]
const ICONS = {
  clear: [faSun, faMoon, "text-amber-400"],
  partly: [faCloudSun, faCloudMoon, "text-sky-500"],
  cloudy: [faCloud, faCloud, "text-slate-400"],
  fog: [faSmog, faSmog, "text-slate-400"],
  showers: [faCloudShowersHeavy, faCloudShowersHeavy, "text-blue-500"],
  rain: [faCloudRain, faCloudRain, "text-blue-600"],
  snow: [faSnowflake, faSnowflake, "text-sky-400"],
  storm: [faCloudBolt, faCloudBolt, "text-indigo-600"],
};

export default function WeatherIcon({ kind, isDay = true, label, className = "" }) {
  const [day, night, color] = ICONS[kind] ?? ICONS.cloudy;
  const tone = kind === "clear" && !isDay ? "text-indigo-400" : color;

  return (
    <FontAwesomeIcon
      icon={isDay ? day : night}
      title={label}
      className={`${tone} ${className}`}
    />
  );
}
