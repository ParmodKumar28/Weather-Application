import { useCallback, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CityDataTable from "../components/cities/CityDataTable";
import CityGrid from "../components/cities/CityGrid";
import CityResultsSkeleton from "../components/cities/CityResultsSkeleton";
import LocationCard from "../components/cities/LocationCard";
import PopularCities from "../components/cities/PopularCities";
import SearchInput from "../components/cities/SearchInput";
import StateSelect from "../components/cities/StateSelect";
import ViewToggle from "../components/cities/ViewToggle";
import WeatherBackground from "../components/weather/WeatherBackground";
import useCities from "../hooks/useCities";
import useUserLocation from "../hooks/useUserLocation";

const Message = ({ children }) => (
  <div className="card px-4 py-16 text-center text-slate-500">{children}</div>
);

export default function HomePage() {
  // The search lives in the URL so it survives going back from a forecast.
  const [searchParams, setSearchParams] = useSearchParams();
  const searchTerm = searchParams.get("q") ?? "";
  const [viewMode, setViewMode] = useState("grid");

  const { cities, total, loading, error } = useCities(searchTerm);
  const { location, weather, locating, error: locationError, detectLocation } = useUserLocation();

  const setSearchTerm = useCallback(
    (term) => setSearchParams(term ? { q: term } : {}, { replace: true }),
    [setSearchParams]
  );

  const renderResults = () => {
    if (loading) return <CityResultsSkeleton viewMode={viewMode} />;
    if (error) return <Message>Couldn't load cities. Check your connection and try again.</Message>;
    if (!cities.length) return <Message>No cities match “{searchTerm}”.</Message>;

    const Results = viewMode === "grid" ? CityGrid : CityDataTable;
    return <Results cities={cities} />;
  };

  return (
    <WeatherBackground weather={weather}>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="max-w-2xl space-y-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Check the weather anywhere
            </h1>
            <p className="mt-1 text-slate-600">
              Search any city, country or Indian state, for example Tokyo, Japan or Punjab.
            </p>
          </div>
          <SearchInput value={searchTerm} onChange={setSearchTerm} />
          <PopularCities searchTerm={searchTerm} onSelect={setSearchTerm} />
          <LocationCard
            location={location}
            weather={weather}
            locating={locating}
            error={locationError}
            onDetect={detectLocation}
          />
        </div>

        <section className="mt-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-600" aria-live="polite">
              {!loading && !error && `Showing ${cities.length} of ${total.toLocaleString()} cities`}
            </p>
            <div className="flex items-center gap-2">
              <StateSelect value={searchTerm} onChange={setSearchTerm} />
              <ViewToggle value={viewMode} onChange={setViewMode} />
            </div>
          </div>
          {renderResults()}
        </section>
      </main>
    </WeatherBackground>
  );
}
