import { Link } from "react-router-dom";
import { formatPopulation } from "../../utils/format";
import { getCityWeatherPath, getRegionName } from "../../utils/location";

export default function CityGrid({ cities }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {cities.map((city, index) => (
        <li
          key={city.geoname_id}
          className="motion-safe:animate-rise"
          style={{ animationDelay: `${Math.min(index, 11) * 40}ms` }}
        >
          <Link
            to={getCityWeatherPath(city)}
            className="card card-hover group block h-full p-5 backdrop-blur-none"
          >
            <h3 className="truncate font-semibold transition-colors group-hover:text-blue-600">{city.name}</h3>
            <p className="truncate text-sm text-slate-500">
              {[getRegionName(city), city.cou_name_en].filter(Boolean).join(", ")}
            </p>
            <p className="mt-3 text-sm text-slate-500">
              Population{" "}
              <span className="font-medium tabular-nums text-slate-900">
                {formatPopulation(city.population)}
              </span>
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
