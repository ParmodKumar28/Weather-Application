import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faList, faTableCellsLarge } from "@fortawesome/free-solid-svg-icons";

const VIEWS = [
  { id: "grid", label: "Grid view", icon: faTableCellsLarge },
  { id: "table", label: "Table view", icon: faList },
];

export default function ViewToggle({ value, onChange }) {
  return (
    <div className="relative flex rounded-full bg-slate-500/15 p-1 backdrop-blur-xl">
      <span
        aria-hidden="true"
        className={`absolute left-1 top-1 h-7 w-9 rounded-full bg-white shadow transition-transform duration-300 ease-spring ${
          value === "table" ? "translate-x-9" : ""
        }`}
      />
      {VIEWS.map(({ id, label, icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          aria-label={label}
          aria-pressed={value === id}
          title={label}
          className={`relative h-7 w-9 rounded-full text-sm transition-colors ${
            value === id ? "text-blue-600" : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <FontAwesomeIcon icon={icon} />
        </button>
      ))}
    </div>
  );
}
