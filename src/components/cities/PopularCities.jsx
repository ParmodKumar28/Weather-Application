const CITIES = [
  { label: "Mumbai", query: "Mumbai" },
  { label: "Delhi", query: "Delhi" },
  { label: "Bengaluru", query: "Bengaluru" },
  { label: "Hyderabad", query: "Hyderabad" },
  { label: "Chennai", query: "Chennai" },
  { label: "Kolkata", query: "Kolkata" },
];

export default function PopularCities({ searchTerm, onSelect }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm text-slate-500">Popular</span>
      {CITIES.map(({ label, query }) => {
        const isActive = searchTerm.toLowerCase() === query.toLowerCase();
        return (
          <button
            key={label}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(isActive ? "" : query)}
            className={`rounded-full border px-3.5 py-1.5 text-sm backdrop-blur-xl transition duration-300 ease-spring hover:-translate-y-0.5 active:scale-95 ${
              isActive
                ? "border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-600/30"
                : "border-white/70 bg-white/70 text-slate-700 hover:bg-white"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
