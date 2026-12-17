import { formatWeekday } from "../../utils/format";
import WeatherIcon from "./WeatherIcon";

export default function DailyForecast({ days }) {
  // Every bar shares the week's scale, so days can be compared at a glance.
  const weekMin = Math.min(...days.map((day) => day.minTemp));
  const weekMax = Math.max(...days.map((day) => day.maxTemp));
  const toPercent = (value) => ((value - weekMin) / Math.max(weekMax - weekMin, 1)) * 100;

  return (
    <section className="card p-5 motion-safe:animate-rise [animation-delay:160ms]">
      <h2 className="mb-2 font-semibold">7-day forecast</h2>
      <ul className="divide-y divide-slate-100">
        {days.map((day, index) => (
          <li key={day.date} className="flex items-center gap-3 py-2.5 text-sm tabular-nums">
            <span className="w-11 font-medium">{index === 0 ? "Today" : formatWeekday(day.date)}</span>
            <span className="w-6 text-center text-lg">
              <WeatherIcon kind={day.icon} label={day.description} />
            </span>
            <span className="w-9 text-right text-xs text-blue-600">{day.rainChance ?? 0}%</span>
            <span className="w-8 text-right text-slate-500">{Math.round(day.minTemp)}°</span>
            <span className="relative h-1.5 flex-1 rounded-full bg-slate-100">
              <span
                className="absolute inset-y-0 rounded-full bg-gradient-to-r from-sky-400 to-orange-400"
                style={{ left: `${toPercent(day.minTemp)}%`, right: `${100 - toPercent(day.maxTemp)}%` }}
              />
            </span>
            <span className="w-8 font-medium">{Math.round(day.maxTemp)}°</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
