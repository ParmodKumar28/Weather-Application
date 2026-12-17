import { formatLocalTime } from "../../utils/format";
import WeatherIcon from "./WeatherIcon";

export default function HourlyForecast({ hours }) {
  return (
    <section className="card min-w-0 p-5 motion-safe:animate-rise [animation-delay:80ms]">
      <h2 className="mb-3 font-semibold">Next 24 hours</h2>
      <ol className="flex snap-x gap-1 overflow-x-auto pb-2">
        {hours.map((hour, index) => (
          <li
            key={hour.time}
            className={`flex w-16 shrink-0 snap-start flex-col items-center gap-2 rounded-2xl py-2 transition-colors ${
              index === 0 ? "bg-blue-500/10" : "hover:bg-slate-500/10"
            }`}
          >
            <span className="text-sm text-slate-500">
              {index === 0 ? "Now" : formatLocalTime(hour.time)}
            </span>
            <WeatherIcon kind={hour.icon} isDay={hour.isDay} label={hour.description} className="text-xl" />
            <span className="font-semibold tabular-nums">{Math.round(hour.temperature)}°</span>
            <span className="text-xs tabular-nums text-blue-600">{hour.rainChance ?? 0}%</span>
          </li>
        ))}
      </ol>
      <p className="text-xs text-slate-400">Percentages show the chance of rain.</p>
    </section>
  );
}
