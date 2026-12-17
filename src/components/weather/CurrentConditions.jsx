import useTilt from "../../hooks/useTilt";
import { formatLocalTime } from "../../utils/format";
import WeatherIcon from "./WeatherIcon";

const GRADIENTS = {
  clearDay: "from-sky-500 to-blue-700",
  clearNight: "from-indigo-700 to-slate-900",
  partly: "from-sky-600 to-indigo-700",
  cloudy: "from-slate-500 to-slate-700",
  fog: "from-stone-500 to-slate-700",
  showers: "from-blue-600 to-slate-800",
  rain: "from-blue-700 to-slate-800",
  snow: "from-sky-600 to-indigo-600",
  storm: "from-indigo-800 to-slate-900",
};

export default function CurrentConditions({ weather }) {
  const tilt = useTilt();
  const today = weather.days[0];
  const { icon, isDay } = weather;
  const gradient = GRADIENTS[icon === "clear" ? (isDay ? "clearDay" : "clearNight") : icon];

  return (
    <section
      {...tilt}
      className={`relative [transform:perspective(900px)_rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))] transition-transform duration-200 ease-out flex items-center justify-between gap-4 overflow-hidden rounded-3xl bg-gradient-to-br p-6 text-white shadow-xl motion-safe:animate-rise sm:p-8 ${gradient}`}
    >
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl"
      />
      <div className="relative">
        <p className="text-sm text-white/75">Now · {formatLocalTime(weather.time)} local time</p>
        <p className="mt-2 text-7xl font-semibold tracking-tighter tabular-nums sm:text-8xl">
          {Math.round(weather.temperature)}°
        </p>
        <p className="mt-2 text-xl font-medium">{weather.description}</p>
        <p className="mt-1 text-white/80">
          Feels like {Math.round(weather.feelsLike)}° · High {Math.round(today.maxTemp)}° · Low{" "}
          {Math.round(today.minTemp)}°
        </p>
      </div>
      <div className="relative shrink-0 translate-x-[var(--shift-x,0px)] translate-y-[var(--shift-y,0px)] transition-transform duration-200 ease-out sm:mr-6">
        <div className="motion-safe:animate-float">
          <WeatherIcon kind={icon} isDay={isDay} className="!text-white text-7xl drop-shadow-lg sm:text-9xl" />
        </div>
      </div>
    </section>
  );
}
