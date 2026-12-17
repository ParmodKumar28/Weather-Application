const SKIES = {
  clearDay: "from-sky-300 via-sky-100",
  clearNight: "from-indigo-300 via-indigo-100",
  clouds: "from-slate-400 via-slate-200",
  fog: "from-stone-300 via-stone-200",
  rain: "from-blue-400 via-blue-200",
  storm: "from-slate-400 via-indigo-200",
  snow: "from-indigo-200 via-blue-100",
};

const getScene = (condition, isDay) => {
  const text = condition.toLowerCase();
  if (text.includes("thunderstorm")) return "storm";
  if (/rain|drizzle/.test(text)) return "rain";
  if (text.includes("snow")) return "snow";
  if (text.includes("fog")) return "fog";
  if (/partly|overcast/.test(text)) return "clouds";
  return isDay ? "clearDay" : "clearNight";
};

const isDaytime = () => {
  const hour = new Date().getHours();
  return hour >= 6 && hour < 18;
};

// Deterministic spread, so particles don't jump around between renders.
const scatter = (count, render) => Array.from({ length: count }, (_, i) => render(i, (i * 37) % 100));

const Clouds = () =>
  scatter(4, (i) => (
    <div
      key={i}
      className="absolute left-0 h-32 w-[28rem] animate-drift rounded-full bg-white/80 blur-2xl motion-reduce:animate-none"
      style={{ top: `${8 + i * 20}%`, animationDuration: `${40 + i * 12}s`, animationDelay: `-${i * 17}s` }}
    />
  ));

const Rain = () =>
  scatter(60, (i, left) => (
    <span
      key={i}
      className="absolute -top-16 h-14 w-0.5 animate-fall rounded-full bg-blue-600/40 motion-reduce:hidden"
      style={{ left: `${left + (i > 49 ? 0.5 : 0)}%`, animationDuration: `${0.8 + (i % 5) * 0.15}s`, animationDelay: `-${(i % 13) * 0.3}s` }}
    />
  ));

const Snow = () =>
  scatter(45, (i, left) => (
    <span
      key={i}
      className="absolute -top-4 h-2 w-2 animate-fall rounded-full bg-white shadow motion-reduce:hidden"
      style={{ left: `${left}%`, animationDuration: `${6 + (i % 5)}s`, animationDelay: `-${(i % 15) * 0.8}s` }}
    />
  ));

const Sun = () => (
  <>
    <div className="absolute -right-24 -top-24 h-[30rem] w-[30rem] animate-glow rounded-full bg-amber-300/60 blur-3xl motion-reduce:animate-none" />
    <div className="absolute right-16 top-24 h-28 w-28 rounded-full bg-amber-300 shadow-[0_0_80px_30px_rgba(252,211,77,0.6)]" />
  </>
);

const Night = () => (
  <>
    <div className="absolute right-20 top-24 h-24 w-24 rounded-full bg-slate-50 shadow-[0_0_60px_20px_rgba(255,255,255,0.7)]" />
    {scatter(40, (i, left) => (
      <span
        key={i}
        className="absolute h-1 w-1 animate-pulse rounded-full bg-white motion-reduce:animate-none"
        style={{ left: `${left}%`, top: `${(i * 23) % 60}%`, animationDelay: `-${(i % 7) * 0.4}s` }}
      />
    ))}
  </>
);

const EFFECTS = {
  clearDay: <Sun />,
  clearNight: <Night />,
  clouds: <Clouds />,
  fog: <Clouds />,
  rain: (
    <>
      <Clouds />
      <Rain />
    </>
  ),
  storm: (
    <>
      <Clouds />
      <Rain />
      <div className="absolute inset-0 animate-lightning bg-white opacity-0 motion-reduce:hidden" />
    </>
  ),
  snow: (
    <>
      <Clouds />
      <Snow />
    </>
  ),
};

// Without weather data the sky follows the visitor's time of day.
export default function WeatherBackground({ weather, children }) {
  const scene = getScene(weather?.description ?? "", weather?.isDay ?? isDaytime());

  return (
    <div className="min-h-[calc(100vh-3.5rem)]">
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 overflow-hidden bg-gradient-to-b ${SKIES[scene]} to-slate-50`}
      >
        {EFFECTS[scene]}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
