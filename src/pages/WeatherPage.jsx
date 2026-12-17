import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faCheck, faLink } from "@fortawesome/free-solid-svg-icons";
import ForecastSkeleton from "../components/weather/ForecastSkeleton";
import WeatherBackground from "../components/weather/WeatherBackground";
import Forecast from "../components/weather/Forecast";
import { fetchWeather } from "../services/api";
import { formatCoordinates } from "../utils/format";
import { getLocationLabel } from "../utils/location";

function ShareButton() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" onClick={handleCopy} className="btn">
      <FontAwesomeIcon icon={copied ? faCheck : faLink} />
      {copied ? "Link copied" : "Copy link"}
    </button>
  );
}

export default function WeatherPage() {
  const { lat, lon } = useParams();
  const [searchParams] = useSearchParams();
  const [{ weather, error }, setState] = useState({ weather: null, error: false });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ weather: null, error: false });

    fetchWeather(lat, lon, controller.signal)
      .then((data) => setState({ weather: data, error: false }))
      .catch((reason) => {
        if (reason.name !== "AbortError") setState({ weather: null, error: true });
      });

    return () => controller.abort();
  }, [lat, lon, attempt]);

  const [name, ...rest] = getLocationLabel(searchParams).split(", ");
  const region = rest.join(", ");

  const renderForecast = () => {
    if (error) {
      return (
        <div className="card px-4 py-16 text-center">
          <p className="mb-4 text-slate-500">Couldn't load the weather for this location.</p>
          <button type="button" onClick={() => setAttempt((count) => count + 1)} className="btn">
            Try again
          </button>
        </div>
      );
    }
    if (!weather) {
      return <ForecastSkeleton />;
    }
    return <Forecast weather={weather} />;
  };

  return (
    <WeatherBackground weather={weather}>
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <Link to="/" className="btn">
            <FontAwesomeIcon icon={faArrowLeft} />
            All cities
          </Link>
          <ShareButton />
        </div>
        <div className="mb-5">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{name}</h1>
          <p className="mt-1 text-sm text-slate-600">
            {[region, formatCoordinates(lat, lon), weather?.timezone].filter(Boolean).join(" · ")}
          </p>
        </div>
        {renderForecast()}
      </main>
    </WeatherBackground>
  );
}
