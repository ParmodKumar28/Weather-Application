import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCaretDown, faCaretUp } from "@fortawesome/free-solid-svg-icons";
import { formatPopulation } from "../../utils/format";
import { getCityWeatherPath, getRegionName } from "../../utils/location";

const COLUMNS = [
  { key: "name", label: "City", value: (city) => city.name },
  { key: "region", label: "State / Region", value: getRegionName },
  { key: "country", label: "Country", value: (city) => city.cou_name_en },
  { key: "population", label: "Population", value: (city) => city.population },
  { key: "timezone", label: "Timezone", value: (city) => city.timezone },
];

const compare = (a, b) =>
  typeof a === "number" ? a - b : String(a ?? "").localeCompare(String(b ?? ""));

export default function CityDataTable({ cities }) {
  const [sort, setSort] = useState({ key: "population", ascending: false });

  const sortedCities = useMemo(() => {
    const { value } = COLUMNS.find((column) => column.key === sort.key);
    const direction = sort.ascending ? 1 : -1;
    return [...cities].sort((a, b) => direction * compare(value(a), value(b)));
  }, [cities, sort]);

  const toggleSort = (key) =>
    setSort((previous) => ({
      key,
      ascending: previous.key === key ? !previous.ascending : true,
    }));

  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 text-slate-500">
          <tr>
            {COLUMNS.map(({ key, label }) => (
              <th
                key={key}
                aria-sort={sort.key === key ? (sort.ascending ? "ascending" : "descending") : "none"}
                className="whitespace-nowrap px-4 py-3 font-medium"
              >
                <button type="button" onClick={() => toggleSort(key)} className="hover:text-slate-900">
                  {label}
                  {sort.key === key && (
                    <FontAwesomeIcon icon={sort.ascending ? faCaretUp : faCaretDown} className="ml-1.5" />
                  )}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {sortedCities.map((city) => (
            <tr key={city.geoname_id} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-medium">
                <Link to={getCityWeatherPath(city)} className="text-blue-700 hover:underline">
                  {city.name}
                </Link>
              </td>
              <td className="px-4 py-3">{getRegionName(city) || "-"}</td>
              <td className="px-4 py-3">{city.cou_name_en}</td>
              <td className="px-4 py-3 tabular-nums">{formatPopulation(city.population)}</td>
              <td className="px-4 py-3 text-slate-500">{city.timezone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
